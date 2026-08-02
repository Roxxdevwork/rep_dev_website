import { Router } from "express";
import nodemailer from "nodemailer";
import { logger } from "../lib/logger";

const contactRouter = Router();

// Build transporter lazily so missing env vars only throw at request time,
// not at module load (keeps the server bootable even without SMTP configured).
function createTransporter() {
  const host = process.env["SMTP_HOST"];
  const port = Number(process.env["SMTP_PORT"] ?? "587");
  const user = process.env["SMTP_USER"];
  const pass = process.env["SMTP_PASS"];

  if (!host || !user || !pass) {
    throw new Error(
      "SMTP not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS environment variables.",
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

contactRouter.post("/contact", async (req, res) => {
  const { name, email, message } = req.body as {
    name?: string;
    email?: string;
    message?: string;
  };

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    res.status(400).json({ error: "name, email, and message are required." });
    return;
  }

  const toAddress = process.env["CONTACT_EMAIL"] ?? "alex@developer.com";

  try {
    const transporter = createTransporter();

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env["SMTP_USER"]}>`,
      replyTo: `"${name}" <${email}>`,
      to: toAddress,
      subject: `[Portfolio] New message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family:Inter,sans-serif;max-width:560px;margin:auto;background:#020817;color:#e2e8f0;padding:32px;border-radius:12px;border:1px solid rgba(6,182,212,0.2)">
          <h2 style="color:#22d3ee;margin:0 0 24px">New Portfolio Message</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr>
              <td style="padding:8px 0;color:#94a3b8;width:80px">Name</td>
              <td style="padding:8px 0;font-weight:600">${name}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#94a3b8">Email</td>
              <td style="padding:8px 0">
                <a href="mailto:${email}" style="color:#22d3ee">${email}</a>
              </td>
            </tr>
          </table>
          <hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:20px 0">
          <p style="white-space:pre-wrap;line-height:1.7;margin:0">${message}</p>
        </div>
      `,
    });

    logger.info({ name, email, to: toAddress }, "Contact email sent");
    res.json({ ok: true });
  } catch (err) {
    logger.error({ err }, "Failed to send contact email");
    res.status(500).json({
      error:
        err instanceof Error && err.message.includes("SMTP not configured")
          ? err.message
          : "Failed to send message. Please try again later.",
    });
  }
});

export default contactRouter;
