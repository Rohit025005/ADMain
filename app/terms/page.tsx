import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Accurate Devices",
  description: "Terms of service for Accurate Devices.",
};

export default function TermsPage() {
  return (
    <div className="flex-1 relative isolate">
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 md:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-8">
          Terms of Service
        </h1>
        <div className="prose text-on-surface-variant leading-relaxed space-y-4">
          <p>
            By accessing and using the Accurate Devices website, you agree to
            these terms of service.
          </p>
          <h2 className="text-2xl font-bold text-primary mt-8">
            Services Provided
          </h2>
          <p>
            Accurate Devices provides industrial flow measurement solutions
            including flow meters, conductivity meters, and pH instruments.
          </p>
          <h2 className="text-2xl font-bold text-primary mt-8">
            User Responsibilities
          </h2>
          <p>
            Users are responsible for providing accurate information when
            contacting us or requesting quotes. Misuse of contact forms for
            spam or fraudulent purposes is prohibited.
          </p>
          <h2 className="text-2xl font-bold text-primary mt-8">
            Limitation of Liability
          </h2>
          <p>
            Accurate Devices is not liable for any damages arising from the use
            of our website or the information provided.
          </p>
          <h2 className="text-2xl font-bold text-primary mt-8">
            Changes to Terms
          </h2>
          <p>
            We reserve the right to update these terms at any time. Changes
            will be effective immediately upon posting to this page.
          </p>
          <h2 className="text-2xl font-bold text-primary mt-8">
            Contact Us
          </h2>
          <p>
            For questions about these terms, please contact us at{" "}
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