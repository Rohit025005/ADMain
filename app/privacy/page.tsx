import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Accurate Devices",
  description: "Privacy policy for Accurate Devices.",
};

export default function PrivacyPage() {
  return (
    <div className="flex-1 relative isolate">
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-8">
          Privacy Policy
        </h1>
        <div className="prose text-on-surface-variant leading-relaxed space-y-4">
          <p>
            Accurate Devices respects your privacy. This policy outlines how we
            collect, use, and protect your personal information.
          </p>
          <h2 className="text-2xl font-bold text-primary mt-8">
            Information We Collect
          </h2>
          <p>
            We collect information you voluntarily provide when you contact us
            through our website, including your name, email address, company
            name, and message content.
          </p>
          <h2 className="text-2xl font-bold text-primary mt-8">
            How We Use Your Information
          </h2>
          <p>
            Your information is used solely to respond to your inquiries and
            provide the services you have requested. We do not sell or share
            your personal data with third parties.
          </p>
          <h2 className="text-2xl font-bold text-primary mt-8">
            Data Retention
          </h2>
          <p>
            Contact form submissions are retained for the duration necessary to
            respond to your inquiry and for legitimate business purposes.
          </p>
          <h2 className="text-2xl font-bold text-primary mt-8">
            Contact Us
          </h2>
          <p>
            For privacy-related questions, please contact us at{" "}
            <a href="mailto:info@accuratedevices.co.in">
              info@accuratedevices.co.in
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}