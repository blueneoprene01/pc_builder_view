"use client";

import { memo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group, MeshStandardMaterial } from "three";
import { Line, RoundedBox } from "@react-three/drei";
import type { PcComponent } from "@/lib/compatibility/component-schema";
import type { ComponentCategory } from "@/types/components";
import type { AssemblyMounts } from "@/lib/three/mounting";
import { MotherboardSurface } from "./MotherboardSurface";
import { CpuMarking } from "./CpuMarking";
import { HardwareLabel } from "./HardwareLabel";
import { useSceneStore } from "@/store/use-scene-store";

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

export function Fan({ position = [0, 0, 0], scale = 1, poweredOn = false, rgb = false }: {
  position?: [number, number, number]; scale?: number; poweredOn?: boolean; rgb?: boolean;
}) {
  const rotor = useRef<Group>(null);
  const light = useRef<MeshStandardMaterial>(null);
  const rgbMode = useSceneStore(state => state.rgbMode);
  useFrame(({ clock }, delta) => {
    if (poweredOn && rotor.current) rotor.current.rotation.z -= Math.min(delta, 0.05) * 4.5;
    if (!light.current || !poweredOn || !rgb) return;
    const time = clock.elapsedTime;
    light.current.emissive.setHSL(rgbMode === "spectrum" ? (time * 0.075 + position[0] * 0.05) % 1 : 0.48, 0.8, 0.5);
    light.current.emissiveIntensity = rgbMode === "pulse" ? 1.3 + Math.sin(time * 2.4) * 0.65 : 1.9;
  });
  return <group position={position} scale={scale}>
    {[-0.39, 0.39].map(x => [-0.39, 0.39].map(y => <Screw key={`${x}-${y}`} position={[x, y, 0.07]} />))}
    {[-0.39, 0.39].map(x => <Block key={`v${x}`} position={[x, 0, 0]} size={[0.075, 0.82, 0.12]} color="#111820" />)}
    {[-0.39, 0.39].map(y => <Block key={`h${y}`} position={[0, y, 0]} size={[0.82, 0.075, 0.12]} color="#111820" />)}
    <mesh position={[0, 0, 0.03]}><torusGeometry args={[0.325, 0.022, 8, 48]} /><meshStandardMaterial color="#202e36" metalness={0.55} roughness={0.27} /></mesh>
    <mesh position={[0, 0, 0.076]}><torusGeometry args={[0.346, 0.018, 8, 48]} /><meshStandardMaterial ref={light} color={rgb && poweredOn ? "#a9ece8" : "#52666b"} emissive="#3f9a99" emissiveIntensity={rgb && poweredOn ? 1.8 : 0} /></mesh>
    <group ref={rotor}>{Array.from({ length: 9 }, (_, i) => <group key={i} rotation={[0, 0, i * Math.PI * 2 / 9]}>
      <RoundedBox args={[0.18, 0.29, 0.032]} radius={0.035} smoothness={2} position={[0.08, 0.18, 0.077]} rotation={[0, 0, -0.45]}>
        <meshStandardMaterial color="#5d6973" metalness={0.25} roughness={0.42} />
      </RoundedBox>
    </group>)}</group>
    <mesh position={[0, 0, 0.105]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.105, 0.105, 0.08, 32]} />
      <meshStandardMaterial color="#aab7bf" metalness={0.78} roughness={0.24} />
    </mesh>
  </group>;
}

function RgbAccent({ position, size, poweredOn }: {
  position: [number, number, number]; size: [number, number, number]; poweredOn: boolean;
}) {
  const material = useRef<MeshStandardMaterial>(null);
  const rgbMode = useSceneStore(state => state.rgbMode);
  useFrame(({ clock }) => {
    if (!poweredOn || !material.current) return;
    const time = clock.elapsedTime;
    material.current.emissive.setHSL(rgbMode === "spectrum" ? (time * 0.075 + position[0] * 0.12) % 1 : 0.48, 0.82, 0.54);
    material.current.emissiveIntensity = rgbMode === "pulse" ? 1.4 + Math.sin(time * 2.4) * 0.65 : 1.85;
  });
  return <mesh position={position}>
    <boxGeometry args={size} />
    <meshStandardMaterial ref={material} color={poweredOn ? "#d6f8f4" : "#657579"}
      emissive="#74dace" emissiveIntensity={poweredOn ? 1.85 : 0} roughness={0.21} />
  </mesh>;
}

