import { cn } from "@/lib/utils";

interface RecIndicatorProps {
  label?: string;
  className?: string;
}

// Minimal camera status dot — the single non-error location where red is permitted;
// uses monospace styling only for short camera telemetry labels.
export function RecIndicator({ label = "REC", className }: RecIndicatorProps) {
  return (
    <span
      className={cn(
        "font-timestamp inline-flex items-center gap-1.5 text-[11px] font-medium leading-none text-[var(--ink-primary)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="rec-dot inline-block h-2 w-2 rounded-full bg-[var(--status-rec)]"
      />
      <span>{label}</span>
    </span>
  );
}
