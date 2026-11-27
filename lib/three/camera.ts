import type { Vector3Tuple } from "three";

export const DEFAULT_CAMERA_POSITION: Vector3Tuple = [5.8, 3.4, 10.8];
export const DEFAULT_CAMERA_TARGET: Vector3Tuple = [0, 0, 0];

export const CAMERA_LIMITS = {
  minDistance: 0.7,
  maxDistance: 24,
  minPolarAngle: Math.PI * 0.18,
  maxPolarAngle: Math.PI * 0.7,
} as const;
