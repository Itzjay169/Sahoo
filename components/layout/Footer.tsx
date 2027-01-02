import { Clock, ExternalLink, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { GoogleMapsPinLogo } from "@/components/ui/BrandIcons";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BUSINESS, NAV_ITEMS, SERVICES } from "@/content/site";

// Detailed deep-navy business footer rendered exclusively on /about and /contact;
// displays only verified Sahoo Technology details plus developer attribution.
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-testid="detailed-footer"
      className="border-t-4 border-[var(--brand-accent-rule)] bg-[var(--bg-footer)] text-[var(--bg-footer-ink)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo size="footer" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--bg-footer-muted)]">
              {BUSINESS.summary}
            </p>
            <p className="mt-3 text-sm text-[var(--bg-footer-ink)]">
              Owner: <span className="font-semibold text-[var(--brand-amber)]">{BUSINESS.ownerName}</span>
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold text-[var(--bg-footer-ink)]">
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--bg-footer-muted)] transition-colors hover:text-[var(--brand-amber)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold text-[var(--bg-footer-ink)]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="text-[var(--bg-footer-muted)] transition-colors hover:text-[var(--brand-amber)]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold text-[var(--bg-footer-ink)]">
              Visit &amp; contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--bg-footer-muted)]">
              <li className="flex items-start gap-2.5">
                <GoogleMapsPinLogo className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-amber)]" />
                <span>{BUSINESS.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[var(--brand-amber)]" aria-hidden="true" />
                <a
                  href={BUSINESS.phoneHref}
                  className="font-semibold text-[var(--bg-footer-ink)] hover:text-[var(--brand-amber)] hover:underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-amber)]" aria-hidden="true" />
                <a
                  href={BUSINESS.emailHref}
                  className="break-all hover:text-[var(--brand-amber)] hover:underline"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[var(--brand-amber)]" aria-hidden="true" />
                <span>
                  {BUSINESS.hoursLabel} ({BUSINESS.hoursDays})
                </span>
              </li>
            </ul>
            <a
              href={BUSINESS.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-amber)] hover:underline"
            >
              <GoogleMapsPinLogo className="h-4 w-4 shrink-0" />
              Get directions
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <p className="text-[var(--bg-footer-muted)]">
              © {currentYear} {BUSINESS.name}
            </p>
            <p className="text-[var(--bg-footer-muted)]">
              Designed &amp; Developed by{" "}
              <span className="font-semibold text-[var(--bg-footer-ink)]">
                Lumenxo Software Private Limited
              </span>
            </p>
          </div>
          <p className="font-timestamp text-[var(--bg-footer-muted)]">{BUSINESS.plusCode}</p>
        </div>
      </div>
    </footer>
  );
}
