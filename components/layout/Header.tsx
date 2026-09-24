"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/products";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-surface-container-lowest border-b border-outline-variant/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="min-w-0 text-base sm:text-xl font-bold tracking-tighter text-primary uppercase font-headline hover:text-primary-container transition-colors whitespace-nowrap"
          >
            ACCURATE DEVICES
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-headline uppercase tracking-wider transition-colors duration-150",
                  pathname === link.href
                    ? "text-primary border-b-2 border-secondary pb-1"
                    : "text-on-surface-variant hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/contact"
              className="text-primary hover:text-primary-container transition-colors"
              aria-label="contact with us"
            >
              <MessageCircle className="h-6 w-6" />
            </Link>
            <Link
              href="/quote/standard"
              className="bg-primary text-on-primary px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-primary-container transition-all active:scale-[0.99]"
            >
              Request Quote
            </Link>
          </div>

          <button
            className="shrink-0 md:hidden p-2 text-primary hover:bg-surface-container transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 bottom-0 top-14 overflow-y-auto bg-surface-container-lowest z-40">
          <nav className="flex min-h-full flex-col px-4 py-6 gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-sm font-headline uppercase tracking-wider py-3 border-b border-outline-variant/20 transition-colors",
                  pathname === link.href
                    ? "text-primary font-bold"
                    : "text-on-surface-variant"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quote/standard"
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-primary text-on-primary px-4 py-3 text-sm font-bold uppercase tracking-widest text-center mt-4"
            >
              Request Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
