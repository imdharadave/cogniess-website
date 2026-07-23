"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Shared premium card behaviour: subtle cursor-driven 3D tilt + an iris
 * spotlight that tracks the pointer, with a hover lift. Reduced-motion users
 * get none of the tilt. Renders as any element via `as` (e.g. "a") so link
 * semantics + a11y are preserved. Callers own the card's surface/border so each
 * section keeps its own look — this only layers the interaction on top.
 */
export default function TiltCard({
  as = "div",
  max = 8,
  lift = 6,
  spotlight = true,
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    ry.set((px - 0.5) * max);
    rx.set((0.5 - py) * max);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const Comp = motion[as] ?? motion.div;

  return (
    <Comp
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      whileHover={reduce ? undefined : { y: -lift }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group relative [transform-style:preserve-3d] ${className}`}
      {...props}
    >
      {spotlight && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px z-[1] rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(440px circle at var(--mx) var(--my), rgba(111,107,255,0.15), transparent 60%)",
          }}
        />
      )}
      {children}
    </Comp>
  );
}