function GpuAssembly({ component, mounts, accent, poweredOn }: {
  component: PcComponent; mounts: AssemblyMounts; accent: string; poweredOn: boolean;
}) {
  const lengthMm = component.compatibility.gpuLengthMm ?? component.dimensionsMm.width;
  const length = Math.min(2.94, Math.max(1.9, lengthMm / 300 * 2.42));
  const founder = /founders edition|reference/i.test(component.name);
  const fanCount = founder || lengthMm < 275 ? 2 : 3;
  const fanScale = Math.min(0.75, (length - 0.1) / fanCount / 0.84);
  const fanPositions = Array.from({ length: fanCount }, (_, index) =>
    -length / 2 + (index + 0.5) * length / fanCount);
  const finPositions = Array.from({ length: Math.floor(length / 0.11) }, (_, index) =>
    -length / 2 + 0.055 + index * 0.11);
  return <group position={mounts.gpu}>
    <Block size={[length, 0.73, 0.46]} color={founder ? "#555f62" : "#262c34"} />
    <Block position={[0, 0, -0.25]} size={[length - 0.045, 0.69, 0.035]} color="#79858a" />
    <Block position={[0, 0, 0.239]} size={[length - 0.09, 0.66, 0.026]} color="#1a232b" metalness={0.48} />
    {fanPositions.map(x => <Fan key={x} position={[x, 0, 0.29]} scale={fanScale} poweredOn={poweredOn} rgb={/\b(rgb|argb|drgb)\b/i.test(component.name)} />)}
    <Block position={[0, 0.395, 0]} size={[length - 0.06, 0.045, 0.43]} color={accent} />
    {/\b(rgb|argb|drgb)\b/i.test(component.name) ? <RgbAccent position={[0, 0.424, 0.15]} size={[length - 0.18, 0.016, 0.09]} poweredOn={poweredOn} /> : null}
    <HardwareLabel manufacturer={component.manufacturer} name={component.name}
      position={[0, 0.422, 0]} rotation={[-Math.PI / 2, 0, 0]} size={[Math.min(1.3, length - 0.3), 0.22]} />
    <Block position={[length / 2 + 0.012, 0, 0]} size={[0.036, 0.62, 0.44]} color="#9aa5a9" />
    <Block position={[mounts.gpuConnectorLocalX, 0.38, -0.4]} size={[0.56, 0.055, 0.18]} color="#aa9054" metalness={0.3} roughness={0.5} />
    {finPositions.map(x => <Block key={x} position={[x, -0.39, 0]} size={[0.033, 0.035, 0.38]} color="#7f8b91" />)}
    {[-0.21, 0, 0.21].map(z => <mesh key={z} position={[0, -0.415, z]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.014, 0.014, length - 0.3, 10]} />
      <meshStandardMaterial color="#b68b64" metalness={0.82} roughness={0.3} />
    </mesh>)}
    {[0, 0.07].map(y => <Block key={y} position={[length * 0.33, 0.43 + y, -0.08]} size={[0.16, 0.06, 0.15]} color="#313942" />)}
  </group>;
}

