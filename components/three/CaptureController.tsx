"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { Color, PerspectiveCamera, Vector2 } from "three";

export function CaptureController() {
  const { gl, scene, camera, invalidate } = useThree();
  useEffect(() => {
    const capture = () => {
      const size = gl.getSize(new Vector2());
      const dpr = gl.getPixelRatio();
      const background = scene.background;
      const perspective = camera as PerspectiveCamera;
      const aspect = perspective.aspect;
      const context = gl.getContext();
      const maxSize = Math.min(
        Number(context.getParameter(context.MAX_RENDERBUFFER_SIZE)),
        Number(context.getParameter(context.MAX_TEXTURE_SIZE)),
      );
      const width = maxSize >= 3840 ? 3840 : maxSize >= 2560 ? 2560 : Math.min(1920, maxSize);
      const height = Math.round(width * 9 / 16);
      try {
        gl.setPixelRatio(1);
        gl.setSize(width, height, false);
        perspective.aspect = width / height;
        perspective.updateProjectionMatrix();
        scene.background = new Color("#080c12");
        gl.render(scene, camera);
        const url = gl.domElement.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = url;
        link.download = `formfactor-build-${width}x${height}.png`;
        link.click();
        window.dispatchEvent(new CustomEvent("capture-result", { detail: `${width} × ${height} image downloaded.` }));
      } catch {
        window.dispatchEvent(new CustomEvent("capture-result", { detail: "High-resolution capture is unavailable on this device." }));
      } finally {
        scene.background = background;
        gl.setPixelRatio(dpr);
        gl.setSize(size.x, size.y, false);
        perspective.aspect = aspect;
        perspective.updateProjectionMatrix();
        invalidate();
      }
    };
    window.addEventListener("capture-build", capture);
    return () => window.removeEventListener("capture-build", capture);
  }, [camera, gl, invalidate, scene]);
  return null;
}
