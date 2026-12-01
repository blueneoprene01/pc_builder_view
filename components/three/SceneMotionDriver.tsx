"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { useBuildStore } from "@/store/use-build-store";
import { useSceneStore } from "@/store/use-scene-store";
import { getBuildReadiness } from "@/lib/compatibility/build-readiness";

/** Demand-rendered scene: schedule frames only while the completed rig is running and visible. */
export function SceneMotionDriver() {
  const invalidate = useThree(state => state.invalidate);
  const poweredOn = useSceneStore(state => state.poweredOn);
  const components = useBuildStore(state => state.components);
  const active = poweredOn && getBuildReadiness(components).ready;

  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") invalidate();
    }, 50);
    return () => window.clearInterval(interval);
  }, [active, invalidate]);

  return null;
}
