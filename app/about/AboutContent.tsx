"use client";

import Link from "next/link";
import { Shield, Target, CheckCircle } from "lucide-react";

const VERTICALS = [
{
id: "aerospace",
number: "01/",
title: "Aerospace",
description:
"Structural integrity sensors for fuselage testing and turbine velocity monitoring.",
},
{
id: "renewables",
number: "02/",
title: "Renewables",
description:
"Offshore wind turbine load analysis and photovoltaic efficiency tracking systems.",
},
{
id: "oil-gas",
number: "03/",
title: "Oil & Gas",
description:
"Hazardous-area rated instrumentation for wellhead pressure and flow management.",
},
];

export default function AboutContent() {
return ( <div className="w-full overflow-x-hidden">


{/* HERO */}
<section
  className="relative w-full min-h-[70vh] flex items-center bg-primary"
  // style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
>
  {/* overlay - stronger on left so text is readable, fades to show image on right */}
  <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/30 z-10" />

  {/* content */}
  <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-10">
    <span className="text-sm text-secondary-container mb-4 block">
      Est. 2017 // Technical Leadership
    </span>
    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
      PRECISION <br /> ENGINEERED.
    </h1>
    <p className="text-white/80 max-w-xl text-base md:text-lg">
      ACCURATE DEVICES provides the bedrock of industrial measurement.
      From aerospace testing to deep-sea extraction, we manufacture
      high-performance instruments that thrive where others fail.
    </p>
  </div>
</section>

  {/* COMPANY OVERVIEW */}
  <section className="py-16 md:py-24 bg-surface">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <div className="grid md:grid-cols-4 gap-6">

        {/* BIG CARD */}
        <div className="md:col-span-2 bg-surface-container-lowest p-8 md:p-12 border-l-4 border-primary">
          <span className="text-primary text-sm mb-4 block">
            01 / Manufacturing
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Mastery in Every Micron.
          </h2>

          <p className="text-on-surface-variant text-sm md:text-base">
            Our facility integrates vertical manufacturing stacks, combining
            advanced CNC milling with proprietary sensor calibration.
          </p>
        </div>

        {/* RELIABILITY */}
        <div className="bg-primary p-6 flex flex-col justify-between">
          <Shield className="text-secondary-container w-8 h-8" />
          <div>
            <h3 className="text-white font-bold">Extreme Reliability</h3>
            <p className="text-white/70 text-sm">
              Tested for 100,000+ duty cycles.
            </p>
          </div>
        </div>

        {/* ACCURACY */}
        <div className="bg-surface-container-high p-6 flex flex-col justify-between">
          <Target className="text-primary w-8 h-8" />
          <div>
            <h3 className="text-primary font-bold">Sub-Micron Accuracy</h3>
            <p className="text-sm text-on-surface-variant">
              Calibration beyond NIST benchmarks.
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>

  {/* WHY US */}
  <section className="py-16 md:py-24 bg-tertiary text-white">
    <div className="max-w-6xl mx-auto px-6 md:px-10">
      <h2 className="text-3xl md:text-5xl font-bold mb-6">
        Built for the Abyss.
      </h2>

      <p className="text-white/80 mb-10 max-w-2xl">
        Aerospace-grade 316L stainless steel. Withstands 500 bar pressure
        and -40°C to +150°C environments.
      </p>

      <ul className="space-y-4">
        {[
          "Hermetic sealing",
          "RF interference shielding",
          "IP65 protection",
        ].map((item) => (
          <li key={item} className="flex gap-3 items-center">
            <CheckCircle className="text-secondary-container w-5 h-5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>

  {/* VERTICALS */}
  <section className="py-16 md:py-24 bg-surface">
    <div className="max-w-7xl mx-auto px-6 md:px-10">
      <h2 className="text-3xl md:text-5xl font-bold text-primary mb-10">
        Vertical Markets
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {VERTICALS.map((v) => (
          <div
            key={v.id}
            className="p-6 bg-surface-container hover:bg-primary transition group"
          >
            <span className="text-primary group-hover:text-white">
              {v.number}
            </span>

            <h3 className="text-xl font-bold mt-4 group-hover:text-white">
              {v.title}
            </h3>

            <p className="text-sm mt-2 text-on-surface-variant group-hover:text-white/80">
              {v.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* CTA */}
  <section className="py-16 md:py-24 text-center bg-surface-container-low">
    <h2 className="text-2xl md:text-4xl font-bold text-primary mb-6">
      Ready to Discuss Your Requirements?
    </h2>

    <div className="flex justify-center gap-4 flex-wrap">
      <Link
        href="/quote"
        className="bg-primary text-white px-6 py-3"
      >
        Request Quote
      </Link>

      <Link
        href="/contact"
        className="border border-primary text-primary px-6 py-3"
      >
        Contact
      </Link>
    </div>
  </section>

</div>


);
}
