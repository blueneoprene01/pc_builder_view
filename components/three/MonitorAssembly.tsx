"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";
import { useBuildStore } from "@/store/use-build-store";
import { useSceneStore } from "@/store/use-scene-store";
import { getBuildReadiness } from "@/lib/compatibility/build-readiness";
import { Block } from "./InstalledParts";
import { HardwareLabel } from "./HardwareLabel";

function makeScreen(name: string, panel: string, refresh: number, poweredOn: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = 1536;
  canvas.height = 864;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.fillStyle = poweredOn ? "#081721" : "#05090c";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (poweredOn) {
    const glow = ctx.createRadialGradient(880, 330, 60, 790, 420, 1000);
    glow.addColorStop(0, "#3a807f");
    glow.addColorStop(0.4, "#183c56");
    glow.addColorStop(1, "#07121b");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#b4e9e4";
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.ellipse(790, 430, 180 + i * 52, 90 + i * 37, -0.35, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#f1fbfb";
    ctx.font = "600 70px Arial";
    ctx.fillText("FORMFACTOR", 74, 118);
    ctx.font = "30px Arial";
    ctx.fillStyle = "#b7d5d6";
    ctx.fillText("SYSTEM ONLINE", 80, 700);
    ctx.fillText(`${panel.toUpperCase()}  /  ${refresh} HZ`, 80, 748);
    ctx.font = "22px Arial";
    ctx.fillStyle = "#a0bbbd";
    ctx.fillText(name.toUpperCase().slice(0, 42), 80, 814);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function MonitorAssembly() {
  const components = useBuildStore(state => state.components);
  const focused = useSceneStore(state => state.focusCategory);
  const poweredOn = useSceneStore(state => state.poweredOn) && getBuildReadiness(components).ready;
  const monitor = components.find(item => item.category === "monitor");
  const name = monitor?.name ?? "";
  const panel = monitor?.display?.panelType ?? "LCD";
  const refresh = monitor?.display?.refreshRateHz ?? 60;
  const texture = useMemo(() => makeScreen(name, panel, refresh, poweredOn), [name, panel, refresh, poweredOn]);
  useEffect(() => () => texture.dispose(), [texture]);
  if (!monitor || (focused && focused !== "monitor")) return null;

  const mmToScene = 4.36 / 470;
  const width = monitor.dimensionsMm.width * mmToScene;
  const screenHeight = (monitor.display?.diagonalInches ?? 27) * 25.4 * 9 / Math.sqrt(16 * 16 + 9 * 9) * mmToScene;
  const height = screenHeight + 0.13;
  const totalHeight = monitor.dimensionsMm.height * mmToScene;
  const centerY = -2.53 + totalHeight - height / 2;
  const standHeight = Math.max(0.45, centerY - height / 2 + 2.48);
  const baseDepth = monitor.dimensionsMm.depth * mmToScene;
  const x = -1.82 - width / 2;
  return <group position={[x, 0, 0.3]}>
    <Block position={[0, centerY, -0.055]} size={[width, height, 0.14]} color="#151b23" roughness={0.32} />
    <mesh position={[0, centerY, 0.029]} castShadow>
      <planeGeometry args={[width - 0.1, height - 0.12]} />
      <meshStandardMaterial map={texture} emissive="#ffffff" emissiveMap={texture} emissiveIntensity={poweredOn ? 0.7 : 0} roughness={poweredOn ? 0.26 : 0.12} metalness={0.08} />
    </mesh>
    <Block position={[0, centerY - height / 2 + 0.027, 0.03]} size={[width, 0.057, 0.035]} color="#252d36" />
    <HardwareLabel manufacturer={monitor.manufacturer} name={monitor.name}
      position={[0, centerY - height / 2 + 0.027, 0.049]} size={[1.05, 0.046]} />
    <Block position={[0, -2.48 + standHeight / 2, -0.18]} size={[0.18, standHeight, 0.16]} color="#454c56" />
    <Block position={[0, -2.49, 0]} size={[Math.min(2.15, width * 0.43), 0.065, baseDepth]} color="#333c45" />
    <Block position={[0, centerY, -0.16]} size={[Math.min(1.4, width * 0.34), 0.45, 0.085]} color="#2b333d" />
    {Array.from({ length: 18 }, (_, index) => <Block key={index}
      position={[-0.7 + index * (1.4 / 17), centerY + 0.26, -0.207]}
      size={[0.035, 0.015, 0.01]} color="#657078" />)}
    {[-0.38, -0.15, 0.08].map((port, index) => <Block key={index}
      position={[port, centerY - height / 2 + 0.13, -0.2]}
      size={[0.12, 0.085, 0.018]} color="#05090d" />)}
    <mesh position={[width / 2 - 0.11, centerY - height / 2 + 0.027, 0.06]}>
      <sphereGeometry args={[0.018, 12, 8]} />
      <meshStandardMaterial color={poweredOn ? "#9deedb" : "#5b6972"} emissive="#80ffe4" emissiveIntensity={poweredOn ? 2 : 0} />
    </mesh>
    {poweredOn ? <pointLight position={[0, centerY, 0.45]} color="#83d5d9" intensity={3} distance={5} /> : null}
  </group>;
}
