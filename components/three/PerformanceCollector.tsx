"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";

import { usePerformanceStore } from "@/store/use-performance-store";

interface PerformanceCollectorProps {
  enabled: boolean;
}

export function PerformanceCollector({ enabled }: PerformanceCollectorProps) {
  const invalidate = useThree((state) => state.invalidate);
  const lastSample = useRef<number | null>(null);
  const frameCount = useRef(0);

  useFrame(({ gl }) => {
    if (!enabled) return;

    frameCount.current += 1;
    const now = performance.now();
    if (lastSample.current === null) {
      lastSample.current = now;
      invalidate();
      return;
    }

    const elapsed = now - lastSample.current;

    if (elapsed >= 500) {
      usePerformanceStore.getState().update({
        fps: Math.round((frameCount.current * 1000) / elapsed),
        drawCalls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
        textures: gl.info.memory.textures,
        geometries: gl.info.memory.geometries,
      });
      frameCount.current = 0;
      lastSample.current = now;
    }

    invalidate();
  });

  return null;
}
