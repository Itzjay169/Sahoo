"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { useVisionMode } from "@/components/ui/ThemeBridge";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";
import { getPhotoById, SERVICES } from "@/content/site";

// Preview selection with varied visual weights so the section avoids identical card grids.
const FEATURED_SLUGS = [
  "ip-hd-systems",
  "outdoor-bullet",
  "indoor-dome",
  "dvr-nvr-setup",
] as const;

// Editorial services preview on the Home page pairing real supplied photos inside
// Focus-Lock viewfinders with React Bits SpotlightCard hover sheen synced to VisionMode.
export function ServicesPreview() {
  const { isNight } = useVisionMode();
  const featured = FEATURED_SLUGS.map((slug) =>
    SERVICES.find((service) => service.slug === slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const spotlightColor = isNight ? "#5ee28e" : "#1070d0";
  const cardSurface = isNight ? "#101b26" : "#ffffff";

  return (
    <section
      aria-labelledby="services-preview-heading"
      className="border-b border-[var(--line-hairline)] bg-[var(--bg-surface)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--line-hairline)] pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="services-preview-heading"
              className="font-display text-3xl leading-tight font-extrabold text-[var(--ink-primary)] sm:text-4xl"
            >
              Cameras, recorders, and ongoing upkeep
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Practical surveillance setups planned around your entry points,
              indoor lighting, and daily viewing habits.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--brand-navy)] hover:underline"
          >
            Explore all 7 services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {featured.map((service, index) => {
            const photo = getPhotoById(service.photoId);
            const spanClass =
              index === 0
                ? "md:col-span-7"
                : index === 1
                  ? "md:col-span-5"
                  : index === 2
                    ? "md:col-span-5"
                    : "md:col-span-7";
            const aspectClass =
              index === 0 || index === 3 ? "aspect-[16/10]" : "aspect-[4/3]";

            return (
              <SpotlightCard
                key={service.slug}
                theme={isNight ? "dark" : "light"}
                spotlightColor={spotlightColor}
                intensity={isNight ? 0.16 : 0.14}
                borderGlow={0.45}
                className={`${spanClass} rounded-sm border border-[var(--line-hairline)] p-5 sm:p-6`}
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
                    aspectClassName={aspectClass}
                    sizes={
                      index === 0 || index === 3
                        ? "(max-width: 768px) 100vw, 58vw"
                        : "(max-width: 768px) 100vw, 42vw"
                    }
                  />
                  <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                        {service.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--line-hairline)] pt-4">
                      <span className="text-xs text-[var(--ink-muted)]">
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
      </div>
    </section>
  );
}
