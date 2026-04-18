import Link from "next/link";
import { Package, Settings, ArrowRight } from "lucide-react";
import { getProductsData } from "@/lib/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a quote for our industrial flow meters, conductivity meters, and pH instruments. Standard and custom configurations available.",
};

export default function QuotePage() {
  const productsData = getProductsData();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, #757682 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10">
        {/* Page Header */}
        <section className="max-w-7xl mx-auto px-8 pt-12 pb-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-end border-b border-outline-variant/20">
          <div>
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary tracking-tight leading-none mb-4">
              PRECISION<br />
              QUOTATION
            </h1>
            <p className="text-on-surface-variant max-w-md font-medium tracking-tight">
              Submit your technical specifications. Our engineering team will review
              the requirements and provide a detailed industrial assessment within
              24 hours.
            </p>
          </div>
          <div className="flex flex-col items-end gap-2 text-right">
            <span className="technical-label text-xs tracking-[0.2em] text-secondary font-bold">
              SYSTEM STATUS: ACTIVE
            </span>
          </div>
        </section>

        {/* Quote Options */}
        <section className="max-w-7xl mx-auto px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Standard Quote */}
            <div className="p-8 bg-surface-container-lowest border border-outline-variant/20 hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center mb-6">
                <Package className="text-primary h-6 w-6" />
              </div>
              <h2 className="text-2xl font-headline font-bold text-primary mb-4 uppercase tracking-tight">
                Standard Quote
              </h2>
              <p className="text-on-surface-variant mb-8 leading-relaxed">
                Request a quote for standard product configurations. Pre-filled with
                product specifications for quick turnaround.
              </p>
              <ul className="space-y-3 mb-8 text-sm text-on-surface-variant">
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-secondary" />
                  Standard product configurations
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-secondary" />
                  Pre-filled product specifications
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-secondary" />
                  Quick quote turnaround
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-secondary" />
                  Quantity selection
                </li>
              </ul>
              <Link
                href="/quote/standard"
                className="w-full bg-primary text-on-primary py-4 font-headline uppercase font-bold tracking-widest text-sm text-center hover:bg-primary-container transition-all flex items-center justify-center gap-2"
              >
                Request Standard Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Custom Quote */}
            <div className="p-8 bg-tertiary text-white relative overflow-hidden">
              <div className="absolute -right-16 -bottom-16 opacity-10">
                <Settings className="text-[200px]" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center mb-6">
                  <Settings className="text-secondary-container h-6 w-6" />
                </div>
                <h2 className="text-2xl font-headline font-bold mb-4 uppercase tracking-tight">
                  Custom Quote
                </h2>
                <p className="text-tertiary-fixed-dim mb-8 leading-relaxed">
                  Tailored instrumentation for non-standard process conditions.
                  Our engineering team will work with you on custom specifications.
                </p>
                <ul className="space-y-3 mb-8 text-sm text-tertiary-fixed-dim">
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-secondary" />
                    Custom specifications
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-secondary" />
                    Non-standard pipe sizes
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-secondary" />
                    Special materials
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-secondary" />
                    File upload support
                  </li>
                </ul>
                <Link
                  href="/quote/custom"
                  className="w-full bg-secondary text-white py-4 font-headline uppercase font-bold tracking-widest text-sm text-center hover:bg-secondary/90 transition-all flex items-center justify-center gap-2"
                >
                  Request Custom Quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Product Quick Links */}
        <section className="max-w-7xl mx-auto px-8 py-12 border-t border-outline-variant/20">
          <h3 className="text-xs font-bold uppercase tracking-widest text-outline mb-6">
            Quick Product Selection
          </h3>
          <div className="flex flex-wrap gap-3">
            {productsData.categories.map((category) => (
              <Link
                key={category.id}
                href={`/products/${category.products[0]?.slug || ""}`}
                className="px-4 py-2 bg-surface-container hover:bg-surface-container-high transition-colors text-sm text-on-surface-variant hover:text-primary"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
