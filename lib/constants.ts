export const SITE_CONFIG = {
  name: "ACCURATE DEVICES",
  tagline: "Precision Flow Measurement Solutions Since 2017",
  description:
    " manufacturer for industrial flow meters, conductivity meters, and pH instruments. Precision-engineered measurement solutions for harsh industrial environments.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.accuratedevices.co.in",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
} as const;

export const CONTACT_INFO = {
  phone: "+91 9822775008",
  phoneFormatted: "+91 9822775008",
  email: "info@accuratedevices.co.in",
  secondaryEmail: "accuratedevices1@gmail.com",
  whatsapp: "919822775008",
  address: {
    line1: "A 11, Vitthal Sanskruti",
    line2: "Lane B 39, Dhayari",
    line3: "Sinhgad Road",
    city: "Pune",
    state: "Maharashtra",
    postalCode: "411041",
    country: "India",
  },
  coordinates: {
    lat: 18.4579,
    lng: 73.8278,
  },
  businessHours: {
    weekdays: "08:00 - 18:00",
    weekends: "Emergency Only",
  },
  responseTime: "< 120 Minutes",
} as const;

export const WHATSAPP_CONFIG = {
  number: CONTACT_INFO.whatsapp,
  message: (productName?: string) =>
    `Hello Accurate Devices, I would like to enquire about ${
      productName || "your products"
    }. Can you share pricing and specifications?`,
  ctaText: "Chat with Engineering",
} as const;

export const EMAIL_CONFIG = {
  to: [CONTACT_INFO.email, CONTACT_INFO.secondaryEmail],
  subjectPrefix: "[Accurate Devices Website]",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
] as const;

export const SOCIAL_LINKS = {
  linkedin: "#",
  twitter: "#",
  facebook: "#",
} as const;

export const TRUST_INDICATORS = [
  { value: "±0.5%", label: "Accuracy" },
  { value: "IP65", label: "Protection" },
  { value: "12", label: "Months Warranty" },
] as const;

export const INDUSTRIES = [
  {
    id: "water-wastewater",
    name: "Water & Wastewater Treatment",
    description:
      "Flow management and analytical monitoring for municipal and industrial water cycles.",
  },
  {
    id: "chemical",
    name: "Chemical Process Plants",
    description:
      "Corrosion-resistant instrumentation for chemical dosing and flow control.",
  },
  {
    id: "food-beverage",
    name: "Food & Beverage",
    description:
      "Sanitary flow measurement solutions compliant with strict hygiene standards.",
  },
  {
    id: "oil-gas",
    name: "Oil & Gas",
    description:
      "Hazardous-area rated instrumentation for wellhead pressure and flow management.",
  },
] as const;
