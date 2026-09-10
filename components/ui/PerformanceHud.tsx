"use client";

import { usePerformanceStore } from "@/store/use-performance-store";

const labels = [
  ["fps", "FPS"],
  ["drawCalls", "Draw calls"],
  ["triangles", "Triangles"],
  ["textures", "Textures"],
  ["geometries", "Geometries"],
] as const;

export function PerformanceHud() {
  const metrics = usePerformanceStore();

  return (
    <aside className="debug-panel" aria-label="WebGL performance statistics">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-medium text-white/80">Renderer</span>
        <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-emerald-300">
          Live
        </span>
      </div>
      <dl className="space-y-1.5">
        {labels.map(([key, label]) => (
          <div key={key} className="flex items-center justify-between gap-8">
            <dt className="text-white/42">{label}</dt>
            <dd className="font-mono tabular-nums text-white/75">{metrics[key].toLocaleString()}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
