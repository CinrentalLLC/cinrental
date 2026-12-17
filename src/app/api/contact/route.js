import { Resend } from "resend";

const IP_WINDOW_MS = 10 * 60 * 1000;
const IP_LIMIT = 5;
const GLOBAL_WINDOW_MS = 60 * 60 * 1000;
const GLOBAL_LIMIT = 40;

const hits = new Map();

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

function clientAddress(req) {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = (forwarded ? forwarded.split(",")[0] : req.headers.get("x-real-ip")) || "unknown";
  return ip.trim().slice(0, 80) || "unknown";
}

function tooMany(key, limit, windowMs) {
  const now = Date.now();
  const bucket = hits.get(key) || [];
  const recent = bucket.filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 2000) {
    for (const [storedKey, times] of hits) {
      if (times.every((time) => now - time >= GLOBAL_WINDOW_MS)) hits.delete(storedKey);
    }
  }
  return false;
}

function fromThisSite(req) {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite) return fetchSite === "same-origin" || fetchSite === "none";
  const origin = req.headers.get("origin");
  return Boolean(origin) && origin !== "null";
}

function asText(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function plainHeader(value) {
  return value.replace(/[\r\n]+/g, " ").slice(0, 200);
}

function failed(status) {
  return Response.json({ success: false }, { status });
}

export async function POST(req) {
  try {
    if (!fromThisSite(req)) return failed(403);

    let body;
    try {
      body = await req.json();
    } catch {
      return failed(400);
    }

    if (!body || typeof body !== "object") return failed(400);

    const name = asText(body.name, 120);
    const phone = asText(body.phone, 40);
    const email = asText(body.email, 200);
    const projectType = asText(body.projectType, 80);
    const message = asText(body.message, 8000);

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return failed(400);

    const ip = clientAddress(req);
    if (tooMany(`ip:${ip}`, IP_LIMIT, IP_WINDOW_MS) || tooMany("global", GLOBAL_LIMIT, GLOBAL_WINDOW_MS)) {
      return failed(429);
    }

    const resend = getResend();
    if (!resend) return failed(503);

    const safeName = escapeHtml(name);
    const safeMessage = escapeHtml(message || "No message provided").replace(/\n/g, "<br />");

    const { data, error } = await resend.emails.send({
      from: "Cin Rental <contact@cinrental.com>",
      to: ["faez@cinrental.com", "shiva@cinrental.com"],
      subject: plainHeader(`New Contact Message from ${name}`),
      reply_to: plainHeader(email),
      html: `
        <div style="font-family: Arial; padding:20px;">
          <h2>New Contact Message from Cin Rental Website</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Project Type:</strong> ${escapeHtml(projectType || "Not provided")}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error("RESEND ERROR");
      return failed(500);
    }

    console.log("RESEND SUCCESS", data && data.id ? data.id : "sent");

    return Response.json({ success: true });
  } catch {
    console.error("SERVER ERROR");
    return failed(500);
  }
}
