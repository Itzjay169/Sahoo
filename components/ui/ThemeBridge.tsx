"use client";

import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";

export type VisionMode = "day" | "night";

export interface TransitionOrigin {
  x: number;
  y: number;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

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
// Tailwind v4 tokens, Astryx <Theme>, and the Three.js camera animate in lockstep.
export function useVisionMode() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useHasMounted();
  const isNight = mounted ? resolvedTheme === "dark" : false;
  const mode: VisionMode = isNight ? "night" : "day";

  const applyThemeWithIris = (next: VisionMode, origin?: TransitionOrigin) => {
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

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as ViewTransitionDocument;

    if (prefersReduced || !doc.startViewTransition) {
      commit();
      return;
    }

    const x = origin?.x ?? window.innerWidth - 120;
    const y = origin?.y ?? 36;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const root = document.documentElement;
    root.style.setProperty("--iris-x", `${x}px`);
    root.style.setProperty("--iris-y", `${y}px`);
    root.style.setProperty("--iris-radius", `${Math.ceil(maxRadius)}px`);
    root.classList.add("vision-transitioning");

    const transition = doc.startViewTransition(() => {
      commit();
    });

    transition.finished.finally(() => {
      root.classList.remove("vision-transitioning");
    });
  };

  const setVisionMode = (next: VisionMode, origin?: TransitionOrigin) => {
    applyThemeWithIris(next, origin);
  };

  const toggleVisionMode = (origin?: TransitionOrigin) => {
    applyThemeWithIris(isNight ? "day" : "night", origin);
  };

  return { mode, isNight, mounted, setVisionMode, toggleVisionMode };
}

// Mirrors next-themes resolved theme into Astryx's Theme provider and html[data-theme]
// so portals, drawers, selectors, and custom CSS layers switch simultaneously.
function AstryxThemeSync({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const mounted = useHasMounted();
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

  return (
    <Theme theme={neutralTheme} mode={astryxMode}>
      {children}
    </Theme>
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
