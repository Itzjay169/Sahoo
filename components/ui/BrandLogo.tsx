import Image from "next/image";
import { BRAND_ASSETS, BUSINESS } from "@/content/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "header" | "footer";
  className?: string;
}

// Renders the exact un-recoloured, un-stretched Sahoo Technology logo cropped from the
// supplied brand artwork on a subtle white optical plate so contrast holds in Night Vision.
export function BrandLogo({ size = "header", className }: BrandLogoProps) {
  const width = size === "header" ? 68 : 96;
  const height = size === "header" ? 56 : 78;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-sm bg-[var(--logo-plate-bg)] px-1.5 py-0.5 ring-1 ring-[var(--line-hairline)]",
        className,
      )}
    >
      <Image
        src={BRAND_ASSETS.logoLockup}
        alt={`${BUSINESS.name} logo`}
        width={width}
        height={height}
        priority={size === "header"}
        className="h-auto w-auto object-contain"
        style={{ maxHeight: size === "header" ? 42 : 64 }}
      />
    </span>
  );
}
