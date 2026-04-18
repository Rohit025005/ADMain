export interface ContactNotificationData {
  name: string;
  email: string;
  company?: string;
  inquiryType?: string;
  message: string;
}

// 🔒 escape HTML
function escapeHtml(str?: string | number): string {
  if (str === undefined || str === null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function getContactNotificationHtml(
  data: ContactNotificationData
): string {
  const { name, email, company, inquiryType, message } = data;

  // ✅ sanitize + fallback
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company?.trim()) || "Not specified";
  const safeInquiryType = escapeHtml(inquiryType?.trim()) || "General";

  // preserve line breaks in message
  const safeMessage =
    escapeHtml(message?.trim()).replace(/\n/g, "<br>") ||
    "No message provided";

  // consistent timestamp (India)
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
</head>
<body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 0;">
  
  <div style="background: #1e3a5f; color: white; padding: 20px;">
    <h1 style="margin: 0;">New Contact Inquiry</h1>
    <p style="margin: 5px 0 0;">From: ${safeName}</p>
  </div>
  
  <div style="padding: 20px; background: #f5f5f5;">
    
    <h3 style="margin-top: 0; color: #1e3a5f;">Inquiry Details:</h3>
    
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; width: 40%; background: #f9f9f9;">Inquiry Type:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeInquiryType}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; background: #f9f9f9;">Name:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeName}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; background: #f9f9f9;">Company:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeCompany}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; background: #f9f9f9;">Email:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeEmail}</td>
      </tr>
    </table>

    <h3 style="margin-top: 16px; color: #1e3a5f;">Message:</h3>
    <p style="padding: 12px; background: white; border: 1px solid #ddd; min-height: 100px;">
      ${safeMessage}
    </p>

    <div style="margin-top: 20px; padding: 12px; background: #e8f4f8; font-size: 12px; color: #666;">
      <p style="margin: 0;">This inquiry was submitted from the Accurate Devices website.</p>
      <p style="margin: 5px 0 0;">Timestamp: ${timestamp}</p>
    </div>

  </div>
</body>
</html>
  `.trim();
}