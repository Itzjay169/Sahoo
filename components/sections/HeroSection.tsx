"use client";

import { ArrowRight, Phone } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { CameraFallback } from "@/components/three/CameraFallback";
import Magnet from "@/components/ui/Magnet";
import { RecIndicator } from "@/components/ui/RecIndicator";
import SplitText from "@/components/ui/SplitText";
import { BUSINESS } from "@/content/site";

// Lazy-loads the Three.js bullet camera strictly on the client so SSR remains lean
// and LCP text renders immediately before WebGL initializes.
const BulletCameraCanvas = dynamic(
  () =>
    import("@/components/three/BulletCameraCanvas").then(
      (mod) => mod.BulletCameraCanvas,
    ),
  {
    ssr: false,
    loading: () => <CameraFallback note="LIVE VIEW" />,
  },
);

// Asymmetric left-aligned hero featuring the React Bits SplitText headline, Magnet CTAs,
// and interactive 3D bullet camera framed inside optical viewfinder guides.
export function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-[var(--line-hairline)] bg-[var(--bg-canvas)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[var(--brand-navy)] via-[var(--brand-blue)] to-[var(--brand-accent-rule)]"
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="min-w-0 lg:col-span-7">
          <div>
            <SplitText
              text="Sharp CCTV installation for Kesora, Bhubaneswar."
              tag="h1"
              textAlign="left"
              splitType="words"
              trigger="load"
              effect="rise"
              duration={0.85}
              delay={60}
              from={{ opacity: 0, y: 26 }}
              to={{ opacity: 1, y: 0 }}
              className="font-display text-left text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.03] font-black text-[var(--ink-primary)]"
            />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Sahoo Technology plans, mounts, and maintains indoor dome cameras,
            outdoor bullet cameras, DVR/NVR recorders, and phone live viewing for
            homes, shops, and offices across Bhubaneswar.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Magnet padding={40} magnetStrength={3.5} maxOffset={10}>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-sm bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-[var(--brand-on-accent)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 sm:text-base"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call now</span>
              </a>
            </Magnet>

            <Magnet padding={40} magnetStrength={4} maxOffset={10}>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-sm border border-[var(--brand-navy)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--brand-navy)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--bg-sunken)] sm:text-base"
              >
                <span>Request a site visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Magnet>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--line-hairline)] pt-5 text-sm text-[var(--ink-secondary)]">
            <RecIndicator label="REC · LIVE" />
            <span className="font-medium text-[var(--ink-primary)]">{BUSINESS.phoneDisplay}</span>
            <span>{BUSINESS.hoursLabel}</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3] w-full shadow-[0_18px_48px_-28px_rgba(10,26,43,0.35)] sm:aspect-[5/4] lg:aspect-[4/4.2]">
            <BulletCameraCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
