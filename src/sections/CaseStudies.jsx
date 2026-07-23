"use client";

import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import SectionHeading from "@/components/SectionHeading";

/**
 * SAMPLE CONTENT — placeholder case studies for layout/animation only.
 * Replace `CASES` with real projects (and swap the CSS cover art for real
 * imagery via next/image) before launch.
 */
const CASES = [
  {
    tag: "Healthcare · Web + AI",
    title: "Triage assistant that cut intake time",
    result: "Conversational NLP front door for a clinic network.",
    art: "radial-gradient(120% 120% at 20% 10%, rgba(111,107,255,0.55), transparent 55%), radial-gradient(120% 120% at 90% 90%, rgba(58,232,200,0.4), transparent 55%)",
    span: "lg:col-span-2",
  },
  {
    tag: "E-Commerce · Mobile",
    title: "Personalised storefront app",
    result: "Generative recommendations, rebuilt checkout.",
    art: "radial-gradient(120% 120% at 80% 10%, rgba(155,152,255,0.5), transparent 55%), radial-gradient(120% 120% at 10% 90%, rgba(111,107,255,0.35), transparent 60%)",
    span: "",
  },
  {
    tag: "Real Estate · Branding",
    title: "Brand system for a proptech launch",
    result: "Identity, site and design language in six weeks.",
    art: "radial-gradient(120% 120% at 15% 15%, rgba(58,232,200,0.45), transparent 55%), radial-gradient(120% 120% at 95% 80%, rgba(111,107,255,0.4), transparent 55%)",
    span: "",
  },
  {
    tag: "Automotive · UI/UX",
    title: "Configurator for a connected fleet",
    result: "Real-time 3D spec builder with saved quotes.",
    art: "radial-gradient(120% 120% at 90% 20%, rgba(111,107,255,0.5), transparent 55%), radial-gradient(120% 120% at 10% 95%, rgba(58,232,200,0.35), transparent 60%)",
    span: "lg:col-span-2",
  },
];

function CaseCard({ c }) {
  return (
    <Reveal className={c.span}>
      <TiltCard
        as="a"
        href="#contact"
        data-cursor="hover"
        className="flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl border border-line bg-surface/30 p-8 shadow-lg shadow-black/20 transition-colors duration-300 hover:border-line-strong"
      >
        {/* generated cover art — zooms subtly on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ background: c.art }}
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid-fine opacity-40" />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" />

        <div className="relative z-[2]" style={{ transform: "translateZ(28px)" }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/60 px-3 py-1 text-[0.7rem] font-medium tracking-wide text-mist backdrop-blur">
            {c.tag}
          </span>
          <h3 className="mt-4 max-w-md font-display text-2xl font-semibold tracking-tight text-chalk md:text-3xl">
            {c.title}
          </h3>
          <p className="mt-2 max-w-md text-sm text-mist">{c.result}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-iris-soft">
            View case study
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </TiltCard>
    </Reveal>
  );
}

export default function CaseStudies() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-28 md:py-40">
      <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Ideas, shipped as <span className="gradient-text">products</span>
            </>
          }
          className="max-w-xl"
        />
        <p className="max-w-sm text-pretty text-mist md:text-right">
          A look at the kind of work we do across industries.
          <span className="mt-1 block text-xs text-mist/60">
            Sample projects shown for layout — replace with your portfolio.
          </span>
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {CASES.map((c) => (
          <CaseCard key={c.title} c={c} />
        ))}
      </div>
    </section>
  );
}
