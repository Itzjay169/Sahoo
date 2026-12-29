import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { WhatsAppLogo } from "@/components/ui/BrandIcons";
import Magnet from "@/components/ui/Magnet";
import { BUSINESS } from "@/content/site";

interface CtaBandProps {
  heading?: string;
  description?: string;
}

// Closing call-to-action band shared by Home and Services (the two routes without the footer);
// surfaces Call, WhatsApp, and enquiry links with strong AA contrast in both themes.
export function CtaBand({
  heading = "Plan your CCTV layout with Sahoo Technology",
  description = "Call or send an enquiry to discuss camera placement, recorder setup, or servicing in Bhubaneswar.",
}: CtaBandProps) {
  return (
    <section
      aria-labelledby="cta-band-heading"
      className="relative overflow-hidden bg-[var(--bg-sunken)] py-16 pb-24 lg:py-20 lg:pb-24"
    >
      <div aria-hidden="true" className="lens-reticle pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-l-4 border-[var(--brand-accent-rule)] bg-[var(--bg-surface)] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2
              id="cta-band-heading"
              className="font-display text-2xl leading-tight font-extrabold text-[var(--ink-primary)] sm:text-3xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              {description}
            </p>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              {BUSINESS.phoneDisplay} · {BUSINESS.town}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnet padding={30} magnetStrength={4} maxOffset={8}>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-on-accent)] transition-opacity hover:opacity-90"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call now
              </a>
            </Magnet>

            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[var(--brand-whatsapp-border)] bg-[var(--brand-whatsapp)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-whatsapp-text)] transition-opacity hover:opacity-90"
            >
              <WhatsAppLogo className="h-4 w-4 shrink-0" />
              WhatsApp
            </a>

            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[var(--brand-navy)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-navy)] transition-colors hover:bg-[var(--bg-sunken)]"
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
