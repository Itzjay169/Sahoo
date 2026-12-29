"use client";

import { Phone } from "lucide-react";
import { WhatsAppLogo } from "@/components/ui/BrandIcons";
import { BUSINESS } from "@/content/site";

// On phones, docks a sleek two-button Call / WhatsApp bar with the authentic WhatsApp logo
// and pre-filled enquiry draft; on tablets and desktops, floats circular corner actions.
export function FloatingActions() {
  return (
    <>
      <div
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2.5 border-t border-[var(--line-hairline)] bg-[var(--header-bg)] px-3 py-2.5 backdrop-blur-md md:hidden"
      >
        <a
          href={BUSINESS.phoneHref}
          aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[var(--brand-accent)] px-3 py-2 text-sm font-semibold text-[var(--brand-on-accent)] shadow-sm transition-opacity hover:opacity-90"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call now</span>
        </a>
        <a
          href={BUSINESS.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Message ${BUSINESS.name} on WhatsApp`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[var(--brand-whatsapp-border)] bg-[var(--brand-whatsapp)] px-3 py-2 text-sm font-semibold text-[var(--brand-whatsapp-text)] shadow-sm transition-opacity hover:opacity-90"
        >
          <WhatsAppLogo className="h-4 w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>

      <div
        aria-label="Quick contact actions"
        className="fixed right-4 bottom-5 z-30 hidden flex-col gap-2.5 md:flex lg:right-6 lg:bottom-6"
      >
        <a
          href={BUSINESS.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Message ${BUSINESS.name} on WhatsApp`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--brand-whatsapp-border)] bg-[var(--brand-whatsapp)] text-[var(--brand-whatsapp-text)] shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-2"
        >
          <WhatsAppLogo className="h-6 w-6" />
        </a>
        <a
          href={BUSINESS.phoneHref}
          aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--brand-accent-strong)] bg-[var(--brand-accent)] text-[var(--brand-on-accent)] shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-2"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
