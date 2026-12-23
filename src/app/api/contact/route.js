import { Resend } from "resend";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 10;
const SMS_BODY_MAX = 1200;
const DEFAULT_TWILIO_TO_NUMBER = "+18189188981";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const rateLimitHits = new Map();

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function textToHtml(value) {
  return escapeHtml(value).replace(/\n/g, "<br>");
}

function gearHtml(items) {
  if (!Array.isArray(items) || items.length === 0) return "";

  const rows = items
    .map((item) => {
      const name = escapeHtml(item?.name || "Item");
      const qty = escapeHtml(item?.qty ?? 1);
      const price =
        item?.priceLabel
          ? escapeHtml(item.priceLabel)
          : item?.dailyPrice == null
            ? "Ask for quote"
            : `$${escapeHtml(item.dailyPrice)} / day`;
      return `<li>${name} · Qty ${qty} · ${price}</li>`;
    })
    .join("");

  return `<p><strong>Selected gear:</strong></p><ul>${rows}</ul>`;
}

function stripNewlines(value) {
  return String(value ?? "").replace(/[\r\n]/g, "");
}

function isValidEmail(value) {
  return EMAIL_PATTERN.test(value);
}

function getClientIp(req) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0].trim();
    if (first) return first;
  }
  return (
    req.headers.get("x-real-ip") ||
    req.headers.get("cf-connecting-ip") ||
    "unknown"
  );
}

function pruneRateLimitStore(now) {
  if (rateLimitHits.size < 500) return;
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  for (const [ip, hits] of rateLimitHits) {
    const recent = hits.filter((ts) => ts > windowStart);
    if (recent.length === 0) rateLimitHits.delete(ip);
    else rateLimitHits.set(ip, recent);
  }
}

function isRateLimited(ip) {
  const now = Date.now();
  pruneRateLimitStore(now);
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const hits = (rateLimitHits.get(ip) || []).filter((ts) => ts > windowStart);
  if (hits.length >= RATE_LIMIT_MAX) {
    rateLimitHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateLimitHits.set(ip, hits);
  return false;
}

function getTwilioConfig() {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_FROM_NUMBER;
  if (!accountSid || !authToken || !fromNumber) return null;

  return {
    accountSid,
    authToken,
    fromNumber,
    toNumber: process.env.TWILIO_TO_NUMBER || DEFAULT_TWILIO_TO_NUMBER,
  };
}

function collapseWhitespace(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function gearSummary(items) {
  if (!Array.isArray(items) || items.length === 0) return "";
  return items
    .map((item) => {
      const name = collapseWhitespace(item?.name || "Item") || "Item";
      const qty = item?.qty ?? 1;
      return `${name} x${qty}`;
    })
    .join(", ");
}

function messageExcerpt(message) {
  const raw = String(message || "").trim();
  if (!raw) return "";

  if (raw.startsWith("Cin Rental")) {
    const marker = "\nMessage:\n";
    const index = raw.lastIndexOf(marker);
    if (index !== -1) return raw.slice(index + marker.length).trim();
    return "";
  }

  return raw;
}

function capSmsBody(text, max = SMS_BODY_MAX) {
  if (text.length <= max) return text;
  const sliced = text.slice(0, max - 1);
  const lastBreak = Math.max(sliced.lastIndexOf("\n"), sliced.lastIndexOf(" "));
  const cut = lastBreak > max * 0.7 ? sliced.slice(0, lastBreak) : sliced;
  return `${cut.trimEnd()}…`;
}

function buildSmsBody({ name, phone, email, projectType, dates, items, message }) {
  const lines = [
    `Cin Rental — ${projectType || "Website Inquiry"}`,
    `Name: ${name || "Not provided"}`,
    `Phone: ${phone || "Not provided"}`,
    `Email: ${email || "Not provided"}`,
  ];

  if (dates) lines.push(`Dates: ${dates}`);

  const gear = gearSummary(items);
  if (gear) lines.push(`Gear: ${gear}`);

  const excerpt = messageExcerpt(message);
  if (excerpt) {
    lines.push("");
    lines.push(excerpt);
  }

  return capSmsBody(lines.join("\n"));
}

async function sendEmail({
  apiKey,
  name,
  phone,
  email,
  projectType,
  dates,
  message,
  items,
}) {
  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: "Cin Rental <contact@cinrental.com>",
    to: ["faez@cinrental.com", "shiva@cinrental.com"],
    subject: `New Contact Message from ${name || "website"}`,
    replyTo: isValidEmail(email) ? email : undefined,
    html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>New Contact Message from Cin Rental Website</h2>
          <p><strong>Name:</strong> ${escapeHtml(name) || "Not provided"}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone) || "Not provided"}</p>
          <p><strong>Email:</strong> ${escapeHtml(email) || "Not provided"}</p>
          <p><strong>Project Type:</strong> ${escapeHtml(projectType) || "Not provided"}</p>
          <p><strong>Shoot dates:</strong> ${escapeHtml(dates) || "Not provided"}</p>
          <hr />
          ${gearHtml(items)}
          <p><strong>Message:</strong></p>
          <p>${textToHtml(message) || "No message provided"}</p>
        </div>
      `,
  });

  if (error) {
    throw new Error(error.message || "Resend email failed");
  }

  return data?.id || null;
}

async function sendSms(twilio, body) {
  const credentials = Buffer.from(
    `${twilio.accountSid}:${twilio.authToken}`
  ).toString("base64");
  const params = new URLSearchParams({
    From: twilio.fromNumber,
    To: twilio.toNumber,
    Body: body,
  });

  const response = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(twilio.accountSid)}/Messages.json`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    }
  );

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail =
      payload?.message || payload?.error_message || `HTTP ${response.status}`;
    throw new Error(detail);
  }

  return payload?.sid || null;
}

