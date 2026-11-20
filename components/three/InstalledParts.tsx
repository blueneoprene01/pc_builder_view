"use client";

import { memo } from "react";
import { Line, RoundedBox } from "@react-three/drei";
import type { PcComponent } from "@/lib/compatibility/component-schema";
import type { ComponentCategory } from "@/types/components";
import { MotherboardSurface } from "./MotherboardSurface";

export function Block({ position = [0, 0, 0], size, color = "#222b35", metalness = 0.65, roughness = 0.32 }: {
  position?: [number, number, number]; size: [number, number, number]; color?: string; metalness?: number; roughness?: number;
}) {
  return <mesh position={position} castShadow receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />
  </mesh>;
}

function Screw({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.026, 0.026, 0.016, 12]} /><meshStandardMaterial color="#aeb5ba" metalness={0.9} roughness={0.24} /></mesh>
    <Block position={[0, 0, 0.011]} size={[0.025, 0.004, 0.004]} color="#34404a" />
  </group>;
}

export function Fan({ position = [0, 0, 0], scale = 1 }: {
  position?: [number, number, number]; scale?: number;
}) {
  return <group position={position} scale={scale}>
    {[-0.39, 0.39].map(x => [-0.39, 0.39].map(y => <Screw key={`${x}-${y}`} position={[x, y, 0.07]} />))}
    {[-0.39, 0.39].map(x => <Block key={`v${x}`} position={[x, 0, 0]} size={[0.075, 0.82, 0.12]} color="#111820" />)}
    {[-0.39, 0.39].map(y => <Block key={`h${y}`} position={[0, y, 0]} size={[0.82, 0.075, 0.12]} color="#111820" />)}
    <mesh position={[0, 0, 0.03]}><torusGeometry args={[0.325, 0.022, 8, 48]} /><meshStandardMaterial color="#202e36" metalness={0.55} roughness={0.27} /></mesh>
    <mesh position={[0, 0, 0.076]}><torusGeometry args={[0.346, 0.011, 8, 48]} /><meshStandardMaterial color="#86dddb" emissive="#3f9a99" emissiveIntensity={0.72} /></mesh>
    {Array.from({ length: 9 }, (_, i) => <group key={i} rotation={[0, 0, i * Math.PI * 2 / 9]}>
      <RoundedBox args={[0.18, 0.29, 0.032]} radius={0.035} smoothness={2} position={[0.08, 0.18, 0.077]} rotation={[0, 0, -0.45]}>
        <meshStandardMaterial color="#5d6973" metalness={0.25} roughness={0.42} />
      </RoundedBox>
    </group>)}
    <mesh position={[0, 0, 0.105]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.105, 0.105, 0.08, 32]} />
      <meshStandardMaterial color="#aab7bf" metalness={0.78} roughness={0.24} />
    </mesh>
  </group>;
}

