import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getQuoteRequestEmailHtml } from "@/lib/email/templates/quote-request";
import { getCustomerConfirmationHtml } from "@/lib/email/templates/customer-confirmation";
import { checkConfirmationRateLimit, checkRateLimit } from "@/lib/rate-limit";
import { sanitizeForSubject } from "@/lib/sanitize";
import { quoteSchema } from "@/lib/validation";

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
    const parseResult = quoteSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parseResult.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const {
      product,
      name,
      company,
      email,
      phone,
      requirements,
      quoteType,
    } = parseResult.data;
    const customFieldsRaw = parseResult.data.customFields;
    const customFields = customFieldsRaw
      ? Object.fromEntries(customFieldsRaw.map((f) => [f.key, f.value]))
      : undefined;
    const quantity = parseResult.data.quantity ? Number(parseResult.data.quantity) : undefined;
    const safeName = sanitizeForSubject(name);
    const emailTo = process.env.EMAIL_TO || "info@accuratedevices.co.in";
    const emailFrom = process.env.EMAIL_FROM || "Accurate Devices <onboarding@resend.dev>";

    await resend.emails.send({
      from: emailFrom,
      to: emailTo,
      subject: `New Quote Request from ${safeName} - ${product || "Product Inquiry"}`,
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

    const confirmationRateLimit = checkConfirmationRateLimit(request);
    if (!confirmationRateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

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