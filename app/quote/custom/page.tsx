"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Upload, CheckCircle, Send } from "lucide-react";
import { getProductBySlug } from "@/lib/products";
import { CONTACT_INFO, WHATSAPP_CONFIG } from "@/lib/constants";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Suspense } from "react";
import type { SubmitEvent } from "react";

function CustomQuoteContent() {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product");
  const product = productSlug ? getProductBySlug(productSlug) : null;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: product?.name || "",
    quantity: "1",
    requirements: "",
    pipeSize: "",
    bodyMaterial: "",
    outputSignal: "",
    mountingType: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const customFields = {
        "Pipe Size": formData.pipeSize,
        "Body Material": formData.bodyMaterial,
        "Output Signal": formData.outputSignal,
        "Mounting Type": formData.mountingType,
      };

      const response = await fetch("/api/send-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, quoteType: "custom", customFields }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send quote");
      }

      setIsSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send quote. Please try again.");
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

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <CheckCircle className="text-secondary text-6xl mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-primary mb-4">
            Custom Quote Request Submitted
          </h2>
          <p className="text-on-surface-variant mb-8">
            Thank you for reaching out. We&apos;re reviewing your requirements now and will be in touch soon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-primary text-white px-6 py-3 font-bold uppercase tracking-widest text-sm hover:bg-primary-container transition-all"
            >
            Go to main
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_CONFIG.number}?text=${encodeURIComponent(
                WHATSAPP_CONFIG.message()
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-whatsapp text-white px-6 py-3 font-bold uppercase tracking-widest text-sm hover:bg-whatsapp/90 transition-all"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto pt-8 sm:pt-12 px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
      <Breadcrumbs
        items={[
          { label: "Quote", href: "/quote" },
          { label: "Custom Quote" },
        ]}
      />

      {/* Stepper */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-outline-variant/30 mb-8 sm:mb-12">
        <div
          className={`p-4 sm:p-6 ${
            step >= 1 ? "bg-surface-container-lowest" : "bg-surface-container-low opacity-60"
          } ${step === 1 ? "border-b-4 border-secondary" : ""}`}
        >
          <span className="technical-label text-[10px] tracking-[0.1em] text-secondary font-black">
            STEP 01
          </span>
          <h3 className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider mt-1">
            Product Configuration
          </h3>
        </div>
        <div
          className={`p-4 sm:p-6 border-t sm:border-t-0 sm:border-l border-outline-variant/30 ${
            step >= 2 ? "bg-surface-container-lowest" : "bg-surface-container-low opacity-60"
          } ${step === 2 ? "border-b-4 border-secondary" : ""}`}
        >
          <span className="technical-label text-[10px] tracking-[0.1em] text-outline font-black">
            STEP 02
          </span>
          <h3 className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider mt-1">
            Technical Specs
          </h3>
        </div>
        <div
          className={`p-4 sm:p-6 border-t sm:border-t-0 sm:border-l border-outline-variant/30 ${
            step >= 3 ? "bg-surface-container-lowest" : "bg-surface-container-low opacity-60"
          } ${step === 3 ? "border-b-4 border-secondary" : ""}`}
        >
          <span className="technical-label text-[10px] tracking-[0.1em] text-outline font-black">
            STEP 03
          </span>
          <h3 className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider mt-1">
            Contact & Submit
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2 uppercase tracking-tight">
            Custom Quote Request
          </h1>
          <p className="text-on-surface-variant mb-8">
            Tell us about your specific requirements.
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Product Configuration */}
            {step === 1 && (
              <div className="bg-surface-container-low p-4 sm:p-8">
                <h3 className="font-headline text-lg sm:text-xl font-bold mb-8 flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary" />
                  01. Product Configuration
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-w-0">
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Product Type
                    </label>
                    <input
                      type="text"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      placeholder="Flow Meter, pH Meter, etc."
                      className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Quantity
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      min="1"
                      className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    />
                  </div>
                </div>
                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full sm:w-auto bg-primary text-white px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary-container transition-all"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Technical Specs */}
            {step === 2 && (
              <div className="bg-surface-container-low p-4 sm:p-8">
                <h3 className="font-headline text-lg sm:text-xl font-bold mb-8 flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary" />
                  02. Technical Specifications
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-w-0">
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Pipe Size (NB)
                    </label>
                    <select
                      name="pipeSize"
                      value={formData.pipeSize}
                      onChange={handleChange}
                      className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    >
                      <option value="">Select Pipe Size</option>
                      <option>15</option>
                      <option>25</option>
                      <option>40</option>
                      <option>50</option>
                      <option>65</option>
                      <option>80</option>
                      <option>100</option>
                      <option>125</option>
                      <option>150</option>
                      <option>200</option>
                      <option>250</option>
                      <option>300</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Body Material
                    </label>
                    <select
                      name="bodyMaterial"
                      value={formData.bodyMaterial}
                      onChange={handleChange}
                      className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    >
                      <option value="">Select Material</option>
                      <option>PP (Polypropylene)</option>
                      <option>SS304</option>
                      <option>SS316</option>
                      <option>SS316L</option>
                      <option>PTFE</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Output Signal
                    </label>
                    <select
                      name="outputSignal"
                      value={formData.outputSignal}
                      onChange={handleChange}
                      className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    >
                      <option value="">Select Output</option>
                      <option>Square Wave</option>
                      <option>4-20mA</option>
                      <option>0-10V</option>
                      <option>RS485</option>
                      <option>HART</option>
                      <option>Modbus</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Mounting Type
                    </label>
                    <select
                      name="mountingType"
                      value={formData.mountingType}
                      onChange={handleChange}
                      className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    >
                      <option value="">Select Mounting</option>
                      <option>Field Mount</option>
                      <option>Panel Mount</option>
                      <option>Wall Mount</option>
                    </select>
                  </div>
                </div>
                <div className="mt-6 space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                    Additional Requirements
                  </label>
                  <textarea
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    rows={4}
                    className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    placeholder="Describe your custom requirements, environmental conditions, certifications needed..."
                  />
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full sm:w-auto text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center sm:justify-start gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" /> Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="w-full sm:w-auto bg-primary text-white px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary-container transition-all"
                  >
                    Next Step
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Contact & Submit */}
            {step === 3 && (
              <div className="bg-surface-container-low p-4 sm:p-8">
                <h3 className="font-headline text-lg sm:text-xl font-bold mb-8 flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary" />
                  03. Contact Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-w-0">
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
                      className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                    />
                  </div>
                </div>

                <div className="mt-8 p-4 sm:p-6 border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center gap-4">
                  <Upload className="text-4xl text-outline" />
                  <div className="text-center">
                    <p className="font-bold text-primary uppercase">
                      Upload Technical Schematics
                    </p>
                    <p className="text-[10px] text-outline mt-1 uppercase">
                      PDF, DWG, STEP Files Supported (Max 25MB)
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full sm:w-auto text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center sm:justify-start gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" /> Previous
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-secondary text-white px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-secondary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : <>Submit Request <Send className="h-4 w-4" /></>}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="p-6 sm:p-8 bg-tertiary text-white">
            <h4 className="font-headline text-xl font-bold mb-6">
              
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <CheckCircle className="text-secondary h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Non-standard pipe sizes</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-secondary h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Special materials (Hastelloy, etc.)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-secondary h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Hazardous area rated</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-secondary h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>OEM integrations</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-surface-container border border-outline-variant/30">
            <h5 className="font-headline text-xs font-bold uppercase tracking-[0.2em] mb-4 text-on-surface-variant">
              Engineering Support
            </h5>
            <p className="text-lg font-bold font-headline text-primary">
              {CONTACT_INFO.phone}
            </p>
            <p className="text-sm text-on-surface-variant mt-1">
              Available Mon-Fri, 8AM-6PM
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CustomQuotePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <CustomQuoteContent />
    </Suspense>
  );
}
