"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";
import { EASE } from "@/lib/motion";

const SOCIALS = ["Instagram", "Twitter", "LinkedIn", "YouTube"];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // Wire this to your API / email service later.
    setSent(true);
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 pb-28 pt-4 md:pb-40">
      <div className="border-gradient rounded-[2rem]">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface/40 p-8 md:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-iris/20 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-mint/10 blur-[120px]" />

          <div className="relative grid gap-12 md:grid-cols-2">
            <div>
              <Reveal>
                <p className="mb-4 flex items-center gap-3 eyebrow text-iris-soft">
                  <span className="h-px w-8 bg-gradient-to-r from-iris to-transparent" />
                  Let&apos;s talk
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-balance font-display text-4xl font-semibold leading-[1.06] tracking-[-0.02em] md:text-5xl">
                  Schedule a <span className="gradient-text">free call</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-md text-pretty text-mist">
                  Book a no-obligation, 30-minute consultation. Tell us what
                  you&apos;re building and we&apos;ll show you how AI can
                  accelerate it.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap gap-3">
                  {SOCIALS.map((s) => (
                    <a
                      key={s}
                      href="#"
                      data-cursor="hover"
                      className="rounded-full border border-line px-4 py-2 text-sm text-mist transition-colors hover:border-iris/50 hover:bg-white/5 hover:text-chalk"
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE.outQuint }}
                  role="status"
                  aria-live="polite"
                  className="glass grid h-full place-items-center rounded-2xl p-10 text-center"
                >
                  <div>
                    <div className="glow-iris mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-iris to-iris-soft text-2xl text-white">
                      ✓
                    </div>
                    <h3 className="font-display text-xl font-semibold">Thanks!</h3>
                    <p className="mt-2 text-sm text-mist">
                      We&apos;ll be in touch within one business day.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                  <Field label="Name" name="name" placeholder="Your name" autoComplete="name" />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm text-mist">
                      Project
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your idea…"
                      data-cursor="hover"
                      className="w-full resize-none rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-mist/60 focus:border-iris"
                    />
                  </div>
                  <MagneticButton
                    as="button"
                    type="submit"
                    strength={0.2}
                    data-cursor="hover"
                    className="glow-iris mt-2 rounded-xl bg-iris px-6 py-3.5 text-sm font-semibold text-white"
                  >
                    Book my call →
                  </MagneticButton>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder, autoComplete }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm text-mist">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        autoComplete={autoComplete}
        data-cursor="hover"
        className="w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-mist/60 focus:border-iris"
      />
    </div>
  );
}
