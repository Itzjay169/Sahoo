"use client";

import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";
import { getPhotoById, SERVICES } from "@/content/site";
import { cn } from "@/lib/utils";

// Sideways scroll-snap catalogue for all 7 CCTV services on /services with quick jump chips,
// previous/next controls, and touch swipe support so mobile users never scroll endlessly vertically.
export function ServiceCatalogue() {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    setCanPrev(rail.scrollLeft > 8);
    setCanNext(rail.scrollLeft < maxScroll - 8);

    const children = Array.from(rail.children) as HTMLElement[];
    if (children.length === 0) return;
    const railLeft = rail.scrollLeft + 24;
    let closest = 0;
    let minDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - railLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : Math.round(rail.clientWidth * 0.85);
    rail.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollToIndex = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const target = rail.children[index] as HTMLElement | undefined;
    if (target) {
      rail.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label="Service catalogue"
      className="border-b border-[var(--line-hairline)] bg-[var(--bg-surface)] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-[var(--line-hairline)] pb-5 md:flex-row md:items-center md:justify-between">
          {/* Quick-jump chip strip (also horizontally scrollable on narrow phones) */}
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
              0{activeIndex + 1} / 0{SERVICES.length} · SWIPE
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Previous service"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--brand-navy)] hover:bg-[var(--bg-sunken)] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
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
          className="scroll-rail mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {SERVICES.map((service) => {
            const photo = getPhotoById(service.photoId);
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="flex w-[88vw] max-w-[920px] shrink-0 snap-start flex-col gap-6 border border-[var(--line-hairline)] bg-[var(--bg-canvas)] p-5 sm:p-7 md:w-[78vw] lg:w-[820px] lg:flex-row lg:items-center lg:gap-9 lg:p-8"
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
        </div>
      </div>
    </section>
  );
}
