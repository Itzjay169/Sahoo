"use client";

import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";
import { getPhotoById, SERVICES } from "@/content/site";
import { cn } from "@/lib/utils";

// Sideways scroll-snap catalogue for all CCTV and biometric services on /services with
// quick-jump chips, previous/next controls, and a trailing desktop spacer so the final card
// snaps cleanly to the leading focal edge when selected.
export function ServiceCatalogue() {
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const getSlides = useCallback((): HTMLElement[] => {
    const rail = railRef.current;
    if (!rail) return [];
    return Array.from(rail.querySelectorAll<HTMLElement>("[data-service-slide]"));
  }, []);

  const updateScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const slides = getSlides();
    if (slides.length === 0) return;

    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    setCanPrev(rail.scrollLeft > 8);
    setCanNext(rail.scrollLeft < maxScroll - 8);

    if (maxScroll > 0 && rail.scrollLeft >= maxScroll - 12) {
      setActiveIndex(slides.length - 1);
      return;
    }

    const railLeft = rail.scrollLeft + 24;
    let closest = 0;
    let minDist = Infinity;
    slides.forEach((slide, idx) => {
      const dist = Math.abs(slide.offsetLeft - railLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  }, [getSlides]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollToIndex = (index: number) => {
    const rail = railRef.current;
    const slides = getSlides();
    const target = slides[index];
    if (!rail || !target) return;
    setActiveIndex(index);
    rail.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    tabRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const scrollByCard = (direction: -1 | 1) => {
    const next = Math.max(0, Math.min(SERVICES.length - 1, activeIndex + direction));
    scrollToIndex(next);
  };

  return (
    <section
      aria-label="Service catalogue"
      className="border-b border-[var(--line-hairline)] bg-[var(--bg-surface)] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-[var(--line-hairline)] pb-5 md:flex-row md:items-center md:justify-between">
          {/* Quick-jump chip strip (horizontally scrollable on narrow phones) */}
          <div
            role="tablist"
            aria-label="Jump to service"
            className="scroll-rail flex gap-2 overflow-x-auto pb-1"
          >
            {SERVICES.map((service, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={service.slug}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => scrollToIndex(index)}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-sm border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm",
                    active
                      ? "border-[var(--brand-navy)] bg-[var(--brand-navy)] text-[var(--brand-on-primary)]"
                      : "border-[var(--line-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--brand-navy)] hover:text-[var(--ink-primary)]",
                  )}
                >
                  {service.shortTitle}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 md:justify-end">
            <span className="font-timestamp text-xs text-[var(--ink-muted)]">
              {String(activeIndex + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")} · SWIPE
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev && activeIndex === 0}
                aria-label="Previous service"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--brand-navy)] hover:bg-[var(--bg-sunken)] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext && activeIndex === SERVICES.length - 1}
                aria-label="Next service"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--brand-navy)] hover:bg-[var(--bg-sunken)] disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={railRef}
          onScroll={updateScrollState}
          role="region"
          aria-label="Scrollable CCTV service catalogue"
          tabIndex={0}
          className="scroll-rail relative mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {SERVICES.map((service) => {
            const photo = getPhotoById(service.photoId);
            return (
              <article
                key={service.slug}
                id={service.slug}
                data-service-slide
                className="card-3d flex w-[88vw] max-w-[920px] shrink-0 snap-start flex-col gap-6 rounded-sm border border-[var(--line-hairline)] border-t-2 border-t-[var(--brand-blue)] bg-[var(--bg-canvas)] p-5 sm:p-7 md:w-[78vw] lg:w-[820px] lg:flex-row lg:items-center lg:gap-9 lg:p-8"
              >
                <div className="w-full shrink-0 lg:w-[44%]">
                  <ViewfinderFrame
                    photo={photo}
                    aspectClassName="aspect-[4/3]"
                    sizes="(max-width: 1024px) 84vw, 380px"
                    showCaption
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <span className="font-timestamp text-xs font-medium text-[var(--brand-navy)]">
                      {service.channelCode}
                    </span>
                    <h2 className="font-display mt-2 text-2xl leading-tight font-extrabold text-[var(--ink-primary)] sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                      {service.summary}
                    </p>

                    <p className="mt-4 text-sm text-[var(--ink-primary)]">
                      <span className="font-semibold">Suits:</span>{" "}
                      <span className="text-[var(--ink-secondary)]">
                        {service.suits}
                      </span>
                    </p>

                    <ul className="mt-4 space-y-2">
                      {service.included.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--brand-navy)] px-5 py-2.5 text-sm font-semibold text-[var(--brand-on-primary)] transition-opacity hover:opacity-90"
                    >
                      Request this service
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
          {/* Trailing spacer lets the final slide snap cleanly to the left focal position on lg+ */}
          <div aria-hidden="true" className="hidden shrink-0 lg:block lg:w-[372px]" />
        </div>
      </div>
    </section>
  );
}
