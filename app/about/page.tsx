import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { AboutSections } from "@/components/sections/AboutSections";
import { BUSINESS } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${BUSINESS.name} in ${BUSINESS.town}, owner ${BUSINESS.ownerName}, how we work, and directions to our location.`,
  alternates: { canonical: "/about" },
};

// About Us page includes the detailed business footer as required by the sitemap spec.
export default function AboutPage() {
  return (
    <>
      <AboutSections />
      <Footer />
    </>
  );
}
