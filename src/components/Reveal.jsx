"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Scroll-into-view reveal. Wrap any block to fade + rise (+ subtly un-blur) in.
 * WEAKNESS: the old reveal only faded + rose — fine, but a touch generic.
 * FIX: add a small blur-to-sharp so content "focuses" into place, and drive it
 * from the shared easing so every section shares one motion signature.
 * Usage: <Reveal delay={0.1}><h2>…</h2></Reveal>
 */
export default function Reveal({
  children,
  delay = 0,
  y = 30,
  className = "",
  once = true,
}) {
  return (
    <motion.div
      className={`will-reveal ${className}`}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: EASE.outQuint }}
    >
      {children}
    </motion.div>
  );
}
