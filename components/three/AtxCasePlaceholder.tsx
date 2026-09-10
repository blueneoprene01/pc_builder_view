"use client";

import { RoundedBox } from "@react-three/drei";
import { memo } from "react";

const REAR_VENTS = Array.from({ length: 7 }, (_, index) => -1.25 + index * 0.15);
const FRONT_SLOTS = Array.from({ length: 15 }, (_, index) => -1.52 + index * 0.21);

function AtxCasePlaceholderComponent() {
  return (
    <group position={[0, 0.04, 0]} rotation={[0, -0.22, 0]}>
      <RoundedBox args={[3.45, 4.85, 4.4]} radius={0.16} smoothness={5} castShadow receiveShadow>
        <meshPhysicalMaterial color="#111318" roughness={0.38} metalness={0.72} clearcoat={0.22} clearcoatRoughness={0.6} />
      </RoundedBox>

      <mesh position={[1.739, 0.05, 0.02]} castShadow>
        <boxGeometry args={[0.026, 4.45, 4.02]} />
        <meshPhysicalMaterial color="#9ea6b6" transparent opacity={0.13} roughness={0.12} metalness={0.1} transmission={0.2} />
      </mesh>

      <mesh position={[1.77, 0.05, 0.02]}>
        <boxGeometry args={[0.018, 4.18, 3.74]} />
        <meshBasicMaterial color="#7284a8" transparent opacity={0.055} depthWrite={false} />
      </mesh>

      <RoundedBox args={[3.05, 0.13, 3.98]} radius={0.055} smoothness={4} position={[0, 2.485, 0]} castShadow>
        <meshStandardMaterial color="#23262d" roughness={0.48} metalness={0.7} />
      </RoundedBox>

      <mesh position={[0, 2.56, -0.78]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.65, 1.65]} />
        <meshStandardMaterial color="#090b0f" roughness={0.82} />
      </mesh>
      <mesh position={[0, 2.57, -0.78]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.65, 0.77, 48]} />
        <meshStandardMaterial color="#343842" metalness={0.82} roughness={0.32} />
      </mesh>

      <group position={[0, 0, 2.218]}>
        <mesh>
          <boxGeometry args={[2.9, 4.32, 0.035]} />
          <meshStandardMaterial color="#181b21" roughness={0.58} metalness={0.54} />
        </mesh>
        {FRONT_SLOTS.map((y) => (
          <mesh key={y} position={[0, y, 0.025]}>
            <boxGeometry args={[2.35, 0.034, 0.022]} />
            <meshBasicMaterial color="#5e6675" transparent opacity={0.5} />
          </mesh>
        ))}
        <mesh position={[0, 1.68, 0.055]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.035, 32]} />
          <meshStandardMaterial color="#777f8e" roughness={0.24} metalness={0.92} />
        </mesh>
        <mesh position={[0, 1.68, 0.078]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.036, 0.059, 32]} />
          <meshBasicMaterial color="#c9d4ea" />
        </mesh>
      </group>

      <group position={[-1.744, 0.18, -0.3]}>
        <mesh>
          <boxGeometry args={[0.035, 3.9, 3.25]} />
          <meshStandardMaterial color="#0c0e12" roughness={0.52} metalness={0.8} />
        </mesh>
        {REAR_VENTS.map((x) => (
          <mesh key={x} position={[-0.024, 0.92, x]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[0.31, 0.052, 0.02]} />
            <meshBasicMaterial color="#777f8e" transparent opacity={0.62} />
          </mesh>
        ))}
      </group>

      <group position={[0, -2.46, 0]}>
        {[-1.25, 1.25].flatMap((x) =>
          [-1.45, 1.45].map((z) => (
            <RoundedBox key={`${x}-${z}`} args={[0.42, 0.2, 0.56]} radius={0.06} smoothness={3} position={[x, 0, z]} castShadow>
              <meshStandardMaterial color="#090a0d" roughness={0.85} metalness={0.2} />
            </RoundedBox>
          )),
        )}
      </group>

      <mesh position={[1.765, 1.95, -1.7]}>
        <planeGeometry args={[0.42, 0.13]} />
        <meshBasicMaterial color="#d5deed" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export const AtxCasePlaceholder = memo(AtxCasePlaceholderComponent);
