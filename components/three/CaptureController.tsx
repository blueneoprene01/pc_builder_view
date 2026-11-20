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
      try {
        gl.setPixelRatio(1);
        gl.setSize(3840, 2160, false);
        perspective.aspect = 3840 / 2160;
        perspective.updateProjectionMatrix();
        scene.background = new Color("#080c12");
        gl.render(scene, camera);
        const url = gl.domElement.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = url;
        link.download = "formfactor-build-4k.png";
        link.click();
        window.dispatchEvent(new CustomEvent("capture-result", { detail: "4K image downloaded." }));
      } catch {
        window.dispatchEvent(new CustomEvent("capture-result", { detail: "4K capture unavailable on this device." }));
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
