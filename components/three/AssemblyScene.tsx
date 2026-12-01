"use client";

import { memo, useMemo } from "react";
import { useBuildStore } from "@/store/use-build-store";
import { resolveAssemblyMounts } from "@/lib/three/mounting";
import { getBuildReadiness } from "@/lib/compatibility/build-readiness";
import { useSceneStore } from "@/store/use-scene-store";
import { Block, Fan, InstalledPart } from "./InstalledParts";
import { CaseInteriorDetails } from "./CaseInteriorDetails";

export const AssemblyScene = memo(function AssemblyScene() {
  const components = useBuildStore(state => state.components);
  const focused = useSceneStore(state => state.focusCategory);
  const poweredOn = useSceneStore(state => state.poweredOn) && getBuildReadiness(components).ready;
  const pcCase = components.find(item => item.category === "case");
  const motherboard = components.find(item => item.category === "motherboard");
  const dimensions = pcCase?.dimensionsMm;
  // Normalize the assembly to the selected enclosure; these are illustrative models.
  const scale: [number, number, number] = dimensions
    ? [dimensions.depth / 460, dimensions.height / 470, dimensions.width / 250]
    : [1, 1, 1];
  const [caseX, caseY, caseZ] = scale;
  const formFactor = motherboard?.compatibility.motherboardFormFactor ?? null;
  const brightCase = pcCase ? /white|snow|silver/i.test(pcCase.name) : false;
  const caseRgb = pcCase ? /\b(rgb|argb|drgb)\b/i.test(pcCase.name) : false;
  const shell = brightCase ? "#a9b5ba" : "#424e58";
  const mounts = useMemo(
    () => resolveAssemblyMounts(formFactor, [caseX, caseY, caseZ]),
    [formFactor, caseX, caseY, caseZ],
  );
  return <group position={[0, -2.42 + 2.32 * caseY, 0]}>
    <group scale={scale}>
    <Block position={[0, -2.18, 0]} size={[3.15, 0.12, 1.75]} color={shell} />
    <Block position={[0, 2.18, 0]} size={[3.15, 0.1, 1.75]} color={shell} />
    <Block position={[0, 0, -0.85]} size={[3.1, 4.3, 0.06]} color="#18242a" />
    {[-1.5, 1.5].flatMap(x => [-0.78, 0.78].map(z =>
      <Block key={`${x}-${z}`} position={[x, 0, z]} size={[0.085, 4.35, 0.085]} color={shell} />))}
    {[-2.04, 2.04].map(y => <Block key={y} position={[0, y, 0.79]} size={[3, 0.08, 0.09]} color={shell} />)}
    <Block position={[-1.42, 0, 0.8]} size={[0.08, 4.15, 0.09]} color={shell} />
    <Block position={[1.42, 0, 0.8]} size={[0.08, 4.15, 0.09]} color={shell} />
    <Block position={[-0.7, -1.93, -0.66]} size={[1.55, 0.08, 0.1]} color="#202d35" />
    <Block position={[-1.45, -1.61, 0]} size={[0.07, 0.72, 1.45]} color="#26333c" />
    <Block position={[-0.7, -1.19, 0.02]} size={[1.52, 0.035, 1.4]} color={shell} />
    {Array.from({ length: 14 }, (_, i) => <Block key={i} position={[1.55, -1.5 + i * 0.21, 0.04]} size={[0.018, 0.055, 1.28]} color="#82909a" />)}
    {[0, 0.23, 0.46].map(z => <Block key={z} position={[0, 2.242, z - 0.23]} size={[2.65, 0.006, 0.025]} color="#87959d" />)}
    {[-1.2, 1.2].map(x => <Block key={x} position={[x, -2.32, 0]} size={[0.28, 0.18, 1.2]} />)}
    <mesh position={[1.53, 0, 0]} castShadow>
      <boxGeometry args={[0.024, 4.18, 1.52]} />
      <meshPhysicalMaterial color="#d7e8ec" transparent opacity={0.1} roughness={0.045} metalness={0.06} depthWrite={false} clearcoat={1} clearcoatRoughness={0.04} />
    </mesh>
    <mesh position={[0, 0, -0.8]}><boxGeometry args={[3.02, 4.12, 0.015]} /><meshPhysicalMaterial color="#324a52" transparent opacity={0.16} roughness={0.07} metalness={0.15} depthWrite={false} clearcoat={1} /></mesh>
    <mesh position={[0, 1.2, 0.77]}><boxGeometry args={[2.7, 1.65, 0.018]} /><meshPhysicalMaterial color="#a6c9d0" transparent opacity={0.035} roughness={0.05} metalness={0.08} depthWrite={false} clearcoat={1} /></mesh>
    {[-0.92, 0.92].map(y => <Fan key={y} position={[1.42, y, 0]} scale={0.75} poweredOn={poweredOn} rgb={caseRgb} />)}
    <mesh position={[1.54, 1.93, 0.56]}><cylinderGeometry args={[0.045, 0.045, 0.012, 24]} /><meshStandardMaterial color={poweredOn ? "#9ce8d8" : "#72858a"} emissive="#61ebca" emissiveIntensity={poweredOn ? 2 : 0} /></mesh>
    <CaseInteriorDetails lightShell={brightCase} />
    </group>
    {/* The near side is intentionally open, exposing the entire assembly. */}
    {components.filter(item => item.category !== "case" && item.category !== "monitor" && (!focused || focused === "case" || focused === "rgb-lighting" || item.category === focused || item.category === "motherboard")).map(item =>
      <InstalledPart key={item.id} component={item} mounts={mounts} poweredOn={poweredOn} />)}
  </group>;
});
