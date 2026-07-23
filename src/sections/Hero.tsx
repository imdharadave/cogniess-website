"use client";

import MagneticButton from "@/components/MagneticButton";
import { useHeroStory } from "@/hooks/useHeroStory";

const METRICS = [
  { value: "AI", label: "native systems" },
  { value: "10+", label: "industries" },
  { value: "30m", label: "discovery" },
];

export default function Hero() {
  const { section, copy, hint } = useHeroStory();

  return (
    <section
      id="home"
      ref={section}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden px-6 pb-20 pt-32 sm:pb-24 lg:px-10 lg:pb-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_56%_38%,transparent_0%,rgba(1,2,10,0.1)_32%,rgba(1,2,10,0.74)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/88 via-ink/42 to-ink/18" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink via-ink/72 to-transparent" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-24 -z-10 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent opacity-80 lg:inset-x-10"
      />

      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-end">
        <div ref={copy} className="relative z-10 max-w-5xl">
          <p className="eyebrow mb-6">Cogneiss Systems</p>

          <h1 className="text-balance font-display text-[clamp(3.35rem,9vw,8.4rem)] font-semibold leading-[0.88] tracking-[-0.02em]">
            Intelligence that feels engineered, not improvised.
          </h1>

          <div className="mt-8 grid max-w-3xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="text-pretty text-base leading-7 text-mist sm:text-lg">
              We design and build AI-integrated products, automation systems,
              and web platforms for teams that need sharper software without
              the enterprise drag.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <MagneticButton
                href="#contact"
                data-cursor="hover"
                className="glow-iris inline-flex min-w-44 items-center justify-center rounded-full bg-chalk px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-iris hover:text-white dark:bg-chalk dark:text-ink"
              >
                Start a project
              </MagneticButton>
              <MagneticButton
                href="#services"
                strength={0.25}
                data-cursor="hover"
                className="inline-flex min-w-44 items-center justify-center rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-chalk transition-colors hover:border-iris/60 hover:bg-chalk/5"
              >
                View services
              </MagneticButton>
            </div>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-3 divide-x divide-line border-y border-line py-5">
            {METRICS.map((metric) => (
              <div key={metric.label} className="px-4 first:pl-0 last:pr-0">
                <div className="font-display text-2xl font-semibold tracking-tight text-chalk sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.18em] text-mist">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside
          aria-label="Project focus"
          className="relative z-10 hidden border-l border-line pl-6 text-sm text-mist lg:block"
        >
          <p className="font-display text-lg font-semibold tracking-tight text-chalk">
            Build signal.
          </p>
          <p className="mt-3 leading-6">
            Strategy, design, AI workflows, and production engineering working
            as one delivery system.
          </p>
        </aside>
      </div>

      <div
        ref={hint}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-xs uppercase tracking-[0.24em] text-mist/70 md:block"
      >
        Scroll
      </div>
    </section>
  );
}
