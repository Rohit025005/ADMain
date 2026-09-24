"use client";

import { MessageCircle } from "lucide-react";
import { WHATSAPP_CONFIG, CONTACT_INFO } from "@/lib/constants";

export default function WhatsAppFloat() {
  const whatsappUrl = WHATSAPP_CONFIG.number
    ? `https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodeURIComponent(
        WHATSAPP_CONFIG.message()
      )}`
    : `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
        WHATSAPP_CONFIG.message()
      )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 bg-whatsapp text-white w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all group pb-[env(safe-area-inset-bottom)]"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7 fill-current" />
      <span className="absolute -top-10 right-0 bg-primary text-on-primary text-[10px] font-bold px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-widest">
        {WHATSAPP_CONFIG.ctaText}
      </span>
    </a>
  );
}