export async function POST(req) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return Response.json(
        {
          success: false,
          error:
            "Too many requests. Please wait a few minutes or call (818) 918-8981.",
        },
        { status: 429 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const twilio = getTwilioConfig();
    const emailConfigured = Boolean(apiKey);
    const smsConfigured = Boolean(twilio);

    if (!emailConfigured && !smsConfigured) {
      return Response.json(
        {
          success: false,
          error: "Contact notifications are not configured yet.",
        },
        { status: 503 }
      );
    }

    const body = await req.json();

    const name = stripNewlines(String(body.name || "").slice(0, 200));
    const phone = String(body.phone || "").slice(0, 80);
    const email = stripNewlines(String(body.email || "").slice(0, 200));
    const projectType = String(body.projectType || "").slice(0, 120);
    const dates = String(body.dates || "").slice(0, 200);
    const message = String(body.message || "").slice(0, 8000);
    const items = body.items;

    let emailSent = false;
    let smsSent = false;
    let emailId = null;
    let smsSid = null;

    const emailTask = emailConfigured
      ? sendEmail({
          apiKey,
          name,
          phone,
          email,
          projectType,
          dates,
          message,
          items,
        })
      : Promise.resolve(null);

    const smsTask = smsConfigured
      ? sendSms(
          twilio,
          buildSmsBody({
            name,
            phone,
            email,
            projectType,
            dates,
            items,
            message,
          })
        )
      : Promise.resolve(null);

    const [emailResult, smsResult] = await Promise.allSettled([
      emailTask,
      smsTask,
    ]);

    if (emailConfigured) {
      if (emailResult.status === "fulfilled") {
        emailSent = true;
        emailId = emailResult.value;
      } else {
        console.error(
          "RESEND ERROR:",
          emailResult.reason?.message || emailResult.reason
        );
      }
    }

    if (smsConfigured) {
      if (smsResult.status === "fulfilled") {
        smsSent = true;
        smsSid = smsResult.value;
      } else {
        console.error(
          "TWILIO ERROR:",
          smsResult.reason?.message || smsResult.reason
        );
      }
    }

    if (emailSent || smsSent) {
      return Response.json({
        success: true,
        emailSent,
        smsSent,
        id: emailId,
        smsSid,
      });
    }

    console.error("CONTACT NOTIFICATION FAILURE:", {
      emailConfigured,
      smsConfigured,
      emailError:
        emailResult.status === "rejected"
          ? emailResult.reason?.message || String(emailResult.reason)
          : null,
      smsError:
        smsResult.status === "rejected"
          ? smsResult.reason?.message || String(smsResult.reason)
          : null,
    });

    return Response.json(
      {
        success: false,
        error:
          "Unable to send your request right now. Please call (818) 918-8981 or email shiva@cinrental.com.",
      },
      { status: 500 }
    );
  } catch (error) {
    console.error("SERVER ERROR:", error.message);
    return Response.json(
      {
        success: false,
        error:
          "Unable to send your request right now. Please call (818) 918-8981 or email shiva@cinrental.com.",
      },
      { status: 500 }
    );
  }
}
