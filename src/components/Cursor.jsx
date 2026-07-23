"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useClient";

/**
 * WEAKNESS: the original custom cursor was a dot + ring only — functional but
 * not "premium". It also had no ambient light, so hovering felt inert.
 * FIX: keep the trailing dot + magnetic ring, and add a large, soft, blend-mode
 * GLOW that follows the pointer. It lifts whatever is beneath it, giving the
 * page a sense of dynamic, torch-lit depth. Fine-pointer devices only.
 */
export default function Cursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const glowRef = useRef(null);

  // 1. Decide whether the custom cursor should run at all (no setState-in-effect).
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const enabled = fine && !reduce;

  // Toggle the body class as a pure side-effect (no state).
  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("custom-cursor");
    return () => document.body.classList.remove("custom-cursor");
  }, [enabled]);

  // 2. Once enabled AND the elements are mounted, wire up the animation.
  useEffect(() => {
    if (!enabled) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const glow = glowRef.current;
    if (!ring || !dot || !glow) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let gx = mx;
    let gy = my;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    };

    const isInteractive = (el) =>
      el?.closest?.("a, button, [data-cursor='hover'], input, textarea");

    const onOver = (e) => {
      const active = !!isInteractive(e.target);
      ring.classList.toggle("cursor-grow", active);
      glow.style.opacity = active ? "0.9" : "0.55";
    };

    let frame;
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      gx += (mx - gx) * 0.08;
      gy += (my - gy) * 0.08;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Ambient pointer glow — dynamic lighting for the whole page */}
      <div
        ref={glowRef}
        className="pointer-events-none fixed left-0 top-0 z-[40] h-[420px] w-[420px] -ml-[210px] -mt-[210px] rounded-full opacity-55 mix-blend-screen blur-[40px]"
        style={{
          background:
            "radial-gradient(circle, rgba(111,107,255,0.34), rgba(58,232,200,0.10) 45%, transparent 70%)",
          transition: "opacity 0.3s ease",
        }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-1 -mt-1 h-2 w-2 rounded-full bg-iris-soft mix-blend-difference"
      />
      <div
        ref={ringRef}
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[9998] -ml-5 -mt-5 h-10 w-10 rounded-full border border-chalk/50 transition-[width,height,margin,background] duration-200 mix-blend-difference"
      />
      <style>{`
        .cursor-ring.cursor-grow {
          width: 4rem; height: 4rem;
          margin-left: -2rem; margin-top: -2rem;
          background: rgba(255,255,255,0.12);
          border-color: transparent;
        }
      `}</style>
    </>
  );
}
