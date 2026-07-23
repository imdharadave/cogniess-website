"use client";

import Reveal from "@/components/Reveal";

/**
 * WEAKNESS: every section hand-rolled its eyebrow + title, so tracking, sizes
 * and rhythm drifted subtly between sections — the page lacked a consistent
 * typographic system.
 * FIX: one heading primitive. Eyebrow (with a short gradient rule), balanced
 * display title, optional lede. `align` handles centered vs left sections.
 */
export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className = "",
}) {
  const centered = align === "center";
  return (
    <div
      className={`${centered ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <p
            className={`mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan ${
              centered ? "justify-center" : ""
            }`}
          >
            <span className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="text-balance font-display text-4xl font-bold leading-[1.08] md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.1}>
          <p
            className={`text-pretty mt-5 text-mist ${
              centered ? "mx-auto max-w-2xl" : "max-w-md"
            }`}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
