"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { memo, useEffect } from "react";

const INTERACTIVE_SELECTOR = "a, button, input, select, [role='button']";

function CustomCursorComponent() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const scale = useMotionValue(1);
  const ringX = useSpring(x, { stiffness: 520, damping: 38, mass: 0.32 });
  const ringY = useSpring(y, { stiffness: 520, damping: 38, mass: 0.32 });
  const ringScale = useSpring(scale, { stiffness: 420, damping: 28, mass: 0.28 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    document.documentElement.classList.add("custom-cursor-ready");

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      opacity.set(1);
    };
    const over = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      scale.set(target?.closest(INTERACTIVE_SELECTOR) ? 1.65 : 1);
    };
    const down = () => scale.set(0.74);
    const up = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      scale.set(target?.closest(INTERACTIVE_SELECTOR) ? 1.65 : 1);
    };
    const hide = () => opacity.set(0);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", hide);
      document.documentElement.classList.remove("custom-cursor-ready");
    };
  }, [opacity, scale, x, y]);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <motion.span className="custom-cursor-ring" style={{ x: ringX, y: ringY, opacity, scale: ringScale }} />
      <motion.span className="custom-cursor-dot" style={{ x, y, opacity }} />
    </div>
  );
}

export const CustomCursor = memo(CustomCursorComponent);