function RgbStrips({ mounts, poweredOn }: { mounts: AssemblyMounts; poweredOn: boolean }) {
  const materials = useRef<(MeshStandardMaterial | null)[]>([]);
  const rgbMode = useSceneStore(state => state.rgbMode);
  const count = 16;
  const height = 3.76 * mounts.caseScale[1];
  useFrame(({ clock }) => {
    if (!poweredOn) return;
    const time = clock.elapsedTime;
    materials.current.forEach((material, index) => {
      if (!material) return;
      material.emissive.setHSL(rgbMode === "spectrum" ? (time * 0.075 + index / (count * 1.5)) % 1 : 0.48, 0.84, 0.52);
      material.emissiveIntensity = rgbMode === "pulse" ? 1.7 + Math.sin(time * 2.4) * 0.75 : 2.25;
    });
  });
  return <group>
    {[-1.33, 1.33].map((x, side) => <group key={x} position={[x * mounts.caseScale[0], 0, 0.7 * mounts.caseScale[2]]}>
      <RoundedBox args={[0.065, height + 0.12, 0.065]} radius={0.018} smoothness={2} castShadow>
        <meshStandardMaterial color="#5b656b" metalness={0.74} roughness={0.31} />
      </RoundedBox>
      {Array.from({ length: count }, (_, led) => <mesh key={led}
        position={[0, -height / 2 + (led + 0.5) * height / count, 0.039]}>
        <boxGeometry args={[0.035, height / count - 0.012, 0.012]} />
        <meshStandardMaterial ref={material => { materials.current[side * count + led] = material; }}
          color={poweredOn ? "#c5faf0" : "#53686a"} emissive="#6bdfca" emissiveIntensity={poweredOn ? 2.25 : 0}
          roughness={0.28} />
      </mesh>)}
      <mesh position={[0, 0, 0.053]}>
        <boxGeometry args={[0.054, height + 0.045, 0.01]} />
        <meshPhysicalMaterial color="#dce9e9" transparent opacity={0.24} roughness={0.19} depthWrite={false} />
      </mesh>
    </group>)}
    {poweredOn ? <>
      <pointLight position={[-1, 0.2, 0.6]} color="#65e3da" intensity={3.8} distance={3.2} />
      <pointLight position={[1, 0.2, 0.6]} color="#9b9df4" intensity={3} distance={3.2} />
    </> : null}
  </group>;
}

