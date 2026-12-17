import { Resend } from "resend";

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

    const name = String(body.name || "").slice(0, 200);
    const phone = String(body.phone || "").slice(0, 80);
    const email = String(body.email || "").slice(0, 200);
    const projectType = String(body.projectType || "").slice(0, 120);
    const dates = String(body.dates || "").slice(0, 200);
    const message = String(body.message || "").slice(0, 8000);

    const { data, error } = await resend.emails.send({
      from: "Cin Rental <contact@cinrental.com>",
      to: ["faez@cinrental.com", "shiva@cinrental.com"],
      subject: `New Contact Message from ${name || "website"}`,
      replyTo: email || undefined,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>New Contact Message from Cin Rental Website</h2>
          <p><strong>Name:</strong> ${escapeHtml(name) || "Not provided"}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone) || "Not provided"}</p>
          <p><strong>Email:</strong> ${escapeHtml(email) || "Not provided"}</p>
          <p><strong>Project Type:</strong> ${escapeHtml(projectType) || "Not provided"}</p>
          <p><strong>Shoot dates:</strong> ${escapeHtml(dates) || "Not provided"}</p>
          <hr />
          ${gearHtml(body.items)}
          <p><strong>Message:</strong></p>
          <p>${textToHtml(message) || "No message provided"}</p>
        </div>
      `,
    });

    if (error) {
      console.error("RESEND ERROR:", error.message || error);
      return Response.json(
        { success: false, error: error.message || "Unable to send message." },
        { status: 500 }
      );
    }

    return Response.json({ success: true, id: data?.id || null });
  } catch (error) {
    console.error("SERVER ERROR:", error.message);
    return Response.json(
      { success: false, error: "Unable to send message." },
      { status: 500 }
    );
  }
}
