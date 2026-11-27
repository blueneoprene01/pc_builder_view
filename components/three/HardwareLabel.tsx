"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

function makeLabel(manufacturer: string, name: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas unavailable");
  context.fillStyle = "#161d23";
  context.fillRect(0, 0, 1024, 256);
  context.fillStyle = "#abc9c9";
  context.fillRect(0, 0, 14, 256);
  context.fillStyle = "#e6f1ef";
  context.font = "bold 64px Arial";
  context.fillText(manufacturer.toUpperCase().slice(0, 18), 46, 104);
  context.fillStyle = "#a6bbbd";
  context.font = "44px Arial";
  context.fillText(name.toUpperCase().slice(0, 35), 46, 190);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function HardwareLabel({ manufacturer, name, position, rotation = [0, 0, 0], size }: {
  manufacturer: string; name: string;
  position: [number, number, number]; rotation?: [number, number, number]; size: [number, number];
}) {
  const texture = useMemo(() => makeLabel(manufacturer, name), [manufacturer, name]);
  useEffect(() => () => texture.dispose(), [texture]);
  return <mesh position={position} rotation={rotation}>
    <planeGeometry args={size} />
    <meshStandardMaterial map={texture} roughness={0.48} metalness={0.05} />
  </mesh>;
}
