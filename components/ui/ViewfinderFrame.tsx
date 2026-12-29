"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { SitePhoto } from "@/content/site";
import { cn } from "@/lib/utils";

interface ViewfinderFrameProps {
  photo: SitePhoto;
  aspectClassName?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  showCaption?: boolean;
  footerSlot?: ReactNode;
}

// Reusable surveillance viewfinder wrapper providing the signature "focus lock" interaction:
// corner brackets snap inward, the photo scales to 1.03, and a monospace timestamp appears
// identically on mouse hover, keyboard focus, and tap toggle.
export function ViewfinderFrame({
  photo,
  aspectClassName = "aspect-[4/3]",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  className,
  showCaption = false,
  footerSlot,
}: ViewfinderFrameProps) {
  const [locked, setLocked] = useState(false);

  return (
    <figure className={cn("group m-0", className)}>
      <button
        type="button"
        data-locked={locked ? "true" : "false"}
        aria-pressed={locked}
        aria-label={`${photo.cameraLabel}: toggle focus lock on photo — ${photo.caption}`}
        onClick={() => setLocked((prev) => !prev)}
        className="vf-frame relative block w-full cursor-pointer overflow-hidden border border-[var(--line-hairline)] bg-[var(--bg-sunken)] p-0 text-left"
      >
        <span className={cn("relative block w-full overflow-hidden", aspectClassName)}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="ir-photo object-cover object-center"
          />
          <span aria-hidden="true" className="ir-wash absolute inset-0" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 opacity-60"
          />
          <span aria-hidden="true" className="vf-bracket vf-tl" />
          <span aria-hidden="true" className="vf-bracket vf-tr" />
          <span aria-hidden="true" className="vf-bracket vf-bl" />
          <span aria-hidden="true" className="vf-bracket vf-br" />
          <span className="vf-timestamp font-timestamp absolute top-3.5 left-4 inline-flex items-center gap-1.5 rounded-[2px] bg-[var(--overlay-scrim)] px-2 py-0.5 text-[11px] font-medium text-white">
            <span
              aria-hidden="true"
              className="rec-dot inline-block h-1.5 w-1.5 rounded-full bg-[var(--status-rec-photo)]"
            />
            {photo.timestamp}
          </span>
          <span className="vf-timestamp font-timestamp absolute right-4 bottom-3.5 rounded-[2px] bg-[var(--overlay-scrim)] px-2 py-0.5 text-[11px] text-white">
            {locked ? "LOCKED" : "AF"}
          </span>
        </span>
      </button>
      {showCaption && (
        <figcaption className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {photo.caption}
        </figcaption>
      )}
      {footerSlot}
    </figure>
  );
}
