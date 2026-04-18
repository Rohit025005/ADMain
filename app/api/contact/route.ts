import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getContactNotificationHtml } from "@/lib/email/templates/contact-notification";
import { getContactConfirmationHtml } from "@/lib/email/templates/contact-confirmation";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, company, email, inquiryType, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const emailTo = process.env.EMAIL_TO || "info@accuratedevices.co.in";
    const emailFrom = process.env.EMAIL_FROM || "Accurate Devices <onboarding@resend.dev>";

    await resend.emails.send({
      from: emailFrom,
      to: emailTo,
      subject: `New Contact Inquiry from ${name} - ${inquiryType || "General"}`,
      html: getContactNotificationHtml({
        name,
        email,
        company,
        inquiryType,
        message,
      }),
      replyTo: email,
    });

    await resend.emails.send({
      from: emailFrom,
      to: email,
      subject: "Inquiry Received - Accurate Devices",
      html: getContactConfirmationHtml({
        name,
        email,
        inquiryType,
      }),
    });

    return NextResponse.json({ success: true, message: "Inquiry sent successfully" });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json(
      { error: "Failed to send inquiry" },
      { status: 500 }
    );
  }
}