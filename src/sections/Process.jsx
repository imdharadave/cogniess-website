"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const STEPS = [
  {
    k: "Discover",
    title: "Understand the real problem",
    desc: "We map users, market and constraints so every decision downstream is grounded in evidence — not assumption.",
  },
  {
    k: "Design",
    title: "Craft the experience",
    desc: "Editorial, user-centric interfaces designed around real needs, so every interaction feels effortless and earns trust.",
  },
  {
    k: "Engineer",
    title: "Build with AI at the core",
    desc: "Data and generative AI drive the build — we engineer for conversion, speed and measurable growth.",
  },
  {
    k: "Launch",
    title: "Ship, learn, scale",
    desc: "From production launch onward we validate, iterate and help you scale bold ideas without friction.",
  },
];

function Node({ progress, index, count }) {
  // Light each node as the scroll line reaches it (scroll storytelling).
  const at = count > 1 ? index / (count - 1) : 0;
  const fill = useTransform(progress, [Math.max(0, at - 0.14), at], [0, 1]);
  const scale = useTransform(fill, [0, 1], [0.7, 1.2]);
  const bg = useTransform(fill, [0, 1], ["var(--bg)", "var(--color-iris)"]);
  const shadow = useTransform(
    fill,
    [0, 1],
    ["0 0 0px rgba(111,107,255,0)", "0 0 22px rgba(111,107,255,0.85)"]
  );
  return (
    <motion.span
      style={{ scale, backgroundColor: bg, boxShadow: shadow }}
      className="absolute -left-[33px] top-2 z-10 h-4 w-4 rounded-full border-2 border-iris/70 md:left-1/2 md:-translate-x-1/2"
    />
  );
}

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="relative mx-auto max-w-5xl px-6 py-28 md:py-40">
      <SectionHeading
        eyebrow="How we work"
        title={
          <>
            A process built to{" "}
            <span className="gradient-text">move you forward</span>
          </>
        }
        align="center"
        lede="Four connected stages, one team — from first insight to a product in the world."
        className="mb-24"
      />

      <div ref={ref} className="relative pl-10 md:pl-0">
        {/* timeline track */}
        <div className="absolute left-[7px] top-0 h-full w-px bg-line md:left-1/2 md:-translate-x-1/2">
          <motion.div
            style={{ height }}
            className="w-px bg-gradient-to-b from-iris via-iris-soft to-mint"
          />
        </div>

        <div className="space-y-20 md:space-y-28">
          {STEPS.map((s, i) => (
            <div
              key={s.k}
              className={`relative md:flex md:items-center md:justify-between ${
                i % 2 ? "md:flex-row-reverse" : ""
              }`}
            >
              <Node progress={scrollYProgress} index={i} count={STEPS.length} />

              <div className="md:w-[43%]">
                <Reveal>
                  <div className="group relative overflow-hidden rounded-3xl border border-line bg-surface/30 p-7 transition-colors duration-300 hover:border-line-strong md:p-8">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -top-6 font-display text-8xl font-bold leading-none text-white/[0.03]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-iris-soft">
                      {String(i + 1).padStart(2, "0")} · {s.k}
                    </span>
                    <h3 className="relative mt-3 font-display text-xl font-semibold tracking-tight md:text-2xl">
                      {s.title}
                    </h3>
                    <p className="relative mt-3 text-sm leading-relaxed text-mist">
                      {s.desc}
                    </p>
                  </div>
                </Reveal>
              </div>
              <div className="hidden md:block md:w-[43%]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
