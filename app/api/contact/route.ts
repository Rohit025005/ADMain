import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getContactNotificationHtml } from "@/lib/email/templates/contact-notification";
import { getContactConfirmationHtml } from "@/lib/email/templates/contact-confirmation";
import { checkRateLimit } from "@/lib/rate-limit";
import { sanitizeForSubject } from "@/lib/sanitize";
import { contactSchema } from "@/lib/validation";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const rateLimit = checkRateLimit(request);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parseResult = contactSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parseResult.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { name, company, email, inquiryType, message } = parseResult.data;
    const safeName = sanitizeForSubject(name);
    const emailTo = process.env.EMAIL_TO || "info@accuratedevices.co.in";
    const emailFrom = process.env.EMAIL_FROM || "Accurate Devices <onboarding@resend.dev>";

    await resend.emails.send({
      from: emailFrom,
      to: emailTo,
      subject: `New Contact Inquiry from ${safeName} - ${inquiryType || "General"}`,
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