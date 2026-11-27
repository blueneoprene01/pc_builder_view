"use client";

import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

import { CAMERA_LIMITS, DEFAULT_CAMERA_POSITION, DEFAULT_CAMERA_TARGET } from "@/lib/three/camera";
import { useSceneStore } from "@/store/use-scene-store";
import { useBuildStore } from "@/store/use-build-store";
import { resolveAssemblyMounts } from "@/lib/three/mounting";

export function CameraController() {
  const controls = useRef<OrbitControlsImpl>(null);
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const resetVersion = useSceneStore((state) => state.cameraResetVersion);
  const focusCategory = useSceneStore((state) => state.focusCategory);
  const components = useBuildStore((state) => state.components);
  const pcCase = components.find(item => item.category === "case");
  const board = components.find(item => item.category === "motherboard");
  const hasMonitor = components.some(item => item.category === "monitor");
  const caseX = pcCase ? pcCase.dimensionsMm.depth / 460 : 1;
  const caseY = pcCase ? pcCase.dimensionsMm.height / 470 : 1;
  const caseZ = pcCase ? pcCase.dimensionsMm.width / 250 : 1;
  const formFactor = board?.compatibility.motherboardFormFactor ?? null;

  useEffect(() => {
    const mounts = resolveAssemblyMounts(formFactor, [caseX, caseY, caseZ]);
    const offsetY = -2.42 + 2.32 * caseY;
    const anchor = focusCategory === "monitor" ? [-4.6, -0.1, 0.3]
      : focusCategory === "cpu" || focusCategory === "cpu-cooler" || focusCategory === "aio" ? mounts.cpu
      : focusCategory === "memory" ? mounts.ram[0]
      : focusCategory === "gpu" ? mounts.gpu
      : focusCategory === "storage" ? mounts.storage
      : focusCategory === "power-supply" ? mounts.psu
      : focusCategory === "motherboard" ? mounts.boardPosition
      : focusCategory === "rgb-lighting" ? [0, 1.7, 0.5]
      : null;
    const target = anchor ? [anchor[0], anchor[1] + (focusCategory === "monitor" ? 0 : offsetY), anchor[2]]
      : hasMonitor ? [-2.2, 0, 0] : DEFAULT_CAMERA_TARGET;
    const distance = anchor ? (focusCategory === "monitor" ? [1.3, 0.7, 5.6] : focusCategory === "cpu" ? [0.12, 0.12, 1.6] : [0.75, 0.45, 2.15])
      : hasMonitor ? [5.8, 3.4, 16.2] : DEFAULT_CAMERA_POSITION;
    camera.position.set(target[0] + distance[0], target[1] + distance[1], target[2] + distance[2]);
    controls.current?.target.set(target[0], target[1], target[2]);
    controls.current?.update();
    invalidate();
  }, [camera, invalidate, resetVersion, focusCategory, hasMonitor, caseX, caseY, caseZ, formFactor]);

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.075}
      enablePan
      minDistance={CAMERA_LIMITS.minDistance}
      maxDistance={CAMERA_LIMITS.maxDistance}
      minPolarAngle={CAMERA_LIMITS.minPolarAngle}
      maxPolarAngle={CAMERA_LIMITS.maxPolarAngle}
      target={DEFAULT_CAMERA_TARGET}
    />
  );
}
