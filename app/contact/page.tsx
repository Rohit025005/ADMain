"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    inquiryType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit");
      }

      setIsSubmitted(true);
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <span className="technical-label text-secondary font-bold text-xs mb-4 block">
              Communication Protocol
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-primary leading-none tracking-tighter uppercase">
              Get In<br />
              Touch.
            </h1>
          </div>
          <div className="md:col-span-4 pb-2 border-l-4 border-secondary pl-6">
            <p className="text-on-surface-variant text-lg leading-relaxed">
              Precision engineering requires direct dialogue. Connect with our
              technical specialists for system configurations and industrial solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="px-4 sm:px-6 md:px-12 pb-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="bg-surface-container-lowest p-6 sm:p-8 flex flex-col justify-between aspect-square md:aspect-auto min-h-[240px] hover:bg-primary-container group transition-colors duration-300"
          >
            <Phone className="text-secondary text-4xl mb-6 group-hover:text-inverse-primary" />
            <div>
              <h3 className="text-xs uppercase tracking-[0.1em] font-bold text-on-surface-variant mb-2 group-hover:text-surface-variant">
                Technical Support
              </h3>
              <p className="text-2xl font-headline font-bold text-primary group-hover:text-white">
                {CONTACT_INFO.phone}
              </p>
            </div>
          </a>

          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="bg-surface-container-high p-6 sm:p-8 flex flex-col justify-between min-h-[240px] hover:bg-primary-container group transition-colors duration-300"
          >
            <Mail className="text-secondary text-4xl mb-6 group-hover:text-inverse-primary" />
            <div>
              <h3 className="text-xs uppercase tracking-[0.1em] font-bold text-on-surface-variant mb-2 group-hover:text-surface-variant">
                Sales & Inquiries
              </h3>
              <p className="text-lg sm:text-2xl font-headline font-bold text-primary group-hover:text-white break-all">
                {CONTACT_INFO.email}
              </p>
            </div>
          </a>

          <div className="bg-surface-container-lowest p-6 sm:p-8 flex flex-col justify-between min-h-[240px] hover:bg-primary-container group transition-colors duration-300">
            <MapPin className="text-secondary text-4xl mb-6 group-hover:text-inverse-primary" />
            <div>
              <h3 className="text-xs uppercase tracking-[0.1em] font-bold text-on-surface-variant mb-2 group-hover:text-surface-variant">
                Address
              </h3>
              <p className="text-lg font-headline font-bold text-primary group-hover:text-white">
                {CONTACT_INFO.address.line1}, {CONTACT_INFO.address.line2},{" "}
                {CONTACT_INFO.address.city} {CONTACT_INFO.address.postalCode}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="px-4 sm:px-6 md:px-12 py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Form */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-headline font-bold uppercase tracking-tight text-primary mb-4">
                Submit Inquiry
              </h2>
              <div className="h-1 w-24 bg-secondary" />
            </div>

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle className="text-secondary text-6xl mb-6" />
                <h3 className="text-2xl font-bold text-primary mb-4">
                  Thank You!
                </h3>
                <p className="text-on-surface-variant">
                  Your inquiry has been submitted. Our team will respond within{" "}
                  {CONTACT_INFO.responseTime}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-surface-container-high border-b-2 border-transparent focus:border-secondary focus:ring-0 transition-all px-4 py-3 font-body uppercase text-sm"
                      placeholder="JOHN DOE"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Company Entity
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-surface-container-high border-b-2 border-transparent focus:border-secondary focus:ring-0 transition-all px-4 py-3 font-body uppercase text-sm"
                      placeholder="INDUSTRIES INC."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-surface-container-high border-b-2 border-transparent focus:border-secondary focus:ring-0 transition-all px-4 py-3 font-body uppercase text-sm"
                      placeholder="CONTACT@COMPANY.COM"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Inquiry Type
                    </label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="w-full bg-surface-container-high border-b-2 border-transparent focus:border-secondary focus:ring-0 transition-all px-4 py-3 font-body uppercase text-sm appearance-none"
                    >
                      <option value="">Select Type</option>
                      <option>TECHNICAL SPECIFICATIONS</option>
                      <option>PROCUREMENT / QUOTE</option>
                      <option>MAINTENANCE REQUEST</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                    Detailed Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-surface-container-high border-b-2 border-transparent focus:border-secondary focus:ring-0 transition-all px-4 py-3 font-body uppercase text-sm"
                    placeholder="DESCRIBE THE TECHNICAL REQUIREMENTS OR SERVICE NEEDS..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary text-on-primary w-full md:w-auto px-12 py-4 font-bold uppercase tracking-[0.2em] hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      Send
                      <Send className="h-5 w-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Map & Info */}
          <div className="space-y-8">
            {/* <div className="relative w-full aspect-square md:aspect-video bg-surface-container-highest flex items-center justify-center group overflow-hidden">
              <div className="absolute inset-0 bg-primary/10" />
              <div className="relative z-10 bg-white p-6 shadow-2xl border-l-4 border-secondary">
                <MapPin className="text-primary text-3xl block mb-2" />
                <h4 className="font-headline font-bold uppercase text-primary">
                  Technical Hub A1
                </h4>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest">
                  {CONTACT_INFO.address.line1}, {CONTACT_INFO.address.line2},{" "}
                  {CONTACT_INFO.address.city} {CONTACT_INFO.address.postalCode}
                </p>
              </div>
            </div> */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-surface-container-highest p-6">
                <h5 className="text-[10px] uppercase font-bold tracking-[0.2em] text-outline mb-3">
                  Operating Hours
                </h5>
                <ul className="space-y-1 text-xs font-bold uppercase">
                  <li className="flex justify-between">
                    <span>MON - FRI</span>
                    <span>{CONTACT_INFO.businessHours.weekdays}</span>
                  </li>
                  <li className="flex justify-between">
                    <span>SAT - SUN</span>
                    <span className="text-secondary">
                      {CONTACT_INFO.businessHours.weekends}
                    </span>
                  </li>
                </ul>
              </div>
              {/* <div className="bg-surface-container-highest p-6">
                <h5 className="text-[10px] uppercase font-bold tracking-[0.2em] text-outline mb-3">
                  Response Time
                </h5>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-headline font-black text-primary">
                    {CONTACT_INFO.responseTime}
                  </span>
                </div>
                <p className="text-[9px] uppercase tracking-wider mt-1 text-on-surface-variant">
                  Average for technical inquiries
                </p>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 border-t border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center md:justify-between items-center gap-8 sm:gap-12 opacity-40">
          <span className="text-base sm:text-xl font-headline font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-center">
            ISO 9001:2015
          </span>
          <span className="text-base sm:text-xl font-headline font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-center">
            CE CERTIFIED
          </span>
          <span className="text-base sm:text-xl font-headline font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-center">
            NIST TRACEABLE
          </span>
        </div>
      </section>
    </div>
  );
}
