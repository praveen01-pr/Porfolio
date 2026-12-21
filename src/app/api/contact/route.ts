import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // Honeypot field
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers without sending mail
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, message: "Received." });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (2–120 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 2 || subject.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Please enter a subject (2–160 characters)." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a message (at least 10 characters).",
      },
      { status: 400 }
    );
  }

  const recipient = process.env.CONTACT_TO_EMAIL || "ryakalapraveen4@gmail.com";
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  const htmlBody = `
    <div style="font-family: sans-serif; line-height: 1.6; color: #171717;">
      <h2 style="margin-bottom: 12px;">New Portfolio Inquiry</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Subject:</strong> ${safeSubject}</p>
      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
      <p>${safeMessage}</p>
    </div>
  `;

  try {
    // Provider 1: Resend
    if (process.env.RESEND_API_KEY) {
      const fromAddress =
        process.env.CONTACT_FROM_EMAIL ||
        "Portfolio Contact <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          html: htmlBody,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("Resend error:", errText);
        return NextResponse.json(
          { ok: false, error: "Failed to deliver email via Resend." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you! Your message has been sent successfully.",
      });
    }

    // Provider 2: SMTP via Nodemailer
    if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    ) {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"${name}" <${process.env.SMTP_USER}>`,
        to: recipient,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        html: htmlBody,
      });

      return NextResponse.json({
        ok: true,
        message: "Thank you! Your message has been sent successfully.",
      });
    }

    // Provider 3: Web3Forms (server-side relay)
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        return NextResponse.json(
          {
            ok: false,
            error: data.message || "Failed to submit message via Web3Forms.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you! Your message has been sent successfully.",
      });
    }

    // Honest non-fake response when no email transport env vars are configured yet
    return NextResponse.json(
      {
        ok: false,
        code: "MAIL_NOT_CONFIGURED",
        error:
          "Server email transport is not configured yet on this environment. You can send your message directly using your email client below.",
      },
      { status: 503 }
    );
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "An unexpected error occurred while sending your message.",
      },
      { status: 500 }
    );
  }
}
