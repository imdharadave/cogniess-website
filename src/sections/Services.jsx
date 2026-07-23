"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    n: "01",
    title: "Branding Strategy",
    desc: "Market insight woven into a brand system that gives you a real, defensible competitive advantage.",
    icon: "brand",
  },
  {
    n: "02",
    title: "Mobile App Development",
    desc: "High-performance, scalable iOS & Android apps engineered to grow with your users.",
    icon: "mobile",
  },
  {
    n: "03",
    title: "Web Development",
    desc: "Dynamic, responsive and blazing-fast web experiences engineered for scale.",
    icon: "web",
  },
  {
    n: "04",
    title: "UI/UX Design",
    desc: "User-centric, intuitive interfaces that turn first-time visitors into loyal customers.",
    icon: "uiux",
  },
];

/* Hairline-stroke icons that animate on hover (group-hover). */
function Icon({ name }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  if (name === "brand")
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}>
        <path d="M12 3l2.2 5.2L20 9.3l-4 3.7 1 5.7-5-2.9-5 2.9 1-5.7-4-3.7 5.8-1.1z" className="origin-center transition-transform duration-500 group-hover:rotate-[72deg]" />
      </svg>
    );
  if (name === "mobile")
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}>
        <rect x="7" y="3" width="10" height="18" rx="2.4" />
        <path d="M11 18h2" />
        <path d="M9.5 7.5h5" className="opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </svg>
    );
  if (name === "web")
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}>
        <rect x="3" y="4" width="18" height="15" rx="2.2" />
        <path d="M3 8.5h18" />
        <path d="M9 13l-2 2 2 2M15 13l2 2-2 2" className="transition-transform duration-300 group-hover:translate-x-0.5" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M3.5 9.5h17" />
      <circle cx="6.4" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
      <path d="M9 14l3 3 4-5" className="opacity-0 transition-all duration-500 group-hover:opacity-100" />
    </svg>
  );
}

function Card({ s }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    if (!reduce) {
      ry.set((px - 0.5) * 10);
      rx.set((0.5 - py) * 10);
    }
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-cursor="hover"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="border-gradient group relative h-full rounded-3xl [transform-style:preserve-3d]"
    >
      <div className="relative h-full overflow-hidden rounded-3xl border border-line bg-surface/40 p-8 transition-colors duration-300 group-hover:border-line-strong">
        {/* iris spotlight follows the cursor */}
        <div
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(440px circle at var(--mx) var(--my), rgba(111,107,255,0.16), transparent 60%)",
          }}
        />
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative" style={{ transform: "translateZ(30px)" }}>
          <div className="flex items-center justify-between">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-ink text-iris-soft transition-colors duration-300 group-hover:border-iris/40 group-hover:text-iris">
              <Icon name={s.icon} />
            </span>
            <span className="font-display text-xs font-semibold tracking-[0.2em] text-mist/60">
              {s.n}
            </span>
          </div>
          <h3 className="mt-7 font-display text-2xl font-semibold tracking-tight">
            {s.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">{s.desc}</p>
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-mist transition-colors duration-300 group-hover:text-chalk">
            Learn more
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      gsap.set(track, { x: 0 });

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance() + window.innerHeight * 0.55}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("resize", refresh);

      return () => {
        window.removeEventListener("resize", refresh);
        tween.kill();
      };
    }, section);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden py-28 md:py-32"
    >
      <div className="mx-auto mb-16 flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Services that ship <span className="gradient-text">outcomes</span>
            </>
          }
          className="max-w-xl"
        />
        <Reveal delay={0.1}>
          <p className="text-pretty max-w-sm text-mist md:text-right">
            One partner across strategy, design and engineering — so nothing gets
            lost in translation.
          </p>
        </Reveal>
      </div>

      <div ref={viewportRef} className="mx-auto max-w-6xl overflow-visible px-6">
        <div
          ref={trackRef}
          className={
            reduce
              ? "grid gap-6 sm:grid-cols-2"
              : "flex w-max gap-6 will-change-transform"
          }
        >
          {SERVICES.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 0.06}
              className={reduce ? "" : "w-[min(78vw,24rem)] shrink-0 md:w-[26rem]"}
            >
              <Card s={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
