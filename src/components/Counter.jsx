"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Counts from 0 → `to` the first time it scrolls into view. setState only fires
 * from animate()'s async onUpdate callback (never synchronously in the effect),
 * matching the project's no-setState-in-effect rule. Reduced-motion users get
 * the final value immediately.
 */
export default function Counter({
  to,
  from = 0,
  duration = 1.6,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!inView) return;
    // Always drive through animate() so setState only fires from its async
    // onUpdate callback (never synchronously in the effect). Reduced-motion
    // users snap to the final value via a zero-duration tween.
    const controls = animate(from, to, {
      duration: reduce ? 0 : duration,
      ease: EASE.outExpo,
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, reduce, to, from, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
