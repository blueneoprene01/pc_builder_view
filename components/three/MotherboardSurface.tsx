"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

function createCircuitTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.fillStyle = "#102528";
  ctx.fillRect(0, 0, 1024, 1024);
  let seed = 23817;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 240; i++) {
    const x = random() * 1024;
    const y = random() * 1024;
    const length = 25 + random() * 210;
    ctx.strokeStyle = i % 5 === 0 ? "#8d986c" : "#2f6160";
    ctx.globalAlpha = 0.2 + random() * 0.35;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + length * 0.35, y);
    ctx.lineTo(x + length * 0.65, y + (i % 2 ? 18 : -18));
    ctx.lineTo(x + length, y + (i % 2 ? 18 : -18));
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 180; i++) {
    const x = random() * 1024;
    const y = random() * 1024;
    ctx.fillStyle = i % 4 === 0 ? "#a59a6e" : "#3b4b4a";
    ctx.fillRect(x, y, 3 + random() * 12, 2 + random() * 6);
  }
  ctx.strokeStyle = "#74817b";
  ctx.lineWidth = 4;
  ctx.strokeRect(247, 248, 316, 312);
  ctx.strokeStyle = "#abb4a7";
  ctx.lineWidth = 2;
  ctx.strokeRect(275, 275, 260, 256);
  ctx.fillStyle = "#899b93";
  ctx.font = "bold 17px Arial";
  ctx.fillText("ATX  •  SYSTEM BOARD", 46, 966);
  ctx.font = "12px Arial";
  ctx.fillText("CPU SOCKET", 280, 238);
  ctx.fillText("PCI EXPRESS", 155, 700);
  ctx.fillText("M.2 STORAGE", 570, 910);
  ctx.fillText("DIMM  1  2  3  4", 698, 144);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function MotherboardSurface() {
  const texture = useMemo(() => createCircuitTexture(), []);
  useEffect(() => () => texture.dispose(), [texture]);
  return <mesh position={[0, 0, 0.046]}>
    <planeGeometry args={[2.13, 2.63]} />
    <meshStandardMaterial map={texture} roughness={0.72} metalness={0.1} />
  </mesh>;
}
