import Link from "next/link";
import Image from "next/image";
import { Shield, Settings, Target, Phone, Mail, MapPin } from "lucide-react";
import { FeaturedProductCard } from "@/components/product/ProductCard";
import { getFeaturedProducts } from "@/lib/products";
import { CONTACT_INFO, INDUSTRIES } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accurate Devices | Precision Flow Measurement Solutions Since 2017",
  description:
    "Leading manufacturer of industrial flow meters, conductivity meters, and pH instruments. Precision-engineered measurement solutions for harsh industrial environments.",
};

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <section className="flex-1 relative isolate">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100dvh-3.5rem)] md:min-h-[650px] flex items-center px-4 sm:px-6 md:px-20 py-16 overflow-hidden">

  {/*  BACKGROUND IMAGE */}
  <div className="absolute inset-0 z-0">
    <Image
      // src="public\images\products\hero-banner.png"
      // src="/images/products/banner101.png"  //  put your banner here
      src="/images/products/home page banner.png"  //  put your banner here
      alt="Industrial Landscape"
      fill
      preload
      sizes="100vw"
      className="object-cover"
    />
  </div>

  {/*  DARK OVERLAY (IMPORTANT for readability) */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1c]/90 via-[#0a0f1c]/70 to-transparent z-10" />

  {/*  CONTENT */}
  <div className="relative z-20 w-full max-w-4xl min-w-0">
    <p className="text-blue-400 text-xs sm:text-sm tracking-widest mb-4">
      INDUSTRIAL INSTRUMENT ENGINEERING
    </p>

    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6 text-white">
      Built to measure what matters 
    </h1>

    <p className="text-base sm:text-lg text-gray-300 max-w-xl mb-8">
      Manufacturer for industrial flow meters, conductivity meters, and pH
      instruments. Precision-engineered solutions for harsh environments.
    </p>

    <div className="flex flex-col sm:flex-row gap-4">
      <Link
        href="/products"
        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md font-semibold text-white text-center"
      >
        View Products →
      </Link>

      <Link
        href="/quote/standard"
        className="w-full sm:w-auto border border-white/40 px-6 py-3 rounded-md text-white hover:bg-white/10 text-center"
      >
        Request a Quote
      </Link>
    </div>

    {/* TRUST STRIP */}
    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-6 mt-8 text-xs sm:text-sm text-gray-300">
      <span> ±0.2% Accuracy </span>
      <span> ISO Certified</span>
      <span> Rated for -40°C to 180°C</span>
    </div>
  </div>

</section>

      {/* Company Intro */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-20 bg-surface flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
        <div className="lg:w-1/3 lg:sticky lg:top-32">
          <div className="w-16 h-1 bg-secondary mb-8" />
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-6">
            Engineered for Industrial Mastery
          </h2>
          <p className="text-on-surface-variant leading-relaxed">
            Accurate Devices stands at the forefront of technical instrumentation,
            serving as a leading manufacturer of flow, conductivity, and pH instruments.
            Our mission is to provide instruments that don&apos;t just measure they endure.
          </p>
        </div>

       <div className="lg:w-2/3 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-4 bg-surface-container-low">
  <div className="bg-white p-6 flex flex-col gap-4">
    <Target className="text-primary w-5 h-5" />
    <div>
      <h3 className="text-sm font-semibold mb-1">High Precision</h3>
      <p className="text-xs text-on-surface-variant leading-relaxed">
        Class-leading accuracy thresholds for critical industrial processes.
      </p>
    </div>
  </div>

  <div className="bg-white p-6 flex flex-col gap-4">
    <Shield className="text-primary w-5 h-5" />
    <div>
      <h3 className="text-sm font-semibold mb-1">Rugged Design</h3>
      <p className="text-xs text-on-surface-variant leading-relaxed">
        Built with industrial-grade SS-316L and high-performance polymers.
      </p>
    </div>
  </div>

  <div className="bg-white p-6 flex flex-col gap-4">
    <Settings className="text-primary w-5 h-5" />
    <div>
      <h3 className="text-sm font-semibold mb-1">Reliability</h3>
      <p className="text-xs text-on-surface-variant leading-relaxed">
        Minimized maintenance cycles with solid-state sensors.
      </p>
    </div>
  </div>

  <div className="bg-primary text-white p-6 flex flex-col justify-between gap-4">
    <h3 className="text-2xl font-bold tracking-tight">5+ Years</h3>
    <p className="text-xs opacity-70 leading-relaxed">
      Of uncompromised excellence in process instrumentation engineering.
    </p>
  </div>
</div>
      </section>

      {/* Product Categories */}
     {/* Product Categories */}
 <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-20 bg-surface-container-low">
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-3 h-auto md:h-[420px]">

    {/* BIG CARD */}
    <div className="aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto relative group overflow-hidden">
  <Image
    src="/images/products/banner101.png"
    alt="Electromagnetic Flowmeter"
    fill
    className="object-cover group-hover:scale-105 transition-transform duration-700"
    sizes="(max-width: 768px) 100vw, 50vw"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />
  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 z-20">
    <span className="inline-block bg-secondary text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 mb-3">
      Flagship Series
    </span>
    <h3 className="text-white text-2xl font-bold mb-1 leading-tight">
      Electromagnetic Flowmeters
    </h3>
    <p className="text-white/70 text-sm mb-4">
      Precision measurement for conductive liquids.
    </p>
    <Link
      href="/products/electromagnetic-flowmeter"
      className="inline-block bg-secondary text-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest hover:bg-secondary/90 transition-colors"
    >
      Explore Series
    </Link>
  </div>
</div>

    {/* TOP RIGHT */}
    <div className="aspect-[4/3] md:col-span-2 md:aspect-auto relative group overflow-hidden">
      <Image
        src="/images/products/electromagnetic-flowmeter.jpg"
        alt="Turbine and positive displacement flowmeters"
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-700"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent z-10" />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 z-20">
        <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Mechanical</p>
        <h3 className="text-white text-lg font-bold leading-tight">
          Turbine & PD Flowmeters
        </h3>
        <p className="text-white/70 text-sm">
          High-accuracy volumetric flow for low viscosity liquids.
        </p>
      </div>
    </div>

    {/* BOTTOM LEFT */}
    <div className="md:col-span-1 bg-white p-6 flex flex-col justify-between border border-surface-container">
      <p className="text-xs text-on-surface-variant uppercase tracking-widest">Analytical</p>
      <div>
        <h3 className="text-primary font-bold text-sm mb-1">pH & Conductivity</h3>
        <p className="text-on-surface-variant text-xs leading-relaxed">
          Analytical probes and transmitters for chemical process monitoring.
        </p>
      </div>
    </div>

    {/* BOTTOM RIGHT */}
    <div className="md:col-span-1 bg-primary p-6 flex flex-col justify-between">
      <p className="text-white/50 text-xs uppercase tracking-widest">Level</p>
      <div>
        <h3 className="text-white font-bold text-sm mb-1">Level Sensors</h3>
        <p className="text-white/60 text-xs leading-relaxed">
          Ultrasonic and hydrostatic solutions for tank management.
        </p>
      </div>
    </div>

  </div>
</section>
 
      {/* Featured Products */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-20 bg-white">
        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-outline-variant mb-12 text-center">
          Featured Technical Solutions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          {featuredProducts.slice(0, 3).map((product) => (
            <FeaturedProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Industries Served */}
      {/* Industries Served */}
<section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-20 bg-tertiary text-white overflow-hidden relative">

  {/* subtle blueprint grid texture */}
  <div
    className="absolute inset-0 opacity-[0.04] pointer-events-none"
    style={{
      backgroundImage:
        "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
      backgroundSize: "40px 40px",
    }}
  />

  <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
    <div>
      <p className="technical-label text-[10px] text-secondary mb-4 tracking-widest">
        SECTOR COVERAGE
      </p>
      <h2 className="text-4xl sm:text-5xl font-bold tracking-tighter mb-8 sm:mb-10 leading-tight">
        Delivering Precision Across Diverse{" "}
        <span className="text-secondary">Industrial Ecosystems</span>
      </h2>

      <div className="space-y-0 border-t border-white/10">
        {INDUSTRIES.slice(0, 3).map((industry, i) => (
          <div
            key={industry.id}
            className="flex gap-6 items-start py-6 border-b border-white/10 group hover:border-secondary/50 transition-colors"
          >
            <span className="technical-label text-xs text-white/30 pt-1 font-mono">
              0{i + 1}
            </span>
            <div className="min-w-0">
              <h4 className="font-bold text-xl mb-1 group-hover:text-secondary transition-colors">
                {industry.name}
              </h4>
              <p className="text-tertiary-fixed-dim text-sm">
                {industry.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* CTA — bordered, not filled; corner brackets for technical feel */}
    <div className="relative self-center border border-secondary/40 p-6 sm:p-8 lg:p-12">
      <span className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-secondary" />
      <span className="absolute -top-px -right-px w-4 h-4 border-t-2 border-r-2 border-secondary" />
      <span className="absolute -bottom-px -left-px w-4 h-4 border-b-2 border-l-2 border-secondary" />
      <span className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-secondary" />

      <p className="technical-label text-[10px] text-secondary mb-3 tracking-widest">
        CUSTOM ENGINEERING
      </p>
      <h3 className="text-3xl font-bold mb-6 tracking-tight leading-tight">
        Need a Solution Built to Spec?
      </h3>
      <Link
        href="/contact"
        className="inline-block bg-secondary text-white px-8 py-4 uppercase font-headline font-bold text-xs tracking-widest hover:brightness-110 transition-all text-center w-full sm:w-auto"
      >
        Consult with us
      </Link>
    </div>
  </div>
</section>

      {/* Quick Contact Strip */}
      <section className="bg-surface-container px-4 sm:px-6 md:px-20 py-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8 border-y border-outline-variant/20">
        <div className="flex w-full lg:w-auto min-w-0 items-center gap-4">
          <div className="bg-white p-3 shrink-0">
            <Phone className="text-primary h-6 w-6" />
          </div>
          <div className="min-w-0">
            <p className="technical-label text-[10px] text-outline">Contact</p>
            <p className="font-bold text-primary tracking-wider">
              {CONTACT_INFO.phone}
            </p>
          </div>
        </div>

        <div className="flex w-full lg:w-auto min-w-0 items-center gap-4">
          <div className="bg-white p-3 shrink-0">
            <Mail className="text-primary h-6 w-6" />
          </div>
          <div className="min-w-0">
            <p className="technical-label text-[10px] text-outline">
              Email
            </p>
            <p className="font-bold text-primary tracking-wider break-all">
              {CONTACT_INFO.email}
            </p>  
          </div>
        </div>

        <div className="flex w-full lg:w-auto min-w-0 items-center gap-4">
          <div className="bg-white p-3 shrink-0">
            <MapPin className="text-primary h-6 w-6" />
          </div>
          <div className="min-w-0">
            <p className="technical-label text-[10px] text-outline">Location</p>
            <p className="font-bold text-primary tracking-wider text-sm">
              {CONTACT_INFO.address.city}, {CONTACT_INFO.address.postalCode}
            </p>
          </div>
        </div>

        <Link
          href="/contact"
          className="w-full lg:w-auto bg-primary text-white px-8 py-4 font-headline text-xs font-bold uppercase tracking-widest hover:bg-primary-container transition-colors whitespace-nowrap text-center"
        >
          Enquiry Form
        </Link>
      </section>
    </section>
  );
}