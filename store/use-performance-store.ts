import { create } from "zustand";

export interface PerformanceMetrics {
  fps: number;
  drawCalls: number;
  triangles: number;
  textures: number;
  geometries: number;
}

interface PerformanceState extends PerformanceMetrics {
  update: (metrics: PerformanceMetrics) => void;
}

export const usePerformanceStore = create<PerformanceState>((set) => ({
  fps: 0,
  drawCalls: 0,
  triangles: 0,
  textures: 0,
  geometries: 0,
  update: (metrics) => set(metrics),
}));
