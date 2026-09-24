"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Shield, Target, CheckCircle, ArrowRight, Layers, Cpu, Globe, Activity } from "lucide-react";
import { useRef } from "react";

/**
 * Banner Image Prompt:
 * "Modern industrial laboratory interior, bright natural lighting, white surfaces, precision measurement equipment on clean marble desk, minimalist corporate photography, 8k, photorealistic"
 */

const VERTICALS = [
  {
    id: "aerospace",
    number: "01",
    title: "Aerospace",
    description: "Structural integrity sensors for fuselage testing and turbine velocity monitoring.",
    icon: Globe,
  },
  {
    id: "renewables",
    number: "02",
    title: "Renewables",
    description: "Offshore wind turbine load analysis and photovoltaic efficiency tracking systems.",
    icon: Activity,
  },
  {
    id: "oil-gas",
    number: "03",
    title: "Oil & Gas",
    description: "Hazardous-area rated instrumentation for wellhead pressure and flow management.",
    icon: Layers,
  },
];

const FEATURES = [
  {
    icon: Shield,
    title: "Extreme Reliability",
    desc: "Tested for 100,000+ duty cycles in the harshest environments.",
  },
  {
    icon: Target,
    title: "Sub-Micron Accuracy",
    desc: "Calibration beyond NIST benchmarks for uncompromising precision.",
  },
  {
    icon: Cpu,
    title: "Vertical Manufacturing",
    desc: "Advanced CNC milling combined with proprietary sensor calibration.",
  },
];

const BannerSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1.2 }}
      className="relative w-full h-[70vh] min-h-[520px] md:h-[70vh] overflow-hidden bg-white"
    >
      {/* Abstract clean background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-white" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gray-50 to-transparent opacity-50" />
      
      <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-blue-50 text-blue-700 text-xs font-bold tracking-widest mb-5 border border-blue-100 shadow-sm">
            EST. 2017 // TECHNICAL LEADERSHIP
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 leading-none tracking-tighter mb-6">
            PRECISION <br />
            <span className="text-blue-600">ENGINEERED.</span>
          </h1>
          <p className="text-gray-600 max-w-xl text-base sm:text-lg md:text-xl font-medium leading-relaxed border-l-4 border-blue-500 pl-4 sm:pl-6">
            ACCURATE DEVICES provides the bedrock of industrial measurement.
            From aerospace testing to deep-sea extraction, we manufacture
            high-performance instruments that thrive where others fail.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

const FeatureCard = ({
  icon: Icon,
  title,
  desc,
  index,
}: (typeof FEATURES)[number] & { index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ y: 50, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative bg-white border border-gray-200 p-6 sm:p-8 rounded-2xl hover:border-blue-300 hover:shadow-xl transition-all duration-300"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
          <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
};

const VerticalCard = ({
  v,
  index,
}: {
  v: (typeof VERTICALS)[number];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const Icon = v.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ y: 30, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white border border-gray-200 p-6 sm:p-8 rounded-xl hover:border-blue-400 hover:shadow-lg transition-all duration-300 overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon className="w-24 h-24 text-blue-600" />
      </div>
      <span className="text-4xl font-black text-gray-200 group-hover:text-blue-100 transition-colors block mb-4">
        {v.number}
      </span>
      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
        {v.title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-600 transition-colors">
        {v.description}
      </p>
      <div className="mt-6 flex items-center text-blue-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
        <span>Explore Solutions</span>
        <ArrowRight className="w-4 h-4 ml-2" />
      </div>
    </motion.div>
  );
};

export default function AboutContent() {
  return (
    <div className="w-full min-w-0 bg-white text-gray-900 selection:bg-blue-200 selection:text-blue-900">
      {/* HERO */}
      <BannerSection />

      {/* COMPANY OVERVIEW */}
      <section className="py-16 sm:py-20 lg:py-24 relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900">
              Engineered for <span className="text-blue-600">Excellence</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Our facility integrates vertical manufacturing stacks, combining
              advanced CNC milling with proprietary sensor calibration.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <FeatureCard key={i} index={i} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50 relative overflow-hidden border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 min-w-0 w-full"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-gray-900">
              Built for the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                Abyss.
              </span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Aerospace-grade 316L stainless steel. Withstands 500 bar pressure
              and -40°C to +150°C environments.
            </p>
            <ul className="space-y-4">
              {["Hermetic sealing", "RF interference shielding", "IP65 protection"].map(
                (item, i) => (
                  <motion.li
                    key={item}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 text-gray-700 font-medium"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-blue-600" />
                    </div>
                    <span>{item}</span>
                  </motion.li>
                )
              )}
            </ul>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 min-w-0 w-full grid grid-cols-2 gap-3 sm:gap-4"
          >
            {[
              { val: "500+", label: "Bar Pressure" },
              { val: "100k+", label: "Duty Cycles" },
              { val: "-40°C", label: "To +150°C" },
              { val: "IP65", label: "Protection" }
            ].map((stat, i) => (
              <div key={i} className={`bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all ${i % 2 !== 0 ? 'md:mt-8' : ''}`}>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 break-words">{stat.val}</div>
                <div className="text-xs sm:text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* VERTICALS */}
      <section className="py-16 sm:py-20 lg:py-24 relative bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900">
              Vertical <span className="text-blue-600">Markets</span>
            </h2>
            <p className="text-gray-500">
              Specialized solutions for critical industries.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {VERTICALS.map((v, i) => (
              <VerticalCard key={v.id} v={v} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center relative z-10">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-6 sm:p-10 md:p-16 rounded-3xl shadow-xl border border-gray-100"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-gray-900">
              Ready to Discuss Your <br />
              Requirements?
            </h2>
            <p className="text-gray-500 mb-10 max-w-xl mx-auto">
              Let our engineers design a custom measurement solution for your most
              challenging applications.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/quote/standard"
                className="group relative inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-blue-600 rounded-lg hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 focus:ring-offset-white"
              >
                <span>Request Quote</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 text-base font-bold text-gray-700 transition-all duration-200 bg-transparent border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 focus:ring-offset-white"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
