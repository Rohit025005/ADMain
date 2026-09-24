import Link from "next/link";
import { CONTACT_INFO, NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-tertiary text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="text-xl font-black uppercase tracking-tighter hover:text-secondary transition-colors"
            >
              {SITE_CONFIG.name}
            </Link>
            <p className="mt-4 text-sm text-tertiary-fixed-dim leading-relaxed">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-tertiary-fixed-dim hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/quote/standard"
                  className="text-sm text-tertiary-fixed-dim hover:text-white transition-colors"
                >
                  Request Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="text-tertiary-fixed-dim hover:text-white transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-tertiary-fixed-dim hover:text-white transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="text-tertiary-fixed-dim">
                {CONTACT_INFO.address.line1}
                <br />
                {CONTACT_INFO.address.line2}
                <br />
                {CONTACT_INFO.address.city}, {CONTACT_INFO.address.postalCode}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">
              Business Hours
            </h3>
            <ul className="space-y-2 text-sm text-tertiary-fixed-dim">
              <li className="flex justify-between gap-4">
                <span>Mon - Fri</span>
                <span>{CONTACT_INFO.businessHours.weekdays}</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sat - Sun</span>
                <span className="text-secondary">{CONTACT_INFO.businessHours.weekends}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-xs uppercase tracking-[0.05em] text-slate-400">
            &copy; {currentYear} {SITE_CONFIG.name}. Industrial Precision Guaranteed.
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-6">
            <Link
              href="/privacy"
              className="text-xs uppercase tracking-[0.05em] text-slate-400 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs uppercase tracking-[0.05em] text-slate-400 hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <span className="text-xs uppercase tracking-[0.05em] text-secondary">
              ISO 9001:2015
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
