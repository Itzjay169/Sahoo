"use client";

import { Switch } from "@astryxdesign/core/Switch";
import { Eye, Sun } from "lucide-react";
import { useRef, useState } from "react";
import { useVisionMode } from "@/components/ui/ThemeBridge";
import { cn } from "@/lib/utils";

interface ThemeVisionSwitchProps {
  className?: string;
}

// Header Day / Night Vision toggle powered by Astryx Switch and the shared VisionMode context;
// triggers an animated circular lens-iris reveal from the switch center across the entire page.
export function ThemeVisionSwitch({ className }: ThemeVisionSwitchProps) {
  const { isNight, mounted, toggleVisionMode } = useVisionMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const [pulseKey, setPulseKey] = useState(0);

  const handleToggle = () => {
    const rect = containerRef.current?.getBoundingClientRect();
    const origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : undefined;
    setPulseKey((prev) => prev + 1);
    toggleVisionMode(origin);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative inline-flex items-center gap-2 overflow-hidden rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 transition-colors duration-300",
        isNight && mounted && "border-[var(--ir-accent)]/45",
        className,
      )}
    >
      {pulseKey > 0 && (
        <span
          key={pulseKey}
          aria-hidden="true"
          className="vision-pulse-ring pointer-events-none absolute inset-0 rounded-sm"
        />
      )}
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center text-[var(--ink-secondary)] transition-transform duration-300 ease-out",
          !isNight && mounted
            ? "scale-110 rotate-0 text-[var(--brand-accent)]"
            : "scale-90 -rotate-45 opacity-60",
        )}
      >
        <Sun className="h-3.5 w-3.5" />
      </span>
      <Switch
        label={isNight ? "Night vision mode" : "Day vision mode"}
        isLabelHidden
        size="sm"
        value={isNight}
        onChange={handleToggle}
        data-testid="vision-theme-switch"
      />
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] transition-transform duration-300 ease-out",
          isNight && mounted
            ? "scale-105 text-[var(--ir-accent)] opacity-100"
            : "scale-95 opacity-70",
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
