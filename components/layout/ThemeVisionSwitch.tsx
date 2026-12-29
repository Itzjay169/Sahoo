"use client";

import { Switch } from "@astryxdesign/core/Switch";
import { Eye, Sun } from "lucide-react";
import { useVisionMode } from "@/components/ui/ThemeBridge";
import { cn } from "@/lib/utils";

interface ThemeVisionSwitchProps {
  className?: string;
}

// Header Day / Night Vision toggle powered by Astryx Switch and the shared VisionMode context;
// turning Night on darkens the site, applies infrared tint to photos, and lights 3D IR LEDs.
export function ThemeVisionSwitch({ className }: ThemeVisionSwitchProps) {
  const { isNight, mounted, toggleVisionMode } = useVisionMode();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-surface)] px-2.5 py-1",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center text-[var(--ink-secondary)] transition-colors",
          !isNight && mounted && "text-[var(--brand-accent)]",
        )}
      >
        <Sun className="h-3.5 w-3.5" />
      </span>
      <Switch
        label={isNight ? "Night vision mode" : "Day vision mode"}
        isLabelHidden
        size="sm"
        value={isNight}
        onChange={toggleVisionMode}
        data-testid="vision-theme-switch"
      />
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)]",
          isNight && mounted && "text-[var(--ir-accent)]",
        )}
      >
        <Eye className="h-3.5 w-3.5" />
        <span className="hidden whitespace-nowrap lg:inline">
          {isNight ? "Night" : "Day"}
        </span>
      </span>
    </div>
  );
}
