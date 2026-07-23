"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { EASE } from "@/lib/motion";

/**
 * First quote is real; the rest are SAMPLE placeholders (badged) for layout.
 * Replace with real testimonials before launch.
 */
const QUOTES = [
  {
    quote:
      "Very talented team — responsive and an extremely helpful developer throughout the whole build.",
    name: "Colin M.",
    org: "Loogaroo",
    sample: false,
  },
  {
    quote:
      "They treated our launch like their own product. The AI features landed exactly as promised.",
    name: "A. Rahman",
    org: "Proptech startup",
    sample: true,
  },
  {
    quote:
      "Design, engineering and strategy from one team — the difference in speed and polish was obvious.",
    name: "J. Okafor",
    org: "Retail brand",
    sample: true,
  },
];

export default function Testimonial() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance (paused on hover / for reduced-motion). setState only fires
  // from the async interval — never synchronously in the effect body.
  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % QUOTES.length), 5200);
    return () => clearInterval(id);
  }, [reduce, paused]);

  const t = QUOTES[i];

  return (
    <section id="testimonials" className="relative mx-auto max-w-4xl px-6 py-28 md:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris/15 blur-[130px]" />

      <SectionHeading
        eyebrow="What clients say"
        title={
          <>
            Trusted by teams who <span className="gradient-text">ship</span>
          </>
        }
        align="center"
        className="mb-14"
      />

      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="border-gradient relative rounded-[2rem]"
      >
        <div className="glass-strong relative min-h-[300px] overflow-hidden rounded-[2rem] px-8 py-14 md:px-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-8 top-2 select-none font-display text-8xl leading-none gradient-text opacity-30"
          >
            &ldquo;
          </span>

          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease: EASE.outQuint }}
              className="relative text-center"
            >
              <div className="mb-6 flex items-center justify-center gap-1 text-mint">
                {Array.from({ length: 5 }).map((_, s) => (
                  <span key={s} aria-hidden="true">★</span>
                ))}
                <span className="sr-only">Rated 5 out of 5</span>
              </div>

              <blockquote className="text-balance mx-auto max-w-2xl font-display text-2xl font-medium leading-snug md:text-3xl">
                {t.quote}
              </blockquote>

              <figcaption className="mt-8 flex items-center justify-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-iris to-iris-soft font-display font-bold text-white">
                  {t.name.charAt(0)}
                </span>
                <div className="text-left">
                  <div className="flex items-center gap-2 font-semibold">
                    {t.name}
                    {t.sample && (
                      <span className="rounded-full border border-line px-2 py-0.5 text-[0.6rem] uppercase tracking-wider text-mist/70">
                        Sample
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-mist">{t.org}</div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>

      {/* Manual controls */}
      <div className="mt-8 flex items-center justify-center gap-2.5">
        {QUOTES.map((q, idx) => (
          <button
            key={q.name}
            onClick={() => setI(idx)}
            data-cursor="hover"
            aria-label={`Show testimonial ${idx + 1}`}
            aria-current={idx === i ? "true" : undefined}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === i ? "w-7 bg-iris" : "w-1.5 bg-line-strong hover:bg-mist"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
