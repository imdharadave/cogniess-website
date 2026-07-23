"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";
import { setSceneTarget, getCornerPose, lerp } from "@/lib/sceneState";

export default function CTA() {
  const section = useRef(null);

  // As the final CTA approaches, the parked object glides back to centre and
  // scales up — the visual bookend of the page. GSAP ScrollTrigger only.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = section.current;
    if (!el || reduce) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "center center",
      scrub: 1,
      onUpdate: (self) => {
        const p = self.progress;
        const c = getCornerPose();
        setSceneTarget({
          x: lerp(c.x, 0, p),
          y: lerp(c.y, 0, p),
          scale: lerp(c.scale, 1.35, p),
          glow: lerp(c.glow, 1.15, p),
        });
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={section} className="relative px-4 py-16 md:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-line px-6 py-20 text-center md:px-8 md:py-28">
        {/* animated background — drifting aurora + fine grid */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-ink-soft" />
          <div className="absolute inset-0 grid-fine opacity-40" />
          <motion.div
            className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
            style={{
              background:
                "radial-gradient(circle at center, rgba(111,107,255,0.35), transparent 62%)",
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        </div>

        <Reveal>
          <p className="eyebrow mb-6">Ready when you are</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-balance mx-auto max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl md:text-6xl">
            Let&apos;s build something{" "}
            <span className="gradient-text">intelligent</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-pretty mx-auto mt-6 max-w-xl text-mist md:text-lg">
            Book a free 30-minute consultation. Tell us what you&apos;re
            building and we&apos;ll show you how AI can accelerate it.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton
              href="#contact"
              data-cursor="hover"
              className="glow-iris group inline-flex items-center gap-2 rounded-xl bg-iris px-8 py-4 text-sm font-semibold text-white"
            >
              Schedule a free call
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </MagneticButton>
            <MagneticButton
              href="#services"
              strength={0.25}
              data-cursor="hover"
              className="rounded-xl border border-line-strong px-8 py-4 text-sm font-semibold text-chalk transition-colors hover:border-iris/50 hover:bg-white/5"
            >
              Explore services
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
