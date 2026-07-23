"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, animate, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * WEAKNESS: the page popped in cold — the heavy 3D hero could flash/pop while
 * fonts + canvas warmed up, which reads as "unfinished".
 * FIX: a short, branded preloader. A counter races to 100, the wordmark draws
 * in, then the whole curtain lifts on a smooth easing to reveal the hero.
 * Scroll is locked while it's up; it self-dismisses so it never traps users.
 */
export default function Loader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (reduce) return; // reduced-motion users skip the curtain entirely
    document.body.style.overflow = "hidden";
    // setState only ever runs from async animation callbacks (onUpdate /
    // timeout), never synchronously in the effect — satisfies the lint rule
    // and avoids rendering a raw MotionValue as a child (SSR-safe).
    const controls = animate(0, 100, {
      duration: 1.8,
      ease: EASE.outQuint,
      onUpdate: (v) => setPct(Math.round(v)),
      onComplete: () =>
        setTimeout(() => {
          document.body.style.overflow = "";
          setDone(true);
        }, 260),
    });
    return () => {
      controls.stop();
      document.body.style.overflow = "";
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE.inOutQuart }}
        >
          {/* ambient glow behind the mark */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-violet/25 blur-[90px]" />

          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.5em", y: 10 }}
            animate={{ opacity: 1, letterSpacing: "0.18em", y: 0 }}
            transition={{ duration: 1, ease: EASE.outExpo }}
            className="font-display text-2xl font-bold uppercase gradient-text"
          >
            Cogneiss
          </motion.span>

          <div className="relative mt-6 h-px w-56 overflow-hidden bg-white/10">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan via-indigo to-violet"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.8, ease: EASE.outQuint }}
            />
          </div>

          <div className="mt-4 font-display text-xs tabular-nums tracking-widest text-mist">
            {pct}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
