"use client";

import { motion, useTransform } from "framer-motion";
import useMouseParallax from "@/hooks/useMouseParallax";

/**
 * Thin, glassy geometric outlines (ring, triangle, square, blurred orbs) that
 * float on a loop AND drift with the mouse at varied depths — cheap DOM/CSS
 * that reads as layered motion design. Restored to the current iris/mint
 * palette. Purely decorative hero atmosphere.
 */

const SHAPES = [
  { type: "ring", top: "18%", left: "10%", size: 120, depth: 34, dur: 9 },
  { type: "triangle", top: "68%", left: "14%", size: 84, depth: 22, dur: 11 },
  { type: "square", top: "24%", left: "82%", size: 96, depth: 46, dur: 10 },
  { type: "ring", top: "72%", left: "86%", size: 64, depth: 28, dur: 12 },
  { type: "orb", top: "44%", left: "6%", size: 10, depth: 60, dur: 7 },
  { type: "orb", top: "34%", left: "92%", size: 8, depth: 70, dur: 8 },
];

function Shape({ type, size }) {
  if (type === "orb") {
    return (
      <div
        style={{ width: size, height: size }}
        className="rounded-full bg-mint shadow-[0_0_20px_6px] shadow-mint/50"
      />
    );
  }
  if (type === "triangle") {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <path
          d="M50 8 L92 86 L8 86 Z"
          stroke="url(#fs-grad)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="fs-grad" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0" stopColor="#3ae8c8" />
            <stop offset="1" stopColor="#6f6bff" />
          </linearGradient>
        </defs>
      </svg>
    );
  }
  if (type === "square") {
    return (
      <div
        style={{ width: size, height: size }}
        className="rounded-2xl border border-white/15 [transform:rotate(12deg)] backdrop-blur-sm"
      />
    );
  }
  // ring
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full border border-iris/40"
    />
  );
}

function FloatingShape({ shape }) {
  const { x, y } = useMouseParallax();
  const tx = useTransform(x, [-1, 1], [-shape.depth, shape.depth]);
  const ty = useTransform(y, [-1, 1], [-shape.depth, shape.depth]);

  return (
    <motion.div
      className="absolute"
      style={{ top: shape.top, left: shape.left, x: tx, y: ty }}
    >
      <div style={{ animation: `float-slow ${shape.dur}s ease-in-out infinite` }}>
        <Shape type={shape.type} size={shape.size} />
      </div>
    </motion.div>
  );
}

export default function FloatingShapes({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {SHAPES.map((s, i) => (
        <FloatingShape key={i} shape={s} />
      ))}
    </div>
  );
}
