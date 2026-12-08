"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle, Send } from "lucide-react";
import { getProductBySlug, getProductsData } from "@/lib/products";
import { CONTACT_INFO, WHATSAPP_CONFIG } from "@/lib/constants";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Suspense } from "react";

function StandardQuoteContent() {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product");
  const product = productSlug ? getProductBySlug(productSlug) : null;
  const productsData = getProductsData();

  const [formData, setFormData] = useState({
    product: product?.name || "",
    quantity: "1",
    name: "",
    company: "",
    email: "",
    phone: "",
    requirements: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/send-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, quoteType: "standard" }),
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
            Quote Request Submitted
          </h2>
          <p className="text-on-surface-variant mb-8">
            Thank you for reaching out. We&apos;re reviewing your requirements now and will be in touch soon..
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
          { label: "Quote", href: "/quote/standard" },
          { label: "Standard Quote" },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2 uppercase tracking-tight">
            Standard Quote Request
          </h1>
          <p className="text-on-surface-variant mb-8">
          </p>

          {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-8">
            {/* Product Selection */}
            <div className="bg-surface-container-low p-4 sm:p-6">
              <h3 className="text-lg font-bold text-primary mb-4 uppercase">
                Product Selection
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-w-0">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                    Product
                  </label>
                  <select
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    required
                    className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                  >
                    <option value="">Select Product</option>
                    {productsData.categories.map((cat) => (
                      <optgroup key={cat.id} label={cat.name}>
                        {cat.products.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                    Quantity (Units)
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
            </div>

            {/* Contact Details */}
            <div className="bg-surface-container-low p-4 sm:p-6">
              <h3 className="text-lg font-bold text-primary mb-4 uppercase">
                Contact Details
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
                    Company Name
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
            </div>

            {/* Requirements */}
            <div className="bg-surface-container-low p-4 sm:p-6">
              <h3 className="text-lg font-bold text-primary mb-4 uppercase">
                Additional Requirements
              </h3>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-on-surface-variant">
                  Requirements
                </label>
                <textarea
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-surface border-none border-b border-outline-variant focus:border-secondary focus:ring-0 py-3 px-4"
                  placeholder="Any specific requirements, delivery timeline, or questions..."
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pt-4">
              <Link
                href="/products"
                className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-primary text-on-primary px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary-container transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : <>Submit Request <Send className="h-4 w-4" /></>}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="p-6 sm:p-8 bg-tertiary text-white">
            <h4 className="font-headline text-xl font-bold mb-6">
              Global Precision Standards
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <CheckCircle className="text-secondary h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>ISO 9001:2015 CERTIFIED CALIBRATION</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-secondary h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>RESPONSE TIME WITHIN 24H GUARANTEED</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-secondary h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>NDAS AVAILABLE UPON REQUEST</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-surface-container border border-outline-variant/30">
            <h5 className="font-headline text-xs font-bold uppercase tracking-[0.2em] mb-4 text-on-surface-variant">
              Contact Support
            </h5>
            <div className="space-y-2">
              <p className="text-base sm:text-lg font-bold font-headline text-primary break-all">
                {CONTACT_INFO.email}
              </p>
              <p className="text-lg font-bold font-headline text-primary">
                {CONTACT_INFO.phone}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StandardQuotePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <StandardQuoteContent />
    </Suspense>
  );
}
