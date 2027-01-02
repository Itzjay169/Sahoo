"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { INSTALL_STEPS } from "@/content/site";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Pinned five-step installation walkthrough using GSAP ScrollTrigger inside gsap.matchMedia();
// desktop visitors step through each phase while scrolling, and mobile or reduced-motion users
// see the full vertical list immediately without scroll-jacking or hidden content.
export function InstallSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const container = sectionRef.current;
      if (!container) return undefined;

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          ScrollTrigger.create({
            trigger: container,
            start: "top top",
            end: "+=900",
            pin: true,
            scrub: 0.35,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                INSTALL_STEPS.length - 1,
                Math.floor(self.progress * INSTALL_STEPS.length),
              );
              setActiveIndex(nextIdx);
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
              }
            },
          });
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const currentStep = INSTALL_STEPS[activeIndex] ?? INSTALL_STEPS[0];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="install-sequence-heading"
      className="relative overflow-hidden border-b border-[var(--bg-band-line)] bg-[var(--bg-band-navy)] py-16 lg:flex lg:min-h-[85svh] lg:items-center lg:py-20"
    >
      <div aria-hidden="true" className="lens-reticle-light pointer-events-none absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <h2
              id="install-sequence-heading"
              className="font-display text-3xl leading-tight font-extrabold text-[var(--bg-band-ink)] sm:text-4xl"
            >
              How installation works
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--bg-band-muted)]">
              Five practical steps from checking your property to viewing live
              feeds on your phone and getting support afterwards.
            </p>

            {/* Desktop active step viewfinder readout */}
            <div className="mt-8 hidden border border-[var(--bg-band-line)] bg-[var(--bg-band-card)] p-6 shadow-xl lg:block">
              <div className="flex items-center justify-between border-b border-[var(--bg-band-line)] pb-3">
                <span className="font-timestamp text-xs font-medium text-[var(--brand-amber)]">
                  STEP {currentStep.code} / 0{INSTALL_STEPS.length}
                </span>
                <span className="font-timestamp text-xs text-[var(--bg-band-muted)]">
                  SEQ ACTIVE
                </span>
              </div>
              <h3 className="font-display mt-5 text-2xl font-bold text-[var(--bg-band-ink)]">
                {currentStep.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--bg-band-muted)]">
                {currentStep.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--bg-band-muted)]/85">
                {currentStep.detail}
              </p>
              <div
                aria-hidden="true"
                className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/15"
              >
                <div
                  ref={progressRef}
                  className="h-full origin-left bg-[var(--brand-accent-rule)] transition-transform duration-150"
                  style={{ transform: "scaleX(0.2)" }}
                />
              </div>
            </div>
          </div>

          {/* All 5 steps stay rendered in DOM for accessibility, mobile flow, and reduced motion */}
          <ol className="space-y-4 lg:col-span-7">
            {INSTALL_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <li
                  key={step.code}
                  className={cn(
                    "border-l-4 px-5 py-4 transition-all duration-200 sm:px-6 sm:py-5",
                    isActive
                      ? "border-[var(--brand-accent-rule)] bg-[var(--bg-band-card)] shadow-lg"
                      : "border-[var(--bg-band-line)] bg-white/5 hover:bg-white/10",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="w-full cursor-pointer text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          "font-timestamp text-sm font-medium",
                          isActive ? "text-[var(--brand-amber)]" : "text-[#79b8ff]",
                        )}
                      >
                        {step.code}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-lg font-bold text-[var(--bg-band-ink)] sm:text-xl">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--bg-band-muted)] sm:text-base">
                          {step.description}
                        </p>
                        <p className="mt-1 text-sm text-[var(--bg-band-muted)]/85 lg:hidden">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
