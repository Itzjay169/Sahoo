import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { ContactGrid } from "@/components/sections/ContactGrid";
import { LazyMap } from "@/components/sections/LazyMap";
import { BUSINESS } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${BUSINESS.name} at ${BUSINESS.fullAddress}. Call ${BUSINESS.phoneDisplay}, WhatsApp, email, or send an enquiry online.`,
  alternates: { canonical: "/contact" },
};

// Contact page wraps the form in Suspense so ?service=slug URL preselection works cleanly
// with Next.js 16 static/dynamic boundaries, and renders the detailed footer below.
export default function ContactPage() {
  return (
    <>
      <section
        aria-labelledby="contact-heading"
        className="border-b border-[var(--line-hairline)] bg-[var(--bg-canvas)] py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1
              id="contact-heading"
              className="font-display text-[clamp(2.1rem,4.5vw,3.6rem)] leading-[1.06] font-black text-[var(--ink-primary)]"
            >
              Contact Sahoo Technology
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Request a site visit, ask about a camera setup, or report an issue
              with an existing recorder. Call {BUSINESS.phoneDisplay} anytime or
              use the form below.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="border border-[var(--line-hairline)] bg-[var(--bg-surface)] p-8 text-sm text-[var(--ink-muted)]">
                    Loading enquiry form…
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
            <div className="lg:col-span-5">
              <ContactGrid />
            </div>
          </div>

          <div className="mt-12">
            <h2 className="font-display mb-4 text-2xl font-extrabold text-[var(--ink-primary)]">
              Location map
            </h2>
            <LazyMap heightClassName="h-[380px]" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
