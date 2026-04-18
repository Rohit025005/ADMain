"use client";

import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto">
        <h1 className="text-[120px] font-black text-primary/10 leading-none mb-4">
          404
        </h1>
        <h2 className="text-3xl font-bold text-primary mb-4">
          Page Not Found
        </h2>
        <p className="text-on-surface-variant mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Please check the URL or navigate back to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => window.history.back()}
            className="border-2 border-primary text-primary px-6 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary hover:text-white transition-all inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" /> Go Back
          </button>
          <Link
            href="/"
            className="bg-primary text-white px-6 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary-container transition-all inline-flex items-center justify-center gap-2"
          >
            <Home className="h-4 w-4" /> Home Page
          </Link>
        </div>
      </div>
    </div>
  );
}
