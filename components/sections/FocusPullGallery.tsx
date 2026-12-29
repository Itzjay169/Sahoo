"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";
import { GALLERY_PHOTOS } from "@/content/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Asymmetric photo gallery delivering the "focus pull" ScrollTrigger effect:
// frames sharpen from slight optical blur to crisp focus as they scroll into view.
// Captions strictly describe what is visibly shown; no photo is labelled a completed project.
export function FocusPullGallery() {
  const galleryRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const container = galleryRef.current;
      if (!container) return undefined;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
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
              "aspect-[16/10]",
              "aspect-[3/4]",
              "aspect-[3/4]",
              "aspect-[3/4]",
              "aspect-[4/5]",
              "aspect-[16/10]",
            ][index] ?? "aspect-[4/3]";

            return (
              <div key={photo.id} data-focus-pull className={layoutClasses}>
                <ViewfinderFrame
                  photo={photo}
                  aspectClassName={aspectClasses}
                  showCaption
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
