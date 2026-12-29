"use client";

import { Button } from "@astryxdesign/core/Button";
import { Drawer, DrawerHeader } from "@astryxdesign/core/Drawer";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeVisionSwitch } from "@/components/layout/ThemeVisionSwitch";
import { GoogleMapsPinLogo } from "@/components/ui/BrandIcons";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BUSINESS, NAV_ITEMS } from "@/content/site";
import { cn } from "@/lib/utils";

// Mobile navigation drawer built on Astryx's native <dialog>-backed Drawer for proper
// focus trapping, Escape dismissal, and top-layer layering on phones and narrow tablets.
export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <Button
        label="Open navigation menu"
        variant="secondary"
        size="md"
        isIconOnly
        icon={<Menu className="h-5 w-5" />}
        onClick={() => setIsOpen(true)}
        data-testid="mobile-menu-trigger"
      />
      <Drawer
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        label={`${BUSINESS.name} navigation`}
        side="end"
        width={340}
      >
        <div className="flex h-full flex-col gap-6">
          <DrawerHeader
            title={BUSINESS.name}
            onOpenChange={setIsOpen}
          />
          <div className="flex items-center justify-between gap-3 border-b border-[var(--line-hairline)] pb-4">
            <BrandLogo size="header" />
            <Button
              label="Close menu"
              variant="ghost"
              size="sm"
              isIconOnly
              icon={<X className="h-4 w-4" />}
              onClick={() => setIsOpen(false)}
            />
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center justify-between border-l-2 px-3 py-3 text-base font-medium transition-colors",
                    active
                      ? "border-[var(--brand-accent-rule)] bg-[var(--bg-sunken)] text-[var(--ink-primary)]"
                      : "border-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-sunken)] hover:text-[var(--ink-primary)]",
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent-rule)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-between border-t border-[var(--line-hairline)] pt-4">
            <span className="text-sm font-medium text-[var(--ink-secondary)]">
              Vision mode
            </span>
            <ThemeVisionSwitch />
          </div>

          <div className="mt-auto flex flex-col gap-3 border-t border-[var(--line-hairline)] pt-4">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[var(--brand-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--brand-on-accent)] transition-opacity hover:opacity-90"
            >
              <Phone className="h-4 w-4" />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[var(--line-hairline)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-sunken)]"
            >
              <GoogleMapsPinLogo className="h-4 w-4 shrink-0" />
              Get directions
            </a>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
