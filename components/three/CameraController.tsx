"use client";

import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

import { CAMERA_LIMITS, DEFAULT_CAMERA_POSITION, DEFAULT_CAMERA_TARGET } from "@/lib/three/camera";
import { useSceneStore } from "@/store/use-scene-store";

export function CameraController() {
  const controls = useRef<OrbitControlsImpl>(null);
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const resetVersion = useSceneStore((state) => state.cameraResetVersion);

  useEffect(() => {
    camera.position.set(...DEFAULT_CAMERA_POSITION);
    controls.current?.target.set(...DEFAULT_CAMERA_TARGET);
    controls.current?.update();
    invalidate();
  }, [camera, invalidate, resetVersion]);

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.075}
      enablePan={false}
      minDistance={CAMERA_LIMITS.minDistance}
      maxDistance={CAMERA_LIMITS.maxDistance}
      minPolarAngle={CAMERA_LIMITS.minPolarAngle}
      maxPolarAngle={CAMERA_LIMITS.maxPolarAngle}
      target={DEFAULT_CAMERA_TARGET}
    />
  );
}
