"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";
import { GALLERY_PHOTOS } from "@/content/site";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Gallery section rendering a sideways scroll-snap carousel on mobile only (with arrows and
// slide counter), while preserving the asymmetric multi-column focus-pull grid on tablet/desktop.
export function FocusPullGallery() {
  const galleryRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    if (maxScroll <= 4) {
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    setCanPrev(rail.scrollLeft > 8);
    setCanNext(rail.scrollLeft < maxScroll - 8);

    const children = Array.from(rail.children) as HTMLElement[];
    const railLeft = rail.scrollLeft + 20;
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
    const first = rail.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 16 : Math.round(rail.clientWidth * 0.85);
    rail.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  useGSAP(
    () => {
      const container = galleryRef.current;
      if (!container) return undefined;

      const mm = gsap.matchMedia();
      // Apply scroll focus-pull blur only on md+ grid so mobile horizontal swipe stays razor sharp.
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-focus-pull]");
        items.forEach((item) => {
          gsap.fromTo(
            item,
            { filter: "blur(4px)" },
            {
              filter: "blur(0px)",
              duration: 0.55,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 95%",
                once: true,
              },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: galleryRef },
  );

  return (
    <section
      ref={galleryRef}
      aria-labelledby="gallery-heading"
      className="border-b border-[var(--line-hairline)] bg-[var(--bg-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--line-hairline)] pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="gallery-heading"
              className="font-display text-3xl leading-tight font-extrabold text-[var(--ink-primary)] sm:text-4xl"
            >
              Camera feeds, cabinets, and racks
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              A closer look at real multi-channel monitor views, coaxial DVR
              cabinets, and PoE network racks. Click or focus any frame to lock
              the viewfinder.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 md:hidden">
            <span className="font-timestamp text-xs text-[var(--ink-muted)]">
              0{activeIndex + 1} / 0{GALLERY_PHOTOS.length} · SWIPE
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Scroll gallery left"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Scroll gallery right"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal snap carousel on mobile; asymmetric editorial grid on tablet & desktop */}
        <div
          ref={railRef}
          onScroll={updateScrollState}
          role="region"
          aria-label="Camera feeds, cabinets, and racks gallery"
          tabIndex={0}
          className="scroll-rail mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:mt-10 md:grid md:grid-cols-12 md:gap-6 md:overflow-visible md:pb-0"
        >
          {GALLERY_PHOTOS.map((photo, index) => {
            const layoutClasses = [
              "md:col-span-7",
              "md:col-span-5",
              "md:col-span-4",
              "md:col-span-4",
              "md:col-span-4",
              "md:col-span-5",
              "md:col-span-7",
            ][index] ?? "md:col-span-6";

            const aspectClasses = [
              "aspect-[4/3]",
              "aspect-[4/3] md:aspect-[16/10]",
              "aspect-[4/3] md:aspect-[3/4]",
              "aspect-[4/3] md:aspect-[3/4]",
              "aspect-[4/3] md:aspect-[3/4]",
              "aspect-[4/3] md:aspect-[4/5]",
              "aspect-[4/3] md:aspect-[16/10]",
            ][index] ?? "aspect-[4/3]";

            return (
              <div
                key={photo.id}
                data-focus-pull
                className={cn(
                  "w-[84vw] max-w-[360px] shrink-0 snap-start md:w-auto md:max-w-none",
                  layoutClasses,
                )}
              >
                <ViewfinderFrame
                  photo={photo}
                  aspectClassName={aspectClasses}
                  showCaption
                  sizes="(max-width: 768px) 84vw, (max-width: 1200px) 50vw, 40vw"
                />
              </div>
            );
          })}
        </div>

        <div className="mt-2 flex items-center justify-center gap-1.5 md:hidden" aria-hidden="true">
          {GALLERY_PHOTOS.map((photo, index) => (
            <span
              key={photo.id}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === activeIndex
                  ? "w-6 bg-[var(--brand-accent-rule)]"
                  : "w-1.5 bg-[var(--line-strong)]",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
