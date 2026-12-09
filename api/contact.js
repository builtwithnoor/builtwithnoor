import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { name, email, businessName, projectType, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }

    const { data, error } = await resend.emails.send({
      from: "Built With Noor <queries@builtwithnoor.com>",
      to: ["builtwithnoor@gmail.com"],
      replyTo: email,
      subject: `New Inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        businessName ? `Business: ${businessName}` : null,
        projectType ? `Project Type: ${projectType}` : null,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    return res.status(200).json({ ok: true, id: data?.id });
  } catch (err) {
    return res.status(500).json({ error: "Failed to send message." });
  }
}
