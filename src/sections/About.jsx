"use client";

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";

/* Numeric stats drive the count-up; text stays truthful to existing copy. */
const STATS = [
  { to: 10, suffix: "+", decimals: 0, label: "Industries served" },
  { to: 4, suffix: "", decimals: 0, label: "Core capabilities" },
  { to: 30, suffix: " min", decimals: 0, label: "Free consultation" },
  { to: 1, suffix: " day", decimals: 0, label: "Typical reply time" },
];

const PRINCIPLES = [
  {
    k: "01",
    title: "AI-first delivery",
    desc: "Generative AI, Big Data and NLP are wired into how we design and build — not bolted on at the end.",
  },
  {
    k: "02",
    title: "One team, end to end",
    desc: "Strategy, design and engineering under one roof, so nothing is lost in translation between hands.",
  },
  {
    k: "03",
    title: "Measured on outcomes",
    desc: "We obsess over customer satisfaction and business performance — not just pixels on a screen.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28 md:py-40">
      <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Editorial statement */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Who we are"
            title={
              <>
                A studio building the{" "}
                <span className="gradient-text">intelligent web</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-md text-pretty text-lg leading-relaxed text-mist">
              Cogneiss Systems is a digital product studio. We blend generative
              AI with sharp design and solid engineering to ship websites, apps
              and brands that move businesses forward.
            </p>
          </Reveal>
        </div>

        {/* Stacking principles — each card pins near the top, then the next
            scrolls up and stacks in front of it (its header peeks above). Pure
            CSS sticky so it stays glued to the Lenis smooth-scroll timeline. */}
        <div className="relative space-y-10">
          {PRINCIPLES.map((p, i) => (
            <div
              key={p.k}
              className="lg:sticky"
              style={{ top: `calc(7rem + ${i * 2.75}rem)`, zIndex: i + 1 }}
            >
              <Reveal delay={i * 0.08}>
                <div className="group rounded-3xl border border-line bg-surface p-7 shadow-2xl shadow-black/50 transition-colors duration-300 hover:border-line-strong md:p-8">
                  <span className="font-display text-xs font-semibold tracking-[0.2em] text-iris-soft">
                    {p.k}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-[1.7rem]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-pretty text-mist">{p.desc}</p>
                </div>
              </Reveal>
            </div>
          ))}
          {/* Runway: gives the last card room to pin so the full 01→02→03
              stack holds together before releasing into the stats band. */}
          <div aria-hidden className="hidden lg:block lg:h-[35vh]" />
        </div>
      </div>

      {/* Stats band with animated counters, split by hairlines */}
      <div className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="h-full bg-ink p-7 transition-colors duration-300 hover:bg-surface md:p-8">
              <div className="font-display text-4xl font-semibold tracking-tight text-chalk md:text-5xl">
                <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} />
              </div>
              <div className="mt-2 text-sm text-mist">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
