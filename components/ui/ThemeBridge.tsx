"use client";

import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type VisionMode = "day" | "night";

interface SmokeTransitionContextValue {
  triggerTransition: (nextMode: VisionMode) => void;
  isTransitioning: boolean;
}

const SmokeTransitionContext = createContext<SmokeTransitionContextValue>({
  triggerTransition: () => {},
  isTransitioning: false,
});

const emptySubscribe = () => () => {};

// Detects client hydration cleanly via useSyncExternalStore without triggering ESLint
// setState-in-effect warnings so theme-dependent controls avoid hydration mismatch.
export function useHasMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

// Exposes the single shared Day / Night Vision state backed by next-themes so
// Tailwind v4 tokens, Astryx <Theme>, and the Three.js camera switch in lockstep.
export function useVisionMode() {
  const { resolvedTheme } = useTheme();
  const { triggerTransition, isTransitioning } = useContext(SmokeTransitionContext);
  const mounted = useHasMounted();
  const isNight = mounted ? resolvedTheme === "dark" : false;
  const mode: VisionMode = isNight ? "night" : "day";

  const setVisionMode = (next: VisionMode) => {
    triggerTransition(next);
  };

  const toggleVisionMode = () => {
    triggerTransition(isNight ? "day" : "night");
  };

  return { mode, isNight, mounted, isTransitioning, setVisionMode, toggleVisionMode };
}

// Runs the clean 3-stage Day / Night Vision transition:
// optical erase sweep -> wispy drifting smoke plumes -> new theme rising smoothly into view.
// Avoids full-screen opaque backdrop blur so mid-range phones stay smooth and plumes read clearly.
function AstryxThemeSync({ children }: { children: ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useHasMounted();
  const [phase, setPhase] = useState<"idle" | "active">("idle");
  const [targetMode, setTargetMode] = useState<VisionMode>("night");
  const [runId, setRunId] = useState(0);
  const swapTimerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);

  const astryxMode = mounted
    ? resolvedTheme === "dark"
      ? "dark"
      : "light"
    : "system";

  useEffect(() => {
    if (!mounted) return;
    const htmlTheme = resolvedTheme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", htmlTheme);
    document.documentElement.classList.toggle("dark", htmlTheme === "dark");
  }, [mounted, resolvedTheme]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);
      document.documentElement.classList.remove("vision-erasing", "vision-emerging");
    };
  }, []);

  const triggerTransition = useCallback(
    (next: VisionMode) => {
      const htmlTheme = next === "night" ? "dark" : "light";
      const commit = () => {
        document.documentElement.setAttribute("data-theme", htmlTheme);
        document.documentElement.classList.toggle("dark", htmlTheme === "dark");
        setTheme(htmlTheme);
      };

      if (typeof window === "undefined") {
        setTheme(htmlTheme);
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        commit();
        return;
      }

      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);

      const root = document.documentElement;
      setTargetMode(next);
      setRunId((prev) => prev + 1);
      setPhase("active");

      root.classList.remove("vision-emerging");
      root.classList.add("vision-erasing");

      swapTimerRef.current = window.setTimeout(() => {
        commit();
        root.classList.remove("vision-erasing");
        root.classList.add("vision-emerging");
      }, 360);

      endTimerRef.current = window.setTimeout(() => {
        setPhase("idle");
        root.classList.remove("vision-emerging");
      }, 1020);
    },
    [setTheme],
  );

  return (
    <SmokeTransitionContext.Provider
      value={{ triggerTransition, isTransitioning: phase === "active" }}
    >
      <Theme theme={neutralTheme} mode={astryxMode}>
        {children}

        {phase === "active" && (
          <div
            key={runId}
            aria-hidden="true"
            data-target={targetMode}
            className="vision-smoke-stage pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
          >
            <div className="vision-erase-beam" />
            <div className="vision-puff vision-puff-1" />
            <div className="vision-puff vision-puff-2" />
            <div className="vision-puff vision-puff-3" />
            <div className="vision-puff vision-puff-4" />
            <div className="vision-puff vision-puff-5" />
          </div>
        )}
      </Theme>
    </SmokeTransitionContext.Provider>
  );
}

// Root client provider unifying system theme detection, localStorage persistence,
// Tailwind dark class switching, and Astryx component theming across the app.
export function ThemeBridge({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
      storageKey="sahoo-vision-mode"
    >
      <AstryxThemeSync>{children}</AstryxThemeSync>
    </NextThemesProvider>
  );
}
