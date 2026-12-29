"use client";

import { ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GoogleMapsPinLogo } from "@/components/ui/BrandIcons";
import { BUSINESS } from "@/content/site";
import { cn } from "@/lib/utils";

interface LazyMapProps {
  heightClassName?: string;
}

// Defers loading the Google Maps iframe until the container enters the viewport or the user
// clicks Load Map so mobile LCP and data usage stay lean on mid-range Android devices.
export function LazyMap({ heightClassName = "h-[360px]" }: LazyMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full overflow-hidden border border-[var(--line-hairline)] bg-[var(--bg-sunken)]",
        heightClassName,
      )}
    >
      {shouldLoad ? (
        <iframe
          title={`${BUSINESS.name} location on Google Maps`}
          src={BUSINESS.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
          <GoogleMapsPinLogo className="h-8 w-8 text-[var(--brand-navy)]" />
          <div>
            <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
              {BUSINESS.name}
            </p>
            <p className="mt-1 max-w-sm text-sm text-[var(--ink-secondary)]">
              {BUSINESS.fullAddress}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setShouldLoad(true)}
              className="cursor-pointer rounded-sm bg-[var(--brand-navy)] px-4 py-2 text-sm font-semibold text-[var(--brand-on-primary)]"
            >
              Load map
            </button>
            <a
              href={BUSINESS.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)]"
            >
              <GoogleMapsPinLogo className="h-3.5 w-3.5 shrink-0" />
              Get directions
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
