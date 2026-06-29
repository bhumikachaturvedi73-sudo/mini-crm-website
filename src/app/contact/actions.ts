"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export interface ContactFormState {
  success: boolean;
  message: string;
}

export async function sendContactEmail(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const service = formData.get("service") as string;
  const message = formData.get("message") as string;
  const budget = formData.get("budget") as string;

  if (!name || !email || !message) {
    return { success: false, message: "Name, email, and message are required." };
  }

  try {
    await resend.emails.send({
      from: "WAV Website <onboarding@resend.dev>",
      to: ["ksujit536@gmail.com"],
      replyTo: email,
      subject: `New Contact: ${name} — ${service || "General Inquiry"}`,
      html: `
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; background: #181b25; color: #f0f2f7; padding: 32px; border: 1px solid #2a2e3b;">
          <div style="margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #2a2e3b;">
            <span style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #a6ff00;">New Lead — wavdigitalsolutions.com</span>
          </div>
          <h1 style="font-size: 24px; font-weight: 800; letter-spacing: -0.03em; color: #f0f2f7; margin: 0 0 8px;">${name}</h1>
          <p style="color: #8a93a8; margin: 0 0 24px;">${email} ${phone ? `· ${phone}` : ""}</p>
          
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr style="border-bottom: 1px solid #2a2e3b;">
              <td style="padding: 10px 0; color: #525866; font-size: 12px; width: 30%;">Service</td>
              <td style="padding: 10px 0; color: #f0f2f7; font-size: 14px; font-weight: 500;">${service || "Not specified"}</td>
            </tr>
            <tr style="border-bottom: 1px solid #2a2e3b;">
              <td style="padding: 10px 0; color: #525866; font-size: 12px;">Budget</td>
              <td style="padding: 10px 0; color: #f0f2f7; font-size: 14px; font-weight: 500;">${budget || "Not specified"}</td>
            </tr>
          </table>
          
          <div style="background: #1c202b; border: 1px solid #2a2e3b; padding: 16px; margin-bottom: 24px;">
            <p style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #8a93a8; margin: 0 0 8px;">Message</p>
            <p style="color: #f0f2f7; font-size: 14px; line-height: 1.7; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>
          
          <a href="mailto:${email}" style="display: inline-block; background: #a6ff00; color: #000; padding: 10px 20px; font-weight: 700; font-size: 13px; text-decoration: none;">Reply to ${name}</a>
        </div>
      `,
    });

    return {
      success: true,
      message: "Message sent! We'll get back to you within 24 hours.",
    };
  } catch (error) {
    console.error("Email send error:", error);
    return {
      success: false,
      message: "Failed to send. Please try WhatsApp or email us directly.",
    };
  }
}
