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
      className="border-b border-[var(--line-hairline)] bg-[var(--bg-canvas)] py-16 lg:flex lg:min-h-[85svh] lg:items-center lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <h2
              id="install-sequence-heading"
              className="font-display text-3xl leading-tight font-extrabold text-[var(--ink-primary)] sm:text-4xl"
            >
              How installation works
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--ink-secondary)]">
              Five practical steps from checking your property to viewing live
              feeds on your phone and getting support afterwards.
            </p>

            {/* Desktop active step viewfinder readout */}
            <div className="mt-8 hidden border border-[var(--line-hairline)] bg-[var(--bg-surface)] p-6 lg:block">
              <div className="flex items-center justify-between border-b border-[var(--line-hairline)] pb-3">
                <span className="font-timestamp text-xs font-medium text-[var(--brand-navy)]">
                  STEP {currentStep.code} / 0{INSTALL_STEPS.length}
                </span>
                <span className="font-timestamp text-xs text-[var(--ink-muted)]">
                  SEQ ACTIVE
                </span>
              </div>
              <h3 className="font-display mt-5 text-2xl font-bold text-[var(--ink-primary)]">
                {currentStep.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
                {currentStep.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                {currentStep.detail}
              </p>
              <div
                aria-hidden="true"
                className="mt-6 h-1 w-full overflow-hidden bg-[var(--bg-sunken)]"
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
                    "border-l-2 bg-[var(--bg-surface)] px-5 py-4 transition-colors sm:px-6 sm:py-5",
                    isActive
                      ? "border-[var(--brand-accent-rule)]"
                      : "border-[var(--line-hairline)]",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="w-full cursor-pointer text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-timestamp text-sm font-medium text-[var(--brand-navy)]">
                        {step.code}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                          {step.description}
                        </p>
                        <p className="mt-1 text-sm text-[var(--ink-muted)] lg:hidden">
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
