import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      name,
      phone,
      email,
      projectType,
      message,
    } = body;

    const { data, error } = await resend.emails.send({
      from: "Cin Rental <contact@cinrental.com>",

      to: [
        "faez@cinrental.com",
        "shiva@cinrental.com",
      ],

      subject: `New Contact Message from ${name}`,

      reply_to: email,

      html: `
        <div style="font-family: Arial; padding:20px;">

          <h2>New Contact Message from Cin Rental Website</h2>

          <p><strong>Name:</strong> ${name || "Not provided"}</p>

          <p><strong>Phone:</strong> ${phone || "Not provided"}</p>

          <p><strong>Email:</strong> ${email || "Not provided"}</p>

          <p><strong>Project Type:</strong> ${projectType || "Not provided"}</p>

          <hr />

          <p><strong>Message:</strong></p>

          <p>${message || "No message provided"}</p>

        </div>
      `,
    });

    if (error) {
      console.error("RESEND ERROR:", error);

      return Response.json(
        {
          success: false,
          error: error.message || error,
        },
        {
          status: 500,
        }
      );
    }

    console.log("RESEND SUCCESS:", data);

    return Response.json({
      success: true,
      data,
    });

  } catch (error) {
    console.error("SERVER ERROR:", error);

    return Response.json(
      {
        success: false,
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}