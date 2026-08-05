import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.accuratedevices.co.in"
  ),
  title: {
    default: "Accurate Devices | Precision Flow Measurement Solutions",
    template: "%s | Accurate Devices",
  },
  description:
    "Leading manufacturer of industrial flow meters, conductivity meters, and pH instruments. Precision-engineered measurement solutions for harsh industrial environments since 2017.",
  keywords: [
    "flow meter",
    "turbine flowmeter",
    "electromagnetic flowmeter",
    "conductivity meter",
    "pH meter",
    "industrial instruments",
    "Pune India",
  ],
  authors: [{ name: "Accurate Devices" }],
  creator: "Accurate Devices",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.accuratedevices.co.in",
    siteName: "Accurate Devices",
    title: "Accurate Devices | Precision Flow Measurement Solutions",
    description:
      "Leading manufacturer of industrial flow meters, conductivity meters, and pH instruments.",
    images: ["/og/image.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Accurate Devices | Precision Flow Measurement Solutions",
    description:
      "Leading manufacturer of industrial flow meters, conductivity meters, and pH instruments.",
    images: ["/og/image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen flex flex-col bg-surface text-on-surface antialiased overflow-x-hidden">
        <Header />
        <main className="flex-1 relative isolate">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
