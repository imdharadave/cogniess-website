"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { EASE } from "@/lib/motion";

const INDUSTRIES = [
  "Healthcare",
  "Real Estate",
  "Automotive",
  "E-Commerce",
  "CRM Development",
  "Social Networking",
  "Arts & Fashion",
  "Entertainment",
  "Hospitality",
  "Advertising & Marketing",
];

/* Interactive tile — hover lifts it, lights an iris hairline and reveals a
   corner marker. Staggered in on scroll. */
function Tile({ label, index }) {
  return (
    <motion.a
      href="#contact"
      data-cursor="hover"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 5) * 0.05, ease: EASE.outQuint }}
      className="group relative flex min-h-[128px] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface/30 p-5 transition-colors duration-300 hover:border-iris/45 hover:bg-surface/70"
    >
      {/* soft iris wash on hover */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-iris/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex items-center justify-between">
        <span className="font-display text-[0.7rem] font-semibold tracking-[0.2em] text-mist/50">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="translate-x-1 text-mist opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-iris-soft group-hover:opacity-100">
          ↗
        </span>
      </div>
      <h3 className="relative font-display text-lg font-medium tracking-tight text-chalk">
        {label}
      </h3>
    </motion.a>
  );
}

export default function Industries() {
  return (
    <section id="industries" className="relative mx-auto max-w-6xl px-6 py-28 md:py-40">
      <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Where we work"
          title={
            <>
              Trusted across <span className="gradient-text">industries</span>
            </>
          }
          className="max-w-xl"
        />
        <p className="max-w-sm text-pretty text-mist md:text-right">
          Deep domain patterns, adapted to your market — from regulated
          healthcare to fast-moving commerce.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {INDUSTRIES.map((label, i) => (
          <Tile key={label} label={label} index={i} />
        ))}
      </div>
    </section>
  );
}