export const InstalledPart = memo(function InstalledPart({ component }: { component: PcComponent }) {
  const category: ComponentCategory = component.category;
  const accent = /white|silver/i.test(component.name) ? "#d7e3e7" : "#8ac5c6";
  switch (category) {
    case "motherboard":
      return <group position={[-0.35, 0.25, -0.62]}>
        <Block size={[2.15, 2.65, 0.08]} color="#102728" metalness={0.15} roughness={0.69} />
        <MotherboardSurface />
        <Block position={[-0.83, 0.82, 0.12]} size={[0.32, 0.85, 0.18]} color="#66747c" />
        <Block position={[-0.18, 1.02, 0.12]} size={[0.96, 0.26, 0.17]} color="#596b75" />
        <Block position={[-0.27, 0.36, 0.1]} size={[0.65, 0.65, 0.09]} color="#8c9aa1" />
        <Block position={[-0.27, 0.36, 0.157]} size={[0.51, 0.51, 0.012]} color="#17252b" />
        {[0, 1, 2, 3].map(i => <group key={i}>
          <Block position={[0.44 + i * 0.15, 0.44, 0.11]} size={[0.07, 1.37, 0.09]} color="#24343e" />
          <Block position={[0.44 + i * 0.15, -0.27, 0.11]} size={[0.075, 0.075, 0.09]} color="#d6c490" />
        </group>)}
        {[0, 1, 2].map(i => <group key={i}>
          <Block position={[-0.26, -0.52 - i * 0.28, 0.1]} size={[1.28, 0.09, 0.08]} color="#768d94" />
          <Block position={[-0.6, -0.52 - i * 0.28, 0.151]} size={[0.18, 0.025, 0.014]} color="#b5c4c6" />
        </group>)}
        <Block position={[0.5, -0.84, 0.12]} size={[0.5, 0.38, 0.13]} color="#5a6b75" />
        {Array.from({ length: 12 }, (_, i) => <Block key={i} position={[-0.86 + (i % 3) * 0.13, -0.9 + Math.floor(i / 3) * 0.14, 0.08]} size={[0.07, 0.07, 0.045]} color="#16272c" />)}
        {[-0.98, 0.98].map(x => [-1.2, 1.2].map(y => <Screw key={`${x}-${y}`} position={[x, y, 0.065]} />))}
      </group>;
    case "cpu":
      return <group position={[-0.5, 0.6, -0.37]}>
        <Block size={[0.52, 0.52, 0.09]} color="#27696a" metalness={0.22} />
        <Block position={[0, 0, 0.055]} size={[0.41, 0.41, 0.02]} color="#c5c8c4" roughness={0.5} />
        <Block position={[0, 0, 0.069]} size={[0.27, 0.014, 0.002]} color="#6d7779" />
      </group>;
    case "memory":
      return <group position={[0.45, 0.65, -0.36]}>
        {[0, 0.22].map(x => <group key={x} position={[x, 0, 0]}>
          <Block size={[0.12, 1.12, 0.28]} color="#172d31" />
          <Block position={[0, 0, 0.15]} size={[0.08, 1.08, 0.035]} color={accent} />
          <Block position={[0, 0, -0.157]} size={[0.08, 1.08, 0.02]} color="#c7d4cb" />
          {[-0.34, -0.1, 0.14, 0.38].map(y => <Block key={y} position={[0.067, y, 0]} size={[0.012, 0.15, 0.19]} color="#101519" />)}
        </group>)}
      </group>;
    case "gpu":
      return <group position={[-0.2, -0.55, 0.15]}>
        <Block size={[2.42, 0.73, 0.46]} color="#313c45" />
        <Block position={[0, 0, -0.27]} size={[2.37, 0.68, 0.035]} color="#747f86" />
        {[-0.76, 0, 0.76].map(x => <Fan key={x} position={[x, 0, 0.28]} scale={0.76} />)}
        <Block position={[0, 0.395, 0]} size={[2.36, 0.035, 0.43]} color={accent} />
        <Block position={[1.23, 0, 0]} size={[0.055, 0.62, 0.43]} color="#98a4a9" />
        {Array.from({ length: 11 }, (_, i) => <Block key={i} position={[-1.08 + i * 0.21, -0.39, 0]} size={[0.06, 0.035, 0.37]} color="#737f86" />)}
      </group>;
    case "power-supply":
      return <group position={[-0.7, -1.72, 0]}>
        <Block size={[1.45, 0.7, 1.1]} color="#252d34" />
        <Fan position={[0, 0, 0.58]} scale={0.65} />
        {Array.from({ length: 8 }, (_, i) => <Block key={i} position={[0.76, -0.25 + i * 0.07, 0]} size={[0.02, 0.025, 0.77]} color="#71808a" />)}
      </group>;
    case "cpu-cooler":
      return <group position={[-0.5, 0.62, 0]}>
        {Array.from({ length: 20 }, (_, i) => <Block key={i} position={[0, -0.44 + i * 0.046, 0]} size={[0.92, 0.018, 0.64]} color="#9aa8ad" />)}
        {[-0.27, 0.27].map(x => <mesh key={x} position={[x, -0.5, 0]}><cylinderGeometry args={[0.022, 0.022, 1.05, 12]} /><meshStandardMaterial color="#a98265" metalness={0.75} roughness={0.28} /></mesh>)}
        <Fan position={[0, 0, 0.36]} scale={1.05} />
      </group>;
    case "aio":
      return <group>
        <Block position={[-0.5, 0.6, -0.15]} size={[0.55, 0.55, 0.35]} color="#9bb4bd" />
        <group position={[0, 1.88, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <Block size={[2.6, 0.85, 0.2]} />
          {[-0.85, 0, 0.85].map(x => <Fan key={x} position={[x, 0, 0.14]} scale={0.95} />)}
        </group>
        {[0, 0.12].map(x => <Line key={x} points={[[-0.3 + x, 0.6, 0.1], [0.8 + x, 0.9, 0.2], [0.9 + x, 1.8, 0]]} color="#7d92a6" lineWidth={5} />)}
      </group>;
    case "storage":
      return <group position={[-0.55, -0.08, -0.35]}>
        <Block size={[0.78, 0.22, 0.09]} color="#13191e" />
        <Block position={[0, 0, 0.06]} size={[0.65, 0.14, 0.035]} color="#c6cbd3" />
      </group>;
    case "case-fan":
      return <group position={[1.22, 0.35, 0]} rotation={[0, -Math.PI / 2, 0]}>
        {[-0.85, 0, 0.85].map(y => <Fan key={y} position={[0, y, 0]} scale={0.94} />)}
      </group>;
    case "cable":
      return <group>{Array.from({ length: 5 }, (_, i) => <Line key={i}
        points={[[0.95 + i * 0.035, 0.55, -0.3], [1 + i * 0.035, -0.1, 0.2], [0.8 + i * 0.035, -1.4, 0.25], [-0.2, -1.7, 0.2]]}
        color={i % 2 ? "#bdd2df" : "#586c83"} lineWidth={3} />)}</group>;
    default: return null;
  }
});
