import type { Metadata } from "next";
import { CoveragePlanner } from "@/components/sections/CoveragePlanner";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { ServiceCatalogue } from "@/components/sections/ServiceCatalogue";
import { BUSINESS } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Indoor dome cameras, outdoor bullet cameras, IP and HD systems, DVR/NVR setup, phone live viewing, repairs, upgrades, and biometric installation from ${BUSINESS.name}.`,
  alternates: { canonical: "/services" },
};

// Services page intentionally omits the detailed footer and closes with the CTA band.
export default function ServicesPage() {
  return (
    <>
      <section
        aria-labelledby="services-heading"
        className="border-b border-[var(--line-hairline)] bg-[var(--bg-canvas)] py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1
            id="services-heading"
            className="font-display max-w-3xl text-[clamp(2.1rem,4.5vw,3.6rem)] leading-[1.06] font-black text-[var(--ink-primary)]"
          >
            CCTV services and setup
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Eight focused services covering indoor and outdoor CCTV camera
            installations, DVR/NVR setup, phone live viewing, fault repair,
            system upgrades, and biometric attendance installation.
          </p>
        </div>
      </section>

      <ServiceCatalogue />
      <CoveragePlanner />
      <FaqSection />
      <CtaBand
        heading="Need help choosing cameras or checking a fault?"
        description={`Reach ${BUSINESS.name} directly on ${BUSINESS.phoneDisplay}, message on WhatsApp, or send your site details.`}
      />
    </>
  );
}
