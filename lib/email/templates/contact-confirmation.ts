export interface ContactConfirmationData {
  name: string;
  email: string;
  inquiryType?: string;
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

export function getContactConfirmationHtml(
  data: ContactConfirmationData
): string {
  const { name, email, inquiryType } = data;

  // ✅ sanitize + fallback
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeInquiryType = escapeHtml(inquiryType?.trim()) || "General";

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
</head>
<body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 0;">
  
  <div style="background: #1e3a5f; color: white; padding: 20px;">
    <h1 style="margin: 0;">Inquiry Received</h1>
    <p style="margin: 5px 0 0;">Thank you, ${safeName}!</p>
  </div>
  
  <div style="padding: 20px; background: #f5f5f5;">
    
    <p>We have received your inquiry and will get back to you within 24 hours.</p>
    
    <h3 style="margin-top: 16px; color: #1e3a5f;">Your Inquiry Details:</h3>
    
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; width: 40%; background: #f9f9f9;">Inquiry Type:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeInquiryType}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; background: #f9f9f9;">Email:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeEmail}</td>
      </tr>
    </table>

    <div style="margin-top: 20px; padding: 12px; background: #e8f4f8; font-size: 12px; color: #666;">
      <p style="margin: 0;"><strong>Accurate Devices</strong></p>
      <p style="margin: 5px 0 0;">Precision Industrial Solutions</p>
      <p style="margin: 5px 0 0;">Email: info@accuratedevices.co.in | Phone: +91 XXX XXX XXXX</p>
    </div>

  </div>
</body>
</html>
  `.trim();
}