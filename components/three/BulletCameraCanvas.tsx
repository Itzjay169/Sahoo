"use client";

import { Canvas } from "@react-three/fiber";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { BulletCameraScene } from "@/components/three/BulletCameraScene";
import { CameraFallback } from "@/components/three/CameraFallback";
import { useVisionMode } from "@/components/ui/ThemeBridge";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

// Client-only wrapper managing WebGL detection, prefers-reduced-motion fallback,
// pointer/touch smoothing, DPR cap (1.5), and IntersectionObserver off-screen pausing.
export function BulletCameraCanvas() {
  const { isNight } = useVisionMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0.18, y: 0.08 });
  const [canRender3D, setCanRender3D] = useState<boolean | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const webgl = detectWebGLSupport();
    const frame = window.requestAnimationFrame(() => {
      setCanRender3D(!reduced && webgl);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerRef.current.y = Math.max(-1, Math.min(1, ny));
  };

  if (canRender3D === null) {
    return (
      <div ref={containerRef} className="relative h-full w-full">
        <CameraFallback note="INIT" />
      </div>
    );
  }

  if (!canRender3D || contextLost) {
    return (
      <div ref={containerRef} className="relative h-full w-full">
        <CameraFallback note={contextLost ? "SAFE VIEW" : "REDUCED MOTION"} />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current.x = 0.18;
        pointerRef.current.y = 0.08;
      }}
      className="relative h-full w-full touch-pan-y overflow-hidden border border-[var(--line-hairline)] bg-[var(--bg-sunken)]"
      role="img"
      aria-label="Interactive 3D bullet CCTV camera with wall mount, sunshade, glass lens, infrared LED ring, and field-of-view cone"
    >
      <div aria-hidden="true" className="lens-reticle pointer-events-none absolute inset-0" />
      <span aria-hidden="true" className="vf-bracket vf-tl z-10" />
      <span aria-hidden="true" className="vf-bracket vf-tr z-10" />
      <span aria-hidden="true" className="vf-bracket vf-bl z-10" />
      <span aria-hidden="true" className="vf-bracket vf-br z-10" />

      <CanvasErrorBoundary fallback={<CameraFallback note="SAFE VIEW" />}>
        <Canvas
          dpr={[1, 1.5]}
          frameloop={isVisible ? "always" : "demand"}
          camera={{ position: [2.15, 0.62, 4.45], fov: 35 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (event) => {
              event.preventDefault();
              setContextLost(true);
            });
          }}
          className="h-full w-full"
        >
          <BulletCameraScene isNight={isNight} pointerRef={pointerRef} />
        </Canvas>
      </CanvasErrorBoundary>

      <div className="font-timestamp pointer-events-none absolute right-4 bottom-3.5 left-4 flex items-center justify-between text-[11px] text-[var(--ink-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="rec-dot inline-block h-1.5 w-1.5 rounded-full bg-[var(--status-rec)]"
          />
          {isNight ? "IR · NIGHT" : "OPTIC · DAY"}
        </span>
        <span>Move pointer to pan</span>
      </div>
    </div>
  );
}
