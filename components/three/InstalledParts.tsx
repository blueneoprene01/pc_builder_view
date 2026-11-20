"use client";

import { memo } from "react";
import { Line } from "@react-three/drei";
import type { ComponentCategory } from "@/types/components";

export function Block({ position = [0, 0, 0], size, color = "#222b35" }: {
  position?: [number, number, number]; size: [number, number, number]; color?: string;
}) {
  return <mesh position={position} castShadow receiveShadow>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} metalness={0.65} roughness={0.32} />
  </mesh>;
}

export function Fan({ position = [0, 0, 0], scale = 1 }: {
  position?: [number, number, number]; scale?: number;
}) {
  return <group position={position} scale={scale}>
    <Block size={[0.82, 0.82, 0.09]} color="#171c25" />
    <mesh position={[0, 0, 0.065]}>
      <torusGeometry args={[0.33, 0.018, 8, 48]} />
      <meshStandardMaterial color="#9be8e4" emissive="#4eaaa9" emissiveIntensity={1.3} />
    </mesh>
    {Array.from({ length: 7 }, (_, i) => <group key={i} rotation={[0, 0, i * Math.PI * 2 / 7]}>
      <mesh position={[0, 0.19, 0.07]} rotation={[0, 0, 0.45]}>
        <boxGeometry args={[0.13, 0.25, 0.035]} />
        <meshStandardMaterial color="#7c8997" metalness={0.5} roughness={0.3} />
      </mesh>
    </group>)}
    <mesh position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.105, 0.105, 0.08, 32]} />
      <meshStandardMaterial color="#bac4d0" metalness={0.8} roughness={0.22} />
    </mesh>
  </group>;
}

export const InstalledPart = memo(function InstalledPart({ category }: { category: ComponentCategory }) {
  switch (category) {
    case "motherboard":
      return <group position={[-0.35, 0.25, -0.62]}>
        <Block size={[2.15, 2.65, 0.08]} color="#1d3438" />
        <Block position={[-0.78, 0.65, 0.13]} size={[0.35, 1.1, 0.25]} />
        <Block position={[-0.15, 1, 0.12]} size={[1.05, 0.3, 0.2]} />
        <Block position={[-0.15, 0.35, 0.1]} size={[0.62, 0.62, 0.09]} color="#68737f" />
        {[0, 1, 2].map(i => <Block key={i} position={[-0.2, -0.55 - i * 0.23, 0.1]} size={[1.35, 0.07, 0.08]} />)}
        {Array.from({ length: 8 }, (_, i) => <Block key={i} position={[0.78, 0.9 - i * 0.25, 0.1]} size={[0.12, 0.12, 0.08]} color="#748b8c" />)}
      </group>;
    case "cpu":
      return <group position={[-0.5, 0.6, -0.37]}>
        <Block size={[0.5, 0.5, 0.09]} color="#d3d6dc" />
        <Block position={[0, 0, 0.055]} size={[0.32, 0.32, 0.012]} color="#8d9da9" />
      </group>;
    case "memory":
      return <group position={[0.45, 0.65, -0.36]}>
        {[0, 0.22].map(x => <group key={x} position={[x, 0, 0]}>
          <Block size={[0.12, 1.12, 0.28]} color="#343f51" />
          <Block position={[0, 0, 0.15]} size={[0.08, 1.08, 0.035]} color="#a4dedd" />
        </group>)}
      </group>;
    case "gpu":
      return <group position={[-0.2, -0.55, 0.15]}>
        <Block size={[2.35, 0.72, 0.45]} color="#424d60" />
        {[-0.75, 0, 0.75].map(x => <Fan key={x} position={[x, 0, 0.27]} scale={0.78} />)}
        <Block position={[0, 0.4, 0]} size={[2.25, 0.04, 0.43]} color="#9fced2" />
      </group>;
    case "power-supply":
      return <group position={[-0.7, -1.72, 0]}>
        <Block size={[1.45, 0.7, 1.1]} color="#303a48" />
        <Fan position={[0, 0, 0.58]} scale={0.65} />
      </group>;
    case "cpu-cooler":
      return <group position={[-0.5, 0.62, 0]}>
        {Array.from({ length: 12 }, (_, i) => <Block key={i} position={[0, -0.43 + i * 0.075, 0]} size={[0.9, 0.025, 0.6]} color="#9aa5b2" />)}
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
