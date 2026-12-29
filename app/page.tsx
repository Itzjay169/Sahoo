import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { FocusPullGallery } from "@/components/sections/FocusPullGallery";
import { HeroSection } from "@/components/sections/HeroSection";
import { InstallSequence } from "@/components/sections/InstallSequence";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { BUSINESS } from "@/content/site";

export const metadata: Metadata = {
  title: `${BUSINESS.name} — CCTV Installation in ${BUSINESS.town}`,
  description: BUSINESS.summary,
  alternates: { canonical: "/" },
};

// Home page omits the detailed footer intentionally (footer appears only on /about and /contact).
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <InstallSequence />
      <FocusPullGallery />
      <CtaBand />
    </>
  );
}
