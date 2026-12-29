"use client";

import { Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeVisionSwitch } from "@/components/layout/ThemeVisionSwitch";
import { BrandLogo } from "@/components/ui/BrandLogo";
import Magnet from "@/components/ui/Magnet";
import { BUSINESS, NAV_ITEMS } from "@/content/site";
import { cn } from "@/lib/utils";

// Persistent sticky header shared across all four pages; uses exact logo lockup, concise
// top-level links, the Day/Night Vision switch, a Magnet-wrapped Call CTA, and Astryx mobile drawer.
export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line-hairline)] bg-[var(--header-bg)] backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-[var(--brand-navy)] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--brand-on-primary)]"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-3 focus-visible:outline-2"
          aria-label={`${BUSINESS.name} — Home`}
        >
          <BrandLogo size="header" />
          <span className="hidden flex-col sm:flex">
            <span className="font-display text-base leading-tight font-bold text-[var(--ink-primary)]">
              {BUSINESS.name}
            </span>
            <span className="text-xs leading-tight text-[var(--ink-muted)]">
              {BUSINESS.town}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-[var(--ink-primary)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]",
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 bottom-0 left-3.5 h-[2px] bg-[var(--brand-accent-rule)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeVisionSwitch />

          <div className="hidden sm:block">
            <Magnet padding={36} magnetStrength={4} maxOffset={8}>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-10 items-center gap-2 rounded-sm bg-[var(--brand-accent)] px-4 py-2 text-sm font-semibold whitespace-nowrap text-[var(--brand-on-accent)] transition-opacity hover:opacity-90"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call now</span>
              </a>
            </Magnet>
          </div>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
