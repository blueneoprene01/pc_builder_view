"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { memo } from "react";

import { AssemblyScene } from "@/components/three/AssemblyScene";
import { CameraController } from "@/components/three/CameraController";
import { PerformanceCollector } from "@/components/three/PerformanceCollector";
import { MonitorAssembly } from "@/components/three/MonitorAssembly";
import { SceneMotionDriver } from "@/components/three/SceneMotionDriver";

interface BuildSceneProps {
  debug: boolean;
}

function BuildSceneComponent({ debug }: BuildSceneProps) {
  return (
    <>
      <ambientLight intensity={1.05} color="#c8d4ea" />
      <directionalLight position={[0, 2, 8]} intensity={4} color="#e5f1ff" />
      <directionalLight position={[5, 8, 5]} intensity={2.6} color="#f4f7ff" castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-5, 3, -4]} intensity={1.2} color="#7b91b7" />
      <spotLight position={[0, 7, -5]} angle={0.55} penumbra={0.9} intensity={22} color="#e9f1ff" />

      <AssemblyScene />
      <MonitorAssembly />
      <gridHelper args={[14, 28, "#18232a", "#111a20"]} position={[0, -2.6, 0]} />
      <gridHelper args={[20, 40, "#131d24", "#0d151a"]} position={[-1, 4.4, -8]} rotation={[Math.PI / 2, 0, 0]} />
      <gridHelper args={[20, 40, "#131d24", "#0d151a"]} position={[-9.5, 4.4, -1]} rotation={[0, 0, Math.PI / 2]} />

      <ContactShadows position={[0, -2.55, 0]} opacity={0.5} scale={13} blur={2.7} far={8} resolution={512} frames={1} color="#020307" />

      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3.5} color="#dce7fa" position={[0, 6, 4]} rotation={[-Math.PI / 3, 0, 0]} scale={[6, 6, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#7c91b8" position={[-5, 1, 1]} rotation={[0, Math.PI / 2, 0]} scale={[4, 7, 1]} />
        <Lightformer form="ring" intensity={1.8} color="#ffffff" position={[5, 1, -3]} rotation={[0, -Math.PI / 2, 0]} scale={3} />
      </Environment>

      <CameraController />
      <PerformanceCollector enabled={debug} />
      <SceneMotionDriver />
    </>
  );
}

export const BuildScene = memo(BuildSceneComponent);
