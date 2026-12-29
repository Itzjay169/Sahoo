"use client";

import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";

export type VisionMode = "day" | "night";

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
// Tailwind v4 tokens, Astryx <Theme>, and the Three.js camera never drift out of sync.
export function useVisionMode() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useHasMounted();
  const isNight = mounted ? resolvedTheme === "dark" : false;
  const mode: VisionMode = isNight ? "night" : "day";

  const setVisionMode = (next: VisionMode) => {
    setTheme(next === "night" ? "dark" : "light");
  };

  const toggleVisionMode = () => {
    setVisionMode(isNight ? "day" : "night");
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
