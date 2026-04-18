import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getQuoteRequestEmailHtml } from "@/lib/email/templates/quote-request";
import { getCustomerConfirmationHtml } from "@/lib/email/templates/customer-confirmation";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      product,
      quantity,
      name,
      company,
      email,
      phone,
      requirements,
      quoteType,
      customFields,
    } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    const emailTo = process.env.EMAIL_TO || "info@accuratedevices.co.in";
    const emailFrom = process.env.EMAIL_FROM || "Accurate Devices <onboarding@resend.dev>";

    await resend.emails.send({
      from: emailFrom,
      to: emailTo,
      subject: `New Quote Request from ${name} - ${product || "Product Inquiry"}`,
      html: getQuoteRequestEmailHtml({
        name,
        email,
        phone,
        company,
        product,
        quantity,
        quoteType,
        requirements,
        customFields,
      }),
      replyTo: email,
    });

    await resend.emails.send({
      from: emailFrom,
      to: email,
      subject: "Quote Request Received - Accurate Devices",
      html: getCustomerConfirmationHtml({
        name,
        email,
        product,
        quantity,
        quoteType,
      }),
    });

    return NextResponse.json({ success: true, message: "Quote sent successfully" });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json(
      { error: "Failed to send quote request" },
      { status: 500 }
    );
  }
}