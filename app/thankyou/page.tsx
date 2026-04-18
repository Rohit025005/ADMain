import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { WHATSAPP_CONFIG } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your inquiry has been submitted successfully.",
};

export default function ThankYouPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto">
        <CheckCircle className="text-secondary text-6xl mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-primary mb-4">
          Thank You!
        </h1>
        <p className="text-on-surface-variant mb-8 leading-relaxed">
          Your inquiry has been submitted successfully. Our engineering team will
          review your requirements and respond within 2 hours during business hours.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/products"
            className="bg-primary text-white px-6 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary-container transition-all inline-flex items-center justify-center gap-2"
          >
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={`https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodeURIComponent(
              WHATSAPP_CONFIG.message()
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-whatsapp text-white px-6 py-4 font-bold uppercase tracking-widest text-sm hover:bg-whatsapp/90 transition-all inline-flex items-center justify-center gap-2"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
