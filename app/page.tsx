import Link from "next/link";
import Image from "next/image";
import { Shield, Settings, Target, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { FeaturedProductCard } from "@/components/product/ProductCard";
import { getFeaturedProducts, getProductsData } from "@/lib/products";
import { CONTACT_INFO, INDUSTRIES, SITE_CONFIG } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accurate Devices | Precision Flow Measurement Solutions Since 2017",
  description:
    "Leading manufacturer of industrial flow meters, conductivity meters, and pH instruments. Precision-engineered measurement solutions for harsh industrial environments.",
};

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const productsData = getProductsData();

  return (
    <main className="flex-1 relative isolate">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex flex-col justify-center px-8 md:px-20 overflow-hidden bg-primary isolate">
        {/* Background pattern - only ONE overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `linear-gradient(30deg, #101a77 12%, transparent 12.5%, transparent 87%, #101a77 87.5%, #101a77), linear-gradient(150deg, #101a77 12%, transparent 12.5%, transparent 87%, #101a77 87.5%, #101a77)`,
              backgroundSize: "80px 140px",
            }}
          />
        </div>

        {/* Main content */}
        <div className="relative z-10 max-w-4xl mx-auto lg:mx-0">
          <p className="technical-label text-inverse-primary mb-4">
            Industrial Instrument Engineering
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter leading-none mb-8">
            One Stop Solution for{" "}
            <span className="text-secondary">Process Control</span>
          </h1>
          <p className="text-xl text-primary-fixed leading-relaxed max-w-2xl mb-10 font-light">
            {SITE_CONFIG.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/products"
              className="bg-white text-primary px-8 py-4 font-headline uppercase font-bold tracking-widest text-sm hover:bg-surface-container-high transition-colors"
            >
              View Products
            </Link>
            <Link
              href="/quote"
              className="border border-white/30 text-white px-8 py-4 font-headline uppercase font-bold tracking-widest text-sm hover:bg-white/10 transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </div>

        {/* Bottom right tech box - CORRECT positioning */}
        <div className="absolute bottom-0 right-0 w-1/3 h-1/2 border-t border-l border-white/10 hidden lg:block z-10">
          <div className="p-8 font-mono text-[10px] text-white/20 uppercase tracking-tighter">
            REF-SPEC: AD-9921-X<br />
            TOLERANCE: +/- 0.001MM<br />
            MATERIAL: SS-316L / PTFE<br />
            STATUS: SYSTEM ACTIVE
          </div>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-24 px-8 md:px-20 bg-surface flex flex-col lg:flex-row gap-16 items-start">
        <div className="lg:w-1/3 lg:sticky lg:top-32">
          <div className="w-16 h-1 bg-secondary mb-8" />
          <h2 className="text-4xl font-bold text-primary mb-6">
            Engineered for Industrial Mastery
          </h2>
          <p className="text-on-surface-variant leading-relaxed">
            Accurate Devices stands at the forefront of technical instrumentation,
            serving as a leading manufacturer of flow, conductivity, and pH instruments.
            Our mission is to provide instruments that don&apos;t just measure—they endure.
          </p>
        </div>

        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-1 bg-surface-container-low p-1">
          <div className="bg-white p-10 flex flex-col justify-between aspect-square">
            <Target className="text-primary text-4xl" />
            <div>
              <h3 className="text-xl font-bold mb-2">High Precision</h3>
              <p className="text-sm text-on-surface-variant">
                Class-leading accuracy thresholds for critical industrial processes.
              </p>
            </div>
          </div>

          <div className="bg-white p-10 flex flex-col justify-between aspect-square">
            <Shield className="text-primary text-4xl" />
            <div>
              <h3 className="text-xl font-bold mb-2">Rugged Design</h3>
              <p className="text-sm text-on-surface-variant">
                Built with industrial-grade SS-316L and high-performance polymers.
              </p>
            </div>
          </div>

          <div className="bg-white p-10 flex flex-col justify-between aspect-square">
            <Settings className="text-primary text-4xl" />
            <div>
              <h3 className="text-xl font-bold mb-2">Reliability</h3>
              <p className="text-sm text-on-surface-variant">
                Minimized maintenance cycles with solid-state sensors.
              </p>
            </div>
          </div>

          <div className="bg-primary text-white p-10 flex flex-col justify-between aspect-square">
            <h3 className="text-3xl font-bold tracking-tighter">25+ Years</h3>
            <p className="text-sm text-primary-fixed opacity-70">
              Of uncompromised excellence in process instrumentation engineering.
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24 px-8 md:px-20 bg-surface-container-low">
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[600px]">

  {/* BIG CARD */}
  <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden">
    
    <Image
      src="/images/products/electromagnetic-banner2.png"
      alt="Electromagnetic Flowmeter"
      fill
      className="object-cover group-hover:scale-105 transition-transform duration-700"
      sizes="(max-width: 768px) 100vw, 50vw"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent z-10" />

    <div className="absolute bottom-0 left-0 p-8 z-20">
      <h3 className="text-white text-3xl font-bold mb-2">
        Electromagnetic Flowmeters
      </h3>
      <p className="text-primary-fixed mb-4">
        Precision measurement for conductive liquids.
      </p>
      <Link
        href="/products/electromagnetic-flowmeter"
        className="bg-secondary text-white px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-secondary/90 transition-colors"
      >
        Explore Series
      </Link>
    </div>
  </div>

  {/* TOP RIGHT */}
  <div className="md:col-span-2 md:row-span-1 relative group overflow-hidden">
    
    <Image
      src="/images/products/industries.jpg"
      alt="Turbine Flowmeter"
      fill
      className="object-cover opacity-60 group-hover:scale-100 transition-transform duration-700"
      sizes="(max-width: 768px) 100vw, 50vw"
    />

    <div className="absolute bottom-0 left-0 p-8 z-10">
      <h3 className="text-white text-xl font-bold mb-1">
        Turbine & PD Flowmeters
      </h3>
      <p className="text-slate-300 text-sm">
        High-accuracy volumetric flow for low viscosity liquids.
      </p>
    </div>
  </div>

  {/* BOTTOM LEFT */}
  <div className="md:col-span-1 md:row-span-1 bg-white p-8 border-l-4 border-secondary flex flex-col justify-center">
    <h3 className="text-primary font-bold mb-2 uppercase tracking-tighter">
      pH & Conductivity
    </h3>
    <p className="text-on-surface-variant text-xs">
      Analytical probes and transmitters for chemical process monitoring.
    </p>
  </div>

  {/* BOTTOM RIGHT */}
  <div className="md:col-span-1 md:row-span-1 bg-white p-8 border-l-4 border-primary flex flex-col justify-center">
    <h3 className="text-primary font-bold mb-2 uppercase tracking-tighter">
      Level Sensors
    </h3>
    <p className="text-on-surface-variant text-xs">
      Ultrasonic and hydrostatic solutions for tank management.
    </p>
  </div>

</div>
      </section>
 
      {/* Featured Products */}
      <section className="py-24 px-8 md:px-20 bg-white">
        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-outline-variant mb-12 text-center">
          Featured Technical Solutions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {featuredProducts.slice(0, 3).map((product) => (
            <FeaturedProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-24 px-8 md:px-20 bg-tertiary text-white overflow-hidden relative">

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl font-bold tracking-tighter mb-8 leading-tight">
              Delivering Precision Across Diverse{" "}
              <span className="text-secondary">Industrial Ecosystems</span>
            </h2>
            <div className="space-y-6">
              {INDUSTRIES.slice(0, 3).map((industry) => (
                <div key={industry.id} className="flex gap-6 items-start">
                  <span className="w-10 h-[1px] bg-secondary mt-3" />
                  <div>
                    <h4 className="font-bold text-xl mb-1">{industry.name}</h4>
                    <p className="text-tertiary-fixed-dim text-sm">
                      {industry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-secondary p-12 self-center">
            <h3 className="text-2xl font-bold mb-6 tracking-tight">
              Need a Custom  Solution?
            </h3>
            <Link
              href="/contact"
              className="inline-block bg-primary text-white px-8 py-4 uppercase font-headline font-bold text-xs tracking-widest hover:brightness-110 transition-all"
            >
              Consult with us
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Contact Strip */}
      <section className="bg-surface-container px-8 md:px-20 py-10 flex flex-col md:flex-row justify-between items-center gap-8 border-y border-outline-variant/20">
        <div className="flex items-center gap-4">
          <div className="bg-white p-3">
            <Phone className="text-primary h-6 w-6" />
          </div>
          <div>
            <p className="technical-label text-[10px] text-outline">Sales Hotline</p>
            <p className="font-bold text-primary tracking-wider">
              {CONTACT_INFO.phone}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-white p-3">
            <Mail className="text-primary h-6 w-6" />
          </div>
          <div>
            <p className="technical-label text-[10px] text-outline">
              Technical Support
            </p>
            <p className="font-bold text-primary tracking-wider">
              {CONTACT_INFO.email}
            </p>  
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-white p-3">
            <MapPin className="text-primary h-6 w-6" />
          </div>
          <div>
            <p className="technical-label text-[10px] text-outline">Factory HQ</p>
            <p className="font-bold text-primary tracking-wider text-sm">
              {CONTACT_INFO.address.city}, {CONTACT_INFO.address.postalCode}
            </p>
          </div>
        </div>

        <Link
          href="/contact"
          className="bg-primary text-white px-8 py-4 font-headline text-xs font-bold uppercase tracking-widest hover:bg-primary-container transition-colors whitespace-nowrap"
        >
          Enquiry Form
        </Link>
      </section>
    </main>
  );
}

//   <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden">
  
//                   {/* IMAGE */}
//                   <Image
//                     src="/images/electromagnetic-flowmeter-banner.jpg" // change path
//                     alt="Electromagnetic Flowmeter"
//                     fill
//                     className="object-cover group-hover:scale-105 transition-transform duration-700"
//                     sizes="(max-width: 768px) 100vw, 50vw"
//                   />

//                   {/* OVERLAY (for readability) */}
//                   <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent z-10" />

//                   {/* CONTENT */}
//                   <div className="absolute bottom-0 left-0 p-8 z-20">
//                     <h3 className="text-white text-3xl font-bold mb-2">
//                       Electromagnetic Flowmeters
//                     </h3>
//                     <p className="text-primary-fixed mb-4">
//                       Precision measurement for conductive liquids.
//                     </p>
//                     <Link
//                       href="/images/products/banner2.png"
//                       className="bg-secondary text-white px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-secondary/90 transition-colors"
//                     >
//                       Explore Series
//                     </Link>
//                   </div>
// </div>