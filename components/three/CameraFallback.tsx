import Image from "next/image";
import { PHOTOS } from "@/content/site";

// Static viewfinder-framed image shown whenever WebGL is unavailable, context is lost,
// or prefers-reduced-motion is enabled so hero content always remains sharp and visible.
export function CameraFallback({ note }: { note?: string }) {
  const photo = PHOTOS.poeRack;

  return (
    <div className="relative h-full w-full overflow-hidden border border-[var(--line-hairline)] bg-[var(--bg-sunken)]">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 48vw"
        className="ir-photo object-cover object-center"
      />
      <span aria-hidden="true" className="ir-wash absolute inset-0" />
      <span aria-hidden="true" className="vf-bracket vf-tl" />
      <span aria-hidden="true" className="vf-bracket vf-tr" />
      <span aria-hidden="true" className="vf-bracket vf-bl" />
      <span aria-hidden="true" className="vf-bracket vf-br" />
      <div className="font-timestamp absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 bg-[var(--overlay-scrim)] px-3 py-1.5 text-[11px] text-white">
        <span>{photo.timestamp}</span>
        <span>{note ?? "STATIC VIEW"}</span>
      </div>
    </div>
  );
}
