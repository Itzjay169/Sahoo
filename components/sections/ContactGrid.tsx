import { ExternalLink, Mail, Phone } from "lucide-react";
import { GoogleMapsPinLogo, WhatsAppLogo } from "@/components/ui/BrandIcons";
import { BUSINESS } from "@/content/site";

// Direct contact cards for Call, WhatsApp, Email, and Directions shown beside the enquiry form.
export function ContactGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
      <a
        href={BUSINESS.phoneHref}
        className="flex items-start gap-4 border border-[var(--line-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--brand-accent-rule)]"
      >
        <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />
        <div>
          <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Call
          </h2>
          <p className="mt-1 text-base font-semibold text-[var(--ink-primary)]">
            {BUSINESS.phoneDisplay}
          </p>
          <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
            {BUSINESS.hoursLabel} ({BUSINESS.hoursDays})
          </p>
        </div>
      </a>

      <a
        href={BUSINESS.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-4 border border-[var(--line-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--brand-whatsapp)]"
      >
        <WhatsAppLogo className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-whatsapp)]" />
        <div>
          <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
            WhatsApp
          </h2>
          <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
            Chat with {BUSINESS.name}
          </p>
          <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
            {BUSINESS.phoneDisplay}
          </p>
        </div>
      </a>

      <a
        href={BUSINESS.emailHref}
        className="flex items-start gap-4 border border-[var(--line-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--brand-navy)]"
      >
        <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-navy)]" aria-hidden="true" />
        <div className="min-w-0">
          <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Email
          </h2>
          <p className="mt-1 break-all text-sm font-medium text-[var(--ink-primary)]">
            {BUSINESS.email}
          </p>
        </div>
      </a>

      <a
        href={BUSINESS.mapsShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-4 border border-[var(--line-hairline)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--brand-navy)]"
      >
        <GoogleMapsPinLogo className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-navy)]" />
        <div className="min-w-0">
          <h2 className="font-display inline-flex items-center gap-1.5 text-base font-bold text-[var(--ink-primary)]">
            <span>Directions</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {BUSINESS.fullAddress}
          </p>
          <p className="font-timestamp mt-1 text-xs text-[var(--ink-muted)]">
            {BUSINESS.plusCode}
          </p>
        </div>
      </a>
    </div>
  );
}
