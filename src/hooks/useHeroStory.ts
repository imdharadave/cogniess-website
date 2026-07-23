"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getCornerPose, lerp, setSceneTarget } from "@/lib/sceneState";

/**
 * Drives the Hero's DOM story and hands the shared 3D core its scroll target.
 *
 *  • Intro reveal — the copy staggers in *after* the AI Core has assembled
 *    (glow → nodes → connect → energy → core), so text & buttons arrive last.
 *  • Pinned scroll — the section pins; the copy fades/blurs out while the core
 *    glides to the upper-left corner (written to sceneState; the R3F frame loop
 *    damps toward it). CTA later brings the core back to centre.
 *
 * Returns the refs the Hero attaches to its <section>, copy wrapper and hint.
 */
export function useHeroStory() {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = section.current;
    const copyEl = copy.current;
    if (!el || !copyEl) return;

    const ctx = gsap.context(() => {
      const children = Array.from(copyEl.children);

      // Entrance — GSAP stagger in after the loader curtain lifts.
      gsap.set(children, { opacity: 0, y: 26, filter: "blur(6px)" });
      gsap.to(children, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        delay: reduce ? 0 : 0.35,
      });

      setSceneTarget({ x: 0, y: 0, scale: 1, glow: 1 });

      if (reduce) return;

      // Move the core while the real hero height scrolls out of view. Unlike
      // a pinned timeline, this does not add an empty scroll area.
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const corner = getCornerPose();
          setSceneTarget({
            x: lerp(0, corner.x, progress),
            y: lerp(0, corner.y, progress),
            scale: lerp(1, corner.scale, progress),
            glow: lerp(1, corner.glow, progress),
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return { section, copy, hint };
}
