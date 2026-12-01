"use client";

import { memo } from "react";
import { RoundedBox } from "@react-three/drei";

/** Generic enclosure hardware, deliberately separate from product-specific geometry. */
function CaseInteriorDetailsComponent({ lightShell }: { lightShell: boolean }) {
  const metal = lightShell ? "#b8c1c4" : "#303b42";
  return <group>
    {/* Removable top dust filter and its fine stamped slots. */}
    <RoundedBox args={[2.72, 0.018, 1.35]} radius={0.045} smoothness={2} position={[0, 2.238, 0]}>
      <meshStandardMaterial color="#10171b" metalness={0.42} roughness={0.56} />
    </RoundedBox>
    {Array.from({ length: 30 }, (_, i) => <mesh key={i}
      position={[-1.16 + (i % 10) * 0.255, 2.252, -0.42 + Math.floor(i / 10) * 0.4]}>
      <boxGeometry args={[0.155, 0.002, 0.036]} />
      <meshStandardMaterial color="#53616a" metalness={0.62} roughness={0.42} />
    </mesh>)}
    {/* Front I/O and the recessed USB/analogue sockets. */}
    <RoundedBox args={[1.08, 0.055, 0.16]} radius={0.018} smoothness={2} position={[-0.81, 2.238, 0.66]}>
      <meshStandardMaterial color={metal} metalness={0.79} roughness={0.28} />
    </RoundedBox>
    {[-1.16, -0.91].map(x => <mesh key={x} position={[x, 2.271, 0.65]}>
      <boxGeometry args={[0.12, 0.004, 0.057]} /><meshStandardMaterial color="#071015" roughness={0.82} />
    </mesh>)}
    <mesh position={[-0.63, 2.271, 0.65]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.025, 0.033, 20]} /><meshStandardMaterial color="#8eafb3" metalness={0.84} roughness={0.27} />
    </mesh>
    {/* Side-panel thumbscrews, gasket and folded steel lip. */}
    {[-1.95, 1.95].flatMap(y => [-0.69, 0.69].map(z => <group key={`${y}-${z}`} position={[1.553, y, z]} rotation={[0, 0, Math.PI / 2]}>
      <mesh><cylinderGeometry args={[0.041, 0.041, 0.026, 20]} /><meshStandardMaterial color="#a9b4b7" metalness={0.9} roughness={0.24} /></mesh>
      <mesh position={[0, 0.014, 0]}><boxGeometry args={[0.04, 0.003, 0.006]} /><meshStandardMaterial color="#28333a" /></mesh>
    </group>))}
    {[-0.73, 0.73].map(z => <mesh key={z} position={[1.51, 0, z]}>
      <boxGeometry args={[0.026, 4.1, 0.02]} /><meshStandardMaterial color="#090e11" roughness={0.88} />
    </mesh>)}
    {/* Cable pass-through grommets and expansion slot covers on the backplate. */}
    {[0.82, -0.2].map(y => <group key={y} position={[1.2, y, -0.795]}>
      <mesh><boxGeometry args={[0.38, 0.28, 0.018]} /><meshStandardMaterial color="#5e6a70" metalness={0.62} roughness={0.38} /></mesh>
      <mesh position={[0, 0, 0.011]}><boxGeometry args={[0.28, 0.18, 0.004]} /><meshStandardMaterial color="#0a1318" roughness={0.9} /></mesh>
    </group>)}
    {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[0.47, -0.32 - i * 0.18, -0.806]}>
      <boxGeometry args={[0.72, 0.075, 0.01]} />
      <meshStandardMaterial color={i % 2 ? "#748087" : "#56636b"} metalness={0.78} roughness={0.37} />
    </mesh>)}
    {/* Bottom intake perforations and a raised, chamfered power-supply shroud. */}
    <RoundedBox args={[1.58, 0.08, 1.39]} radius={0.025} smoothness={2} position={[-0.7, -1.14, 0.02]} castShadow>
      <meshStandardMaterial color={metal} metalness={0.72} roughness={0.34} />
    </RoundedBox>
    {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[-1.28 + (i % 7) * 0.2, -1.088, -0.25 + Math.floor(i / 7) * 0.5]}>
      <boxGeometry args={[0.08, 0.002, 0.025]} /><meshStandardMaterial color="#101a1f" roughness={0.9} />
    </mesh>)}
  </group>;
}

export const CaseInteriorDetails = memo(CaseInteriorDetailsComponent);
