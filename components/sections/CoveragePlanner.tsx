"use client";

import { Camera, CameraOff } from "lucide-react";
import { useState } from "react";
import { PLANNER_PRESETS, type PlannerCamera, type PlannerPreset } from "@/content/site";
import { cn } from "@/lib/utils";

// Computes an SVG wedge sector path representing a camera's horizontal viewing angle and reach.
function buildConePath(camera: PlannerCamera): string {
  const half = (camera.fovDeg / 2) * (Math.PI / 180);
  const center = camera.angleDeg * (Math.PI / 180);
  const startAngle = center - half;
  const endAngle = center + half;
  const x1 = camera.x + Math.cos(startAngle) * camera.range;
  const y1 = camera.y + Math.sin(startAngle) * camera.range;
  const x2 = camera.x + Math.cos(endAngle) * camera.range;
  const y2 = camera.y + Math.sin(endAngle) * camera.range;
  const largeArc = camera.fovDeg > 180 ? 1 : 0;

  return `M ${camera.x} ${camera.y} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${camera.range} ${camera.range} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
}

function getDefaultStates(): Record<string, boolean> {
  const state: Record<string, boolean> = {};
  for (const preset of PLANNER_PRESETS) {
    for (const cam of preset.cameras) {
      state[cam.id] = cam.defaultOn;
    }
  }
  return state;
}

// Interactive SVG coverage planner illustration on /services with Home / Shop / Office toggles,
// toggleable cameras, animated view cones, and SVG-masked shaded blind spots.
export function CoveragePlanner() {
  const [presetId, setPresetId] = useState<PlannerPreset["id"]>("home");
  const [activeCameras, setActiveCameras] = useState<Record<string, boolean>>(
    getDefaultStates,
  );

  const preset =
    PLANNER_PRESETS.find((item) => item.id === presetId) ?? PLANNER_PRESETS[0];
  const maskId = `blind-spot-mask-${preset.id}`;
  const clipId = `floor-clip-${preset.id}`;
  const activeCount = preset.cameras.filter((cam) => activeCameras[cam.id]).length;

  const toggleCamera = (cameraId: string) => {
    setActiveCameras((prev) => ({ ...prev, [cameraId]: !prev[cameraId] }));
  };

  return (
    <section
      aria-labelledby="coverage-planner-heading"
      className="border-b border-[var(--line-hairline)] bg-[var(--bg-canvas)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="coverage-planner-heading"
              className="font-display text-3xl leading-tight font-extrabold text-[var(--ink-primary)] sm:text-4xl"
            >
              Interactive coverage planner
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Toggle cameras on or off to see how viewing cones overlap and
              where shaded blind spots remain.{" "}
              <strong className="font-semibold text-[var(--ink-primary)]">
                For illustration only:
              </strong>{" "}
              real angles depend on wall height, lens size, and site obstacles.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Property layout preset"
            className="inline-flex w-fit rounded-sm border border-[var(--line-hairline)] bg-[var(--bg-surface)] p-1"
          >
            {PLANNER_PRESETS.map((item) => {
              const selected = item.id === preset.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setPresetId(item.id)}
                  className={cn(
                    "cursor-pointer rounded-sm px-4 py-2 text-sm font-semibold transition-colors",
                    selected
                      ? "bg-[var(--brand-navy)] text-[var(--brand-on-primary)]"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-sunken)] hover:text-[var(--ink-primary)]",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="border border-[var(--line-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 lg:col-span-8">
            <svg
              viewBox={`0 0 ${preset.viewBox.width} ${preset.viewBox.height}`}
              role="img"
              aria-label={`${preset.label} floor plan illustration showing ${activeCount} of ${preset.cameras.length} cameras enabled`}
              className="h-auto w-full bg-[var(--bg-sunken)]"
            >
              <defs>
                <clipPath id={clipId}>
                  <path d={preset.outline} />
                </clipPath>
                <mask id={maskId}>
                  <rect
                    x="0"
                    y="0"
                    width={preset.viewBox.width}
                    height={preset.viewBox.height}
                    fill="white"
                  />
                  {preset.cameras.map((cam) =>
                    activeCameras[cam.id] ? (
                      <path
                        key={cam.id}
                        d={buildConePath(cam)}
                        fill="black"
                      />
                    ) : null,
                  )}
                </mask>
              </defs>

              {/* Base floor surface */}
              <path
                d={preset.outline}
                fill="var(--bg-surface)"
                stroke="var(--ink-primary)"
                strokeWidth="2.5"
              />

              {/* Shaded blind spots outside active viewing cones */}
              <g clipPath={`url(#${clipId})`}>
                <rect
                  x="0"
                  y="0"
                  width={preset.viewBox.width}
                  height={preset.viewBox.height}
                  fill="var(--ink-primary)"
                  opacity="0.16"
                  mask={`url(#${maskId})`}
                />

                {/* Animated field-of-view cones for enabled cameras */}
                {preset.cameras.map((cam) => {
                  const isOn = Boolean(activeCameras[cam.id]);
                  return (
                    <path
                      key={cam.id}
                      d={buildConePath(cam)}
                      fill="var(--brand-blue)"
                      stroke="var(--brand-blue)"
                      strokeWidth="1"
                      className="transition-opacity duration-300 motion-reduce:transition-none"
                      style={{
                        opacity: isOn ? 0.24 : 0,
                        fillOpacity: isOn ? 0.9 : 0,
                        strokeOpacity: isOn ? 0.6 : 0,
                      }}
                    />
                  );
                })}
              </g>

              {/* Interior partition walls */}
              {preset.walls.map((wall, idx) => (
                <line
                  key={idx}
                  x1={wall.x1}
                  y1={wall.y1}
                  x2={wall.x2}
                  y2={wall.y2}
                  stroke="var(--ink-primary)"
                  strokeWidth="2.5"
                />
              ))}

              {/* Room labels */}
              {preset.labels.map((label) => (
                <text
                  key={label.text}
                  x={label.x}
                  y={label.y}
                  textAnchor="middle"
                  fill="var(--ink-muted)"
                  fontSize="11"
                  fontWeight="600"
                >
                  {label.text}
                </text>
              ))}

              {/* Interactive camera nodes reachable via Tab and Enter/Space */}
              {preset.cameras.map((cam) => {
                const isOn = Boolean(activeCameras[cam.id]);
                return (
                  <g
                    key={cam.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isOn}
                    aria-label={`${cam.label} camera — ${isOn ? "On" : "Off"}. Activate to toggle.`}
                    onClick={() => toggleCamera(cam.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        toggleCamera(cam.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      cx={cam.x}
                      cy={cam.y}
                      r="17"
                      fill="transparent"
                    />
                    <circle
                      cx={cam.x}
                      cy={cam.y}
                      r="10"
                      fill={isOn ? "var(--brand-accent-rule)" : "var(--bg-surface)"}
                      stroke={isOn ? "var(--ink-primary)" : "var(--line-strong)"}
                      strokeWidth="2"
                      className="transition-colors duration-200"
                    />
                    <circle
                      cx={cam.x}
                      cy={cam.y}
                      r="3.2"
                      fill={isOn ? "#ffffff" : "var(--ink-muted)"}
                    />
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-3 w-3 rounded-[2px] bg-[var(--brand-blue)] opacity-45"
                  />
                  Covered zone
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-3 w-3 rounded-[2px] bg-[var(--ink-primary)] opacity-20"
                  />
                  Shaded blind spot
                </span>
              </div>
              <span className="font-timestamp">
                ILLUSTRATION · {activeCount}/{preset.cameras.length} CAM ON
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 border border-[var(--line-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 lg:col-span-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {preset.label} camera points
              </h3>
              <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                {preset.description}
              </p>

              <div className="mt-5 space-y-2.5">
                {preset.cameras.map((cam) => {
                  const isOn = Boolean(activeCameras[cam.id]);
                  return (
                    <button
                      key={cam.id}
                      type="button"
                      aria-pressed={isOn}
                      onClick={() => toggleCamera(cam.id)}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between rounded-sm border px-3.5 py-2.5 text-sm font-medium transition-colors",
                        isOn
                          ? "border-[var(--brand-navy)] bg-[var(--bg-sunken)] text-[var(--ink-primary)]"
                          : "border-[var(--line-hairline)] bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-sunken)]",
                      )}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        {isOn ? (
                          <Camera className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
                        ) : (
                          <CameraOff className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                        )}
                        <span>{cam.label}</span>
                      </span>
                      <span className="font-timestamp text-xs">
                        {isOn ? "ON" : "OFF"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveCameras(getDefaultStates())}
              className="w-full cursor-pointer rounded-sm border border-[var(--line-hairline)] px-4 py-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-sunken)] hover:text-[var(--ink-primary)]"
            >
              Reset sample layout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
