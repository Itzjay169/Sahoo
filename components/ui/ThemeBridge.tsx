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

// Orchestrates the cinematic erase -> smoke veil -> rising theme reveal animation when toggling
// Day / Night Vision, keeping GPU work light on mobile and skipping under prefers-reduced-motion.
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

      // Phase 1 (0-340ms): erase curtain wipes out the outgoing view as smoke rolls in.
      root.classList.remove("vision-emerging");
      root.classList.add("vision-erasing");

      // Phase 2 (~340ms): flip theme seamlessly beneath thick smoke clouds.
      swapTimerRef.current = window.setTimeout(() => {
        commit();
        root.classList.remove("vision-erasing");
        root.classList.add("vision-emerging");
      }, 340);

      // Phase 3 (~1050ms): clear smoke overlay and reveal controls cleanly.
      endTimerRef.current = window.setTimeout(() => {
        setPhase("idle");
        root.classList.remove("vision-emerging");
      }, 1050);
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
            {/* Erase sweep curtain */}
            <div className="vision-erase-curtain absolute inset-0" />
            {/* Layered drifting smoke plumes */}
            <div className="vision-smoke-cloud vision-smoke-a" />
            <div className="vision-smoke-cloud vision-smoke-b" />
            <div className="vision-smoke-cloud vision-smoke-c" />
            <div className="vision-smoke-cloud vision-smoke-d" />
            {/* Soft mist grain wash */}
            <div className="vision-smoke-mist absolute inset-0" />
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
