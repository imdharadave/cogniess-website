"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Tracks the pointer as a normalised (-1..1) vector and returns spring-smoothed
 * motion values. Shared by the floating shapes and any parallax layer so the
 * whole hero reacts to the mouse as one coherent depth field.
 */
export default function useMouseParallax(stiffness = 60, damping = 20) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness, damping });
  const sy = useSpring(y, { stiffness, damping });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1);
      y.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y, reduce]);

  return { x: sx, y: sy };
}
