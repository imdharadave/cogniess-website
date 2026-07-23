"use client";

import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Counter from "@/components/Counter";

const OLD_WAY = [
  "Design and engineering siloed across vendors",
  "AI bolted on as an afterthought",
  "Templates restyled to look bespoke",
  "Handoffs where context and quality leak",
];

const COGNEISS_WAY = [
  "One team from strategy to launch",
  "Generative AI wired into the core",
  "Every screen custom-designed for you",
  "Measured on customer + business outcomes",
];

/* Honest, offer-based figures framed as commitments — not client results. */
const METRICS = [
  { to: 1, suffix: "", label: "Dedicated team, end to end" },
  { to: 30, suffix: " min", label: "Free consultation to start" },
  { to: 10, suffix: "+", label: "Industries shipped in" },
];

function Check({ ok }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[0.7rem] ${
        ok
          ? "border-iris/50 bg-iris/15 text-iris-soft"
          : "border-line-strong text-mist/60"
      }`}
    >
      {ok ? "✓" : "✕"}
    </span>
  );
}

export default function WhyCogneiss() {
  return (
    <section id="why" className="relative mx-auto max-w-6xl px-6 py-28 md:py-40">
      <SectionHeading
        eyebrow="Why Cogneiss"
        title={
          <>
            The difference is in the{" "}
            <span className="gradient-text">engineering</span>
          </>
        }
        align="center"
        lede="Most studios restyle templates and stitch vendors together. We build custom, AI-native products as one team."
        className="mb-16"
      />

      {/* Comparison blocks */}
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-line bg-surface/20 p-8">
            <span className="eyebrow">The typical way</span>
            <ul className="mt-6 space-y-4">
              {OLD_WAY.map((t) => (
                <li key={t} className="flex gap-3 text-mist">
                  <Check ok={false} />
                  <span className="text-pretty">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="border-gradient h-full rounded-3xl">
            <div className="glass-strong h-full rounded-3xl p-8">
              <span className="eyebrow text-iris-soft">With Cogneiss</span>
              <ul className="mt-6 space-y-4">
                {COGNEISS_WAY.map((t) => (
                  <li key={t} className="flex gap-3 text-chalk">
                    <Check ok />
                    <span className="text-pretty">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Animated commitment metrics */}
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {METRICS.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.08}>
            <div className="rounded-3xl border border-line bg-surface/20 p-8 text-center">
              <div className="font-display text-5xl font-semibold tracking-tight gradient-text">
                <Counter to={m.to} suffix={m.suffix} />
              </div>
              <div className="mt-3 text-sm text-mist">{m.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