export const InstalledPart = memo(function InstalledPart({ component, mounts, poweredOn }: { component: PcComponent; mounts: AssemblyMounts; poweredOn: boolean }) {
  const category: ComponentCategory = component.category;
  const accent = /white|silver/i.test(component.name) ? "#d7e3e7" : "#8ac5c6";
  switch (category) {
    case "motherboard":
      return <group position={mounts.boardPosition} scale={mounts.boardScale}>
        <Block size={[2.15, 2.65, 0.08]} color="#102728" metalness={0.15} roughness={0.69} />
        <MotherboardSurface />
        <Block position={[-0.83, 0.82, 0.12]} size={[0.32, 0.85, 0.18]} color="#66747c" />
        <Block position={[-0.18, 1.02, 0.12]} size={[0.96, 0.26, 0.17]} color="#596b75" />
        <Block position={[-0.27, 0.36, 0.1]} size={[0.51, 0.51, 0.09]} color="#8c9aa1" />
        <Block position={[-0.27, 0.36, 0.157]} size={[0.41, 0.41, 0.012]} color="#17252b" />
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
      return <group position={mounts.cpu}>
        <Block size={[0.36, 0.36, 0.055]} color="#27696a" metalness={0.22} />
        <Block position={[0, 0, 0.035]} size={[0.29, 0.29, 0.015]} color="#c5c8c4" roughness={0.5} />
        <CpuMarking manufacturer={component.manufacturer} name={component.name} />
      </group>;
    case "memory":
      return <group>
        {mounts.ram.map((position, index) => <group key={index} position={position}>
          <Block size={[0.12, 1.12, 0.28]} color="#172d31" />
          <Block position={[0, 0, 0.15]} size={[0.08, 1.08, 0.035]} color={accent} />
          <Block position={[0, 0, 0.205]} size={[0.075, 1.08, 0.008]} color="#384a4f" metalness={0.65} roughness={0.4} />
          {/\b(rgb|argb|drgb)\b/i.test(component.name) ? <RgbAccent position={[0, 0, 0.22]} size={[0.07, 1.06, 0.014]} poweredOn={poweredOn} /> : null}
          <Block position={[0, 0, -0.157]} size={[0.08, 1.08, 0.02]} color="#c7d4cb" />
          <HardwareLabel manufacturer={component.manufacturer} name={component.search.importantSpecifications[0]}
            position={[0, 0, 0.173]} rotation={[0, 0, Math.PI / 2]} size={[0.8, 0.085]} />
          {[-0.34, -0.1, 0.14, 0.38].map(y => <Block key={y} position={[0.067, y, 0]} size={[0.012, 0.15, 0.19]} color="#101519" />)}
          {Array.from({ length: 12 }, (_, pin) => <Block key={pin} position={[0.004, -0.535 + pin * 0.095, -0.171]} size={[0.065, 0.018, 0.008]} color="#ba9e60" metalness={0.76} />)}
        </group>)}
      </group>;
    case "gpu":
      return <GpuAssembly component={component} mounts={mounts} accent={accent} poweredOn={poweredOn} />;
    case "power-supply":
      return <group position={mounts.psu}>
        <Block size={[1.45, 0.7, 1.1]} color="#252d34" />
        <HardwareLabel manufacturer={component.manufacturer} name={component.name}
          position={[0, 0.357, 0]} rotation={[-Math.PI / 2, 0, 0]} size={[1.02, 0.38]} />
        <Fan position={[0, 0, 0.58]} scale={0.65} poweredOn={poweredOn} />
        {Array.from({ length: 8 }, (_, i) => <Block key={i} position={[0.76, -0.25 + i * 0.07, 0]} size={[0.02, 0.025, 0.77]} color="#71808a" />)}
      </group>;
    case "cpu-cooler":
      return <group position={mounts.cooler}>
        <Block position={[0, 0, -0.3]} size={[0.48, 0.48, 0.08]} color="#b0b8b5" roughness={0.25} />
        {Array.from({ length: 20 }, (_, i) => <Block key={i} position={[0, -0.44 + i * 0.046, 0]} size={[0.92, 0.018, 0.64]} color="#9aa8ad" />)}
        {[-0.27, 0.27].map(x => <mesh key={x} position={[x, -0.5, 0]}><cylinderGeometry args={[0.022, 0.022, 1.05, 12]} /><meshStandardMaterial color="#a98265" metalness={0.75} roughness={0.28} /></mesh>)}
        <Fan position={[0, 0, 0.36]} scale={1.05} poweredOn={poweredOn} rgb={/\b(rgb|argb|drgb)\b/i.test(component.name)} />
      </group>;
    case "aio":
      return <group>
        <Block position={mounts.aioPump} size={[0.55, 0.55, 0.35]} color="#9bb4bd" />
        {/\b(rgb|argb|drgb)\b/i.test(component.name) ? <RgbAccent position={[mounts.aioPump[0], mounts.aioPump[1], mounts.aioPump[2] + 0.182]} size={[0.42, 0.42, 0.012]} poweredOn={poweredOn} /> : null}
        <group position={[0, 1.88, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <Block size={[2.6, 0.85, 0.2]} />
          {[-0.85, 0, 0.85].map(x => <Fan key={x} position={[x, 0, 0.14]} scale={0.95} poweredOn={poweredOn} rgb={/\b(rgb|argb|drgb)\b/i.test(component.name)} />)}
        </group>
        {[0, 0.12].map(x => <Line key={x} points={[
          [mounts.aioPump[0] + 0.2 + x, mounts.aioPump[1], mounts.aioPump[2] + 0.12],
          [0.8 + x, 0.9, 0.2], [0.9 + x, 1.8, 0],
        ]} color="#7d92a6" lineWidth={5} />)}
      </group>;
    case "storage":
      return <group position={mounts.storage}>
        <Block size={[0.78, 0.22, 0.09]} color="#13191e" />
        <Block position={[0, 0, 0.06]} size={[0.65, 0.14, 0.035]} color="#c6cbd3" />
      </group>;
    case "case-fan":
      return <group position={[0, 1.94, 0]} rotation={[Math.PI / 2, 0, 0]}>
        {(/3[- ]pack|5[- ]pack/i.test(component.name) ? [-0.85, 0, 0.85] : [0]).map(x => <Fan key={x} position={[x, 0, 0]} scale={0.94} poweredOn={poweredOn} rgb={/\b(rgb|argb|drgb)\b/i.test(component.name)} />)}
      </group>;
    case "rgb-lighting":
      return <RgbStrips mounts={mounts} poweredOn={poweredOn} />;
    case "cable":
      return <group>{Array.from({ length: 5 }, (_, i) => <Line key={i}
        points={[[mounts.boardPosition[0] + 0.95 * mounts.boardScale[0] + i * 0.035, mounts.boardPosition[1] + 0.5, -0.3], [1 + i * 0.035, -0.1, 0.2], [0.8 + i * 0.035, -1.4, 0.25], [mounts.psu[0] + 0.5, mounts.psu[1], 0.2]]}
        color={i % 2 ? "#bdd2df" : "#586c83"} lineWidth={3} />)}</group>;
    default: return null;
  }
});
