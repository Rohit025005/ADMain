export interface QuoteRequestData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  product?: string;
  quantity?: number;
  quoteType?: string;
  requirements?: string;
  customFields?: Record<string, string>;
}

// 🔒 Escape HTML to prevent injection
function escapeHtml(str?: string | number): string {
  if (str === undefined || str === null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function getQuoteRequestEmailHtml(data: QuoteRequestData): string {
  const {
    name,
    email,
    phone,
    company,
    product,
    quantity,
    quoteType,
    requirements,
    customFields,
  } = data;

  // ✅ sanitize + fallback properly
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone?.trim()) || "Not specified";
  const safeCompany = escapeHtml(company?.trim()) || "Not specified";
  const safeProduct = escapeHtml(product?.trim()) || "Not specified";
  const safeQuoteType = escapeHtml(quoteType?.trim()) || "Standard";
  const safeQuantity = escapeHtml(quantity ?? 1);
  const safeRequirements =
    escapeHtml(requirements?.trim()) ||
    "No additional requirements specified";

  // ✅ Custom fields (sanitized)
  let customFieldsHtml = "";
  if (customFields && Object.keys(customFields).length > 0) {
    customFieldsHtml = `
      <h3 style="margin-top: 16px; color: #1e3a5f;">Custom Specifications:</h3>
      <table style="width: 100%; border-collapse: collapse; margin-top: 8px;">
        ${Object.entries(customFields)
          .map(([key, value]) => {
            const safeKey = escapeHtml(key);
            const safeValue = escapeHtml(value);
            return `
              <tr>
                <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; width: 40%; background: #f9f9f9;">
                  ${safeKey}
                </td>
                <td style="padding: 8px; border: 1px solid #ddd;">
                  ${safeValue}
                </td>
              </tr>
            `;
          })
          .join("")}
      </table>
    `;
  }

  // ✅ Consistent timestamp (India timezone)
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
    <h1 style="margin: 0;">New Quote Request</h1>
    <p style="margin: 5px 0 0;">From: ${safeName}</p>
  </div>
  
  <div style="padding: 20px; background: #f5f5f5;">
    
    <h3 style="margin-top: 0; color: #1e3a5f;">Quote Details:</h3>
    
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; width: 40%; background: #f9f9f9;">Quote Type:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeQuoteType}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; background: #f9f9f9;">Product:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeProduct}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; background: #f9f9f9;">Quantity:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeQuantity}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; background: #f9f9f9;">Company:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeCompany}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; background: #f9f9f9;">Email:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safeEmail}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold; background: #f9f9f9;">Phone:</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${safePhone}</td>
      </tr>
    </table>

    ${customFieldsHtml}

    <h3 style="margin-top: 16px; color: #1e3a5f;">Additional Requirements:</h3>
    <p style="padding: 12px; background: white; border: 1px solid #ddd; min-height: 60px;">
      ${safeRequirements}
    </p>

    <div style="margin-top: 20px; padding: 12px; background: #e8f4f8; font-size: 12px; color: #666;">
      <p style="margin: 0;">This quote request was submitted from the Accurate Devices website.</p>
      <p style="margin: 5px 0 0;">Timestamp: ${timestamp}</p>
    </div>

  </div>
</body>
</html>
`.trim();
}