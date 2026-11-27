"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";

import { BuildScene } from "@/components/three/BuildScene";
import { CaptureController } from "@/components/three/CaptureController";
import { DEFAULT_CAMERA_POSITION } from "@/lib/three/camera";

interface SceneCanvasProps {
  debug: boolean;
}

export default function SceneCanvas({ debug }: SceneCanvasProps) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      shadows="soft"
      camera={{ position: DEFAULT_CAMERA_POSITION, fov: 37, near: 0.015, far: 80 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = SRGBColorSpace;
        gl.toneMapping = ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
      }}
    >
      <Suspense fallback={null}>
        <BuildScene debug={debug} />
        <CaptureController />
      </Suspense>
    </Canvas>
  );
}
