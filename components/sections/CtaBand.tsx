import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { WhatsAppLogo } from "@/components/ui/BrandIcons";
import Magnet from "@/components/ui/Magnet";
import { BUSINESS } from "@/content/site";

interface CtaBandProps {
  heading?: string;
  description?: string;
}

// High-contrast royal-blue closing call-to-action band shared by Home and Services;
// showcases the Sahoo brand navy, vivid orange accent rule, and real WhatsApp logo.
export function CtaBand({
  heading = "Plan your CCTV layout with Sahoo Technology",
  description = "Call or send an enquiry to discuss camera placement, recorder setup, or servicing in Bhubaneswar.",
}: CtaBandProps) {
  return (
    <section
      aria-labelledby="cta-band-heading"
      className="cta-band-surface relative overflow-hidden py-16 pb-24 lg:py-20 lg:pb-24"
    >
      <div aria-hidden="true" className="lens-reticle-light pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-l-4 border-[var(--brand-accent-rule)] bg-white/8 p-7 backdrop-blur-xs sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2
              id="cta-band-heading"
              className="font-display text-2xl leading-tight font-extrabold text-[var(--bg-band-ink)] sm:text-3xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-base text-[var(--bg-band-muted)]">
              {description}
            </p>
            <p className="mt-2 text-sm font-medium text-[var(--brand-amber)]">
              {BUSINESS.phoneDisplay} · {BUSINESS.town}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnet padding={30} magnetStrength={4} maxOffset={8}>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-on-accent)] shadow-md transition-opacity hover:opacity-95"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call now
              </a>
            </Magnet>

            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[var(--brand-whatsapp-border)] bg-[var(--brand-whatsapp)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-whatsapp-text)] shadow-md transition-opacity hover:opacity-95"
            >
              <WhatsAppLogo className="h-4 w-4 shrink-0" />
              WhatsApp
            </a>

            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-white/55 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Send enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
