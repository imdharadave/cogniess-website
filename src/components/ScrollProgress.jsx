"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * WEAKNESS: nothing told the visitor how far through this long single-page
 * story they were — a missed orientation + polish cue.
 * FIX: a slim gradient progress bar pinned to the very top, spring-smoothed so
 * it glides rather than snaps. Decorative, hence aria-hidden.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[1000] h-[2px] origin-left bg-gradient-to-r from-iris via-iris-soft to-mint"
    />
  );
}
