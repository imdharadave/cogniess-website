"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * WEAKNESS: CTAs were flat rectangles with a scale-on-hover — the same trick
 * every template uses. No sense of physicality or reward.
 * FIX: a magnetic wrapper. The element (and, subtly, its label) is pulled
 * toward the cursor while hovering and springs back on exit. Renders as any
 * element via `as` so links/buttons keep correct semantics + a11y.
 */
export default function MagneticButton({
  as = "a",
  children,
  strength = 0.4,
  className = "",
  ...props
}) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 });

  const Comp = motion[as] ?? motion.a;

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Comp
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={className}
      {...props}
    >
      {children}
    </Comp>
  );
}
