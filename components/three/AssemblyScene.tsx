"use client";

import { memo } from "react";
import { useBuildStore } from "@/store/use-build-store";
import { Block, InstalledPart } from "./InstalledParts";

export const AssemblyScene = memo(function AssemblyScene() {
  const components = useBuildStore(state => state.components);
  const pcCase = components.find(item => item.category === "case");
  const dimensions = pcCase?.dimensionsMm;
  // Normalize the assembly to the selected enclosure; these are illustrative models.
  const scale: [number, number, number] = dimensions
    ? [dimensions.depth / 460, dimensions.height / 470, dimensions.width / 250]
    : [1, 1, 1];
  return <group scale={scale} position={[0, -0.1, 0]}>
    <Block position={[0, -2.18, 0]} size={[3.15, 0.12, 1.75]} />
    <Block position={[0, 2.18, 0]} size={[3.15, 0.1, 1.75]} />
    <Block position={[0, 0, -0.85]} size={[3.1, 4.3, 0.06]} color="#17202a" />
    {[-1.5, 1.5].flatMap(x => [-0.78, 0.78].map(z =>
      <Block key={`${x}-${z}`} position={[x, 0, z]} size={[0.075, 4.35, 0.075]} color="#697485" />))}
    {[-1.2, 1.2].map(x => <Block key={x} position={[x, -2.32, 0]} size={[0.28, 0.18, 1.2]} />)}
    <mesh position={[1.53, 0, 0]}>
      <boxGeometry args={[0.025, 4.22, 1.55]} />
      <meshPhysicalMaterial color="#b3d3df" transparent opacity={0.12} roughness={0.08} metalness={0.15} depthWrite={false} />
    </mesh>
    {/* The near side is intentionally open, exposing the entire assembly. */}
    {components.filter(item => item.category !== "case").map(item =>
      <InstalledPart key={item.id} category={item.category} />)}
  </group>;
});
