"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { useVisionMode } from "@/components/ui/ThemeBridge";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";
import { getPhotoById, SERVICES } from "@/content/site";
import { cn } from "@/lib/utils";

// Horizontal snap-scrolling services preview on Home so cards glide sideways on both
// mobile touchscreens and desktop viewports with crisp arrow controls and progress tracking.
export function ServicesPreview() {
  const { isNight } = useVisionMode();
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const spotlightColor = isNight ? "#5ee28e" : "#1070d0";
  const cardSurface = isNight ? "#101b26" : "#fafcff";

  const updateScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    setCanPrev(rail.scrollLeft > 8);
    setCanNext(rail.scrollLeft < maxScroll - 8);

    const children = Array.from(rail.children) as HTMLElement[];
    if (children.length === 0) return;
    if (maxScroll > 0 && rail.scrollLeft >= maxScroll - 12) {
      setActiveIndex(children.length - 1);
      return;
    }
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
    const step = firstCard ? firstCard.offsetWidth + 20 : Math.round(rail.clientWidth * 0.8);
    rail.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollToIndex = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const target = rail.children[index] as HTMLElement | undefined;
    if (target) {
      rail.scrollTo({ left: target.offsetLeft - 16, behavior: "smooth" });
    }
  };

  return (
    <section
      aria-labelledby="services-preview-heading"
      className="border-b border-[var(--line-hairline)] bg-[var(--bg-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--line-hairline)] pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="services-preview-heading"
              className="font-display text-3xl leading-tight font-extrabold text-[var(--ink-primary)] sm:text-4xl"
            >
              Cameras, recorders, and ongoing upkeep
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Swipe sideways to browse all eight surveillance and biometric
              services built around your entry points, lighting, and daily use.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--brand-navy)] hover:underline"
            >
              View full service details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Scroll services left"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--brand-navy)] hover:bg-[var(--bg-sunken)] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Scroll services right"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors hover:border-[var(--brand-navy)] hover:bg-[var(--bg-sunken)] disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal snap-scroll rail — next card peeks cleanly on mobile and desktop */}
        <div
          ref={railRef}
          onScroll={updateScrollState}
          role="region"
          aria-label="Scrollable CCTV services preview"
          tabIndex={0}
          className="scroll-rail mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {SERVICES.map((service) => {
            const photo = getPhotoById(service.photoId);
            return (
              <SpotlightCard
                key={service.slug}
                theme={isNight ? "dark" : "light"}
                spotlightColor={spotlightColor}
                intensity={isNight ? 0.16 : 0.14}
                borderGlow={0.45}
                className="card-3d w-[84vw] max-w-[440px] shrink-0 snap-start rounded-sm border border-[var(--line-hairline)] border-t-2 border-t-[var(--brand-blue)] p-5 hover:border-[var(--brand-blue)] sm:w-[390px] sm:p-6 lg:w-[410px]"
                style={
                  {
                    "--spotlight-card-surface": cardSurface,
                    "--spotlight-card-shadow": "none",
                  } as React.CSSProperties
                }
              >
                <div className="flex h-full flex-col">
                  <ViewfinderFrame
                    photo={photo}
                    aspectClassName="aspect-[16/10]"
                    sizes="(max-width: 640px) 84vw, 410px"
                  />
                  <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
                    <div>
                      <span className="font-timestamp text-xs font-medium text-[var(--brand-navy)]">
                        {service.channelCode}
                      </span>
                      <h3 className="font-display mt-1.5 text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {service.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-[var(--line-hairline)] pt-4">
                      <span className="line-clamp-1 text-xs text-[var(--ink-muted)]">
                        {service.suits}
                      </span>
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--brand-accent)] hover:underline"
                      >
                        Enquire
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Service slide indicators">
            {SERVICES.map((service, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={service.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Jump to ${service.title}`}
                  onClick={() => scrollToIndex(index)}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all duration-300",
                    active
                      ? "w-7 bg-[var(--brand-accent-rule)]"
                      : "w-2 bg-[var(--line-strong)] hover:bg-[var(--brand-navy)]",
                  )}
                />
              );
            })}
          </div>
          <span className="font-timestamp text-xs text-[var(--ink-muted)]">
            0{activeIndex + 1} / 0{SERVICES.length} · SWIPE
          </span>
        </div>
      </div>
    </section>
  );
}
