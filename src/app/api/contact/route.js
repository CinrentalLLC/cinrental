import { Resend } from "resend";

const FROM_ADDRESS = "Cin Rental <contact@cinrental.com>";
const INTERNAL_RECIPIENTS = ["faez@cinrental.com", "shiva@cinrental.com"];
const CONFIRMATION_REPLY_TO = "shiva@cinrental.com";
const CONTACT_PHONE = "(818) 918-8981";
const CONTACT_EMAIL_SHIVA = "shiva@cinrental.com";
const CONTACT_EMAIL_FAEZ = "faez@cinrental.com";
const CONTACT_ADDRESS = "10523 Burbank Blvd unit #216, North Hollywood, CA 91601";
const CONTACT_WEBSITE = "https://www.cinrental.com";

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

function sanitizeHeader(value) {
  return String(value ?? "").replace(/[\r\n]/g, "");
}

function isValidEmail(value) {
  const email = String(value ?? "").trim();
  if (!email || email.length > 200) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function displayValue(value, fallback = "Not provided") {
  const text = String(value ?? "").trim();
  return text || fallback;
}

function displayMessage(value) {
  const text = String(value ?? "");
  return text.trim() ? text : "No message provided";
}

function gearPriceLabel(item) {
  if (item?.priceLabel) return String(item.priceLabel);
  if (item?.dailyPrice == null) return "Ask for quote";
  return `$${item.dailyPrice} / day`;
}

function gearHtml(items) {
  if (!Array.isArray(items) || items.length === 0) return "";

  const rows = items
    .map((item) => {
      const name = escapeHtml(item?.name || "Item");
      const qty = escapeHtml(item?.qty ?? 1);
      const price = escapeHtml(gearPriceLabel(item));
      return `<li>${name} · Qty ${qty} · ${price}</li>`;
    })
    .join("");

  return `<p><strong>Selected gear:</strong></p><ul>${rows}</ul>`;
}

function gearText(items) {
  if (!Array.isArray(items) || items.length === 0) return "";

  const rows = items.map((item) => {
    const name = displayValue(item?.name, "Item");
    const qty = displayValue(item?.qty ?? 1, "1");
    const price = gearPriceLabel(item);
    return `- ${name} · Qty ${qty} · ${price}`;
  });

  return ["Selected gear:", ...rows].join("\n");
}

function confirmationGearHtml(items) {
  if (!Array.isArray(items) || items.length === 0) return "";

  const rows = items
    .map((item) => {
      const name = escapeHtml(item?.name || "Item");
      const qty = escapeHtml(item?.qty ?? 1);
      const price = escapeHtml(gearPriceLabel(item));
      return `<tr>
        <td style="padding:10px 8px 10px 0;border-bottom:1px solid #e5e7eb;color:#1f2937;">${name}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #e5e7eb;color:#1f2937;text-align:center;">${qty}</td>
        <td style="padding:10px 0 10px 8px;border-bottom:1px solid #e5e7eb;color:#1f2937;text-align:right;">${price}</td>
      </tr>`;
    })
    .join("");

  return `
    <p style="margin:24px 0 8px;color:#111827;font-size:14px;font-weight:700;">Selected gear</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid #e5e7eb;">
      <tr>
        <th align="left" style="padding:8px 8px 8px 0;color:#4b5563;font-size:12px;font-weight:600;">Item</th>
        <th align="center" style="padding:8px;color:#4b5563;font-size:12px;font-weight:600;">Qty</th>
        <th align="right" style="padding:8px 0 8px 8px;color:#4b5563;font-size:12px;font-weight:600;">Price</th>
      </tr>
      ${rows}
    </table>
  `;
}

function confirmationGearText(items) {
  if (!Array.isArray(items) || items.length === 0) return "";

  const rows = items.map((item) => {
    const name = displayValue(item?.name, "Item");
    const qty = displayValue(item?.qty ?? 1, "1");
    const price = gearPriceLabel(item);
    return `${name} | Qty ${qty} | ${price}`;
  });

  return ["Selected gear", "Item | Qty | Price", ...rows].join("\n");
}

function internalNotificationHtml({ name, phone, email, projectType, dates, message, items }) {
  return `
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
  `;
}

function internalNotificationText({ name, phone, email, projectType, dates, message, items }) {
  const sections = [
    "New Contact Message from Cin Rental Website",
    "",
    `Name: ${displayValue(name)}`,
    `Phone: ${displayValue(phone)}`,
    `Email: ${displayValue(email)}`,
    `Project Type: ${displayValue(projectType)}`,
    `Shoot dates: ${displayValue(dates)}`,
  ];

  const gear = gearText(items);
  if (gear) {
    sections.push("", gear);
  }

  sections.push("", "Message:", displayMessage(message));
  return sections.join("\n");
}

function confirmationHtml({ name, phone, email, projectType, dates, message, items }) {
  const greetingName = escapeHtml(name.trim() || "there");
  const hasItems = Array.isArray(items) && items.length > 0;
  const intro = hasItems
    ? "Thank you for sending a quote request. Cin Rental received your inquiry and will follow up shortly with availability and next steps."
    : "Thank you for contacting Cin Rental. We received your message and will follow up shortly.";

  return `
    <div style="margin:0;padding:0;background:#f3f4f6;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:24px 12px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #d1d5db;">
              <tr>
                <td style="padding:24px 28px 16px;border-bottom:1px solid #e5e7eb;font-family:Arial,Helvetica,sans-serif;">
                  <p style="margin:0 0 6px;color:#4b5563;font-size:13px;">Cin Rental</p>
                  <h1 style="margin:0;color:#111827;font-size:22px;line-height:1.3;font-weight:700;">We received your ${hasItems ? "quote request" : "message"}</h1>
                </td>
              </tr>
              <tr>
                <td style="padding:24px 28px;font-family:Arial,Helvetica,sans-serif;color:#1f2937;font-size:15px;line-height:1.6;">
                  <p style="margin:0 0 16px;">Hi ${greetingName},</p>
                  <p style="margin:0 0 20px;">${intro}</p>
                  <p style="margin:24px 0 8px;color:#111827;font-size:14px;font-weight:700;">Your details</p>
                  <p style="margin:0 0 6px;"><strong>Name:</strong> ${escapeHtml(name) || "Not provided"}</p>
                  <p style="margin:0 0 6px;"><strong>Email:</strong> ${escapeHtml(email) || "Not provided"}</p>
                  <p style="margin:0 0 6px;"><strong>Phone:</strong> ${escapeHtml(phone) || "Not provided"}</p>
                  <p style="margin:0 0 6px;"><strong>Project type:</strong> ${escapeHtml(projectType) || "Not provided"}</p>
                  <p style="margin:0 0 6px;"><strong>Shoot dates:</strong> ${escapeHtml(dates) || "Not provided"}</p>
                  ${confirmationGearHtml(items)}
                  <p style="margin:24px 0 8px;color:#111827;font-size:14px;font-weight:700;">Message</p>
                  <p style="margin:0;color:#1f2937;">${textToHtml(message) || "No message provided"}</p>
                  <p style="margin:28px 0 8px;color:#111827;font-size:14px;font-weight:700;">Contact Cin Rental</p>
                  <p style="margin:0 0 6px;">Phone: ${CONTACT_PHONE}</p>
                  <p style="margin:0 0 6px;">Email: <a href="mailto:${CONTACT_EMAIL_SHIVA}" style="color:#1d4ed8;text-decoration:underline;">${CONTACT_EMAIL_SHIVA}</a></p>
                  <p style="margin:0 0 6px;">Email: <a href="mailto:${CONTACT_EMAIL_FAEZ}" style="color:#1d4ed8;text-decoration:underline;">${CONTACT_EMAIL_FAEZ}</a></p>
                  <p style="margin:0 0 6px;">${CONTACT_ADDRESS}</p>
                  <p style="margin:0;"><a href="${CONTACT_WEBSITE}" style="color:#1d4ed8;text-decoration:underline;">${CONTACT_WEBSITE}</a></p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </div>
  `;
}

function confirmationText({ name, phone, email, projectType, dates, message, items }) {
  const greetingName = String(name ?? "").trim() || "there";
  const hasItems = Array.isArray(items) && items.length > 0;
  const intro = hasItems
    ? "Thank you for sending a quote request. Cin Rental received your inquiry and will follow up shortly with availability and next steps."
    : "Thank you for contacting Cin Rental. We received your message and will follow up shortly.";

  const sections = [
    `Hi ${greetingName},`,
    "",
    intro,
    "",
    "Your details",
    `Name: ${displayValue(name)}`,
    `Email: ${displayValue(email)}`,
    `Phone: ${displayValue(phone)}`,
    `Project type: ${displayValue(projectType)}`,
    `Shoot dates: ${displayValue(dates)}`,
  ];

  const gear = confirmationGearText(items);
  if (gear) {
    sections.push("", gear);
  }

  sections.push(
    "",
    "Message",
    displayMessage(message),
    "",
    "Contact Cin Rental",
    `Phone: ${CONTACT_PHONE}`,
    `Email: ${CONTACT_EMAIL_SHIVA}`,
    `Email: ${CONTACT_EMAIL_FAEZ}`,
    CONTACT_ADDRESS,
    CONTACT_WEBSITE
  );

  return sections.join("\n");
}

async function sendCustomerConfirmation(resend, payload) {
  const { error } = await resend.emails.send({
    from: FROM_ADDRESS,
    to: [payload.email],
    replyTo: CONFIRMATION_REPLY_TO,
    subject: payload.hasItems
      ? "We received your Cin Rental quote request"
      : "We received your message — Cin Rental",
    html: confirmationHtml(payload),
    text: confirmationText(payload),
  });

  if (error) {
    throw new Error(error.message || "Unable to send confirmation email.");
  }
}

export async function POST(req) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return Response.json(
        { success: false, error: "Email is not configured yet." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const body = await req.json();

    const name = sanitizeHeader(String(body.name || "").slice(0, 200));
    const phone = sanitizeHeader(String(body.phone || "").slice(0, 80));
    const email = sanitizeHeader(String(body.email || "").slice(0, 200)).trim();
    const projectType = sanitizeHeader(String(body.projectType || "").slice(0, 120));
    const dates = sanitizeHeader(String(body.dates || "").slice(0, 200));
    const message = String(body.message || "").slice(0, 8000);
    const items = Array.isArray(body.items) ? body.items : [];
    const validatedCustomerEmail = isValidEmail(email) ? email : "";
    const hasItems = items.length > 0;
    const inquiry = { name, phone, email, projectType, dates, message, items };

    const { data, error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: INTERNAL_RECIPIENTS,
      subject: sanitizeHeader(`New Contact Message from ${name || "website"}`),
      replyTo: validatedCustomerEmail || undefined,
      html: internalNotificationHtml(inquiry),
      text: internalNotificationText(inquiry),
    });

    if (error) {
      console.error("RESEND ERROR:", error.message || error);
      return Response.json(
        { success: false, error: error.message || "Unable to send message." },
        { status: 500 }
      );
    }

    let confirmationSent = false;
    if (validatedCustomerEmail) {
      try {
        await sendCustomerConfirmation(resend, {
          ...inquiry,
          email: validatedCustomerEmail,
          hasItems,
        });
        confirmationSent = true;
      } catch (confirmationError) {
        console.error(
          "CONFIRMATION EMAIL ERROR:",
          confirmationError?.message || confirmationError
        );
      }
    }

    return Response.json({
      success: true,
      id: data?.id || null,
      confirmationSent,
    });
  } catch (error) {
    console.error("SERVER ERROR:", error.message);
    return Response.json(
      { success: false, error: "Unable to send message." },
      { status: 500 }
    );
  }
}
