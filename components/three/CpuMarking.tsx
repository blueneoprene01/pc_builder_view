"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

function createMarking(manufacturer: string, name: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.fillStyle = "#babfbe";
  ctx.fillRect(0, 0, 512, 512);
  const sheen = ctx.createLinearGradient(0, 0, 512, 512);
  sheen.addColorStop(0, "#e4e4df");
  sheen.addColorStop(0.5, "#a4aaa9");
  sheen.addColorStop(1, "#d2d6d2");
  ctx.fillStyle = sheen;
  ctx.fillRect(12, 12, 488, 488);
  ctx.fillStyle = "#67716f";
  ctx.font = "bold 42px Arial";
  ctx.fillText(manufacturer.toUpperCase(), 38, 104);
  ctx.font = "bold 28px Arial";
  const words = name.toUpperCase().split(" ");
  const firstLine = words.slice(0, Math.ceil(words.length / 2)).join(" ");
  const secondLine = words.slice(Math.ceil(words.length / 2)).join(" ");
  ctx.fillText(firstLine.slice(0, 25), 38, 276);
  ctx.fillText(secondLine.slice(0, 25), 38, 318);
  ctx.font = "19px Arial";
  ctx.fillText("DESKTOP PROCESSOR", 38, 452);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function CpuMarking({ manufacturer, name }: { manufacturer: string; name: string }) {
  const texture = useMemo(() => createMarking(manufacturer, name), [manufacturer, name]);
  useEffect(() => () => texture.dispose(), [texture]);
  return <mesh position={[0, 0, 0.044]}>
    <planeGeometry args={[0.273, 0.273]} />
    <meshStandardMaterial map={texture} metalness={0.5} roughness={0.38} />
  </mesh>;
}
