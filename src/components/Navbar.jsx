"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";
import MagneticButton from "@/components/MagneticButton";
import Logo from "@/components/Logo";
import { EASE } from "@/lib/motion";
import { scrollToSection } from "@/lib/lenis";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  // REBUILD: scroll condenses the capsule (glass + tighter width) and a
  // scroll-spy lights the current section. setState only ever fires from the
  // async scroll listener / rAF — never synchronously in the effect body,
  // matching the project's no-setState-in-effect rule.
  useEffect(() => {
    const read = () => {
      setScrolled(window.scrollY > 24);
      // Once past the pinned hero, the floating dock owns section nav — fade
      // these links out to avoid a duplicate navigation.
      const mid = window.innerHeight * 0.35;
      let current = LINKS[0].href;
      for (const l of LINKS) {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top <= mid) current = l.href;
      }
      setActive(current);
    };
    const raf = requestAnimationFrame(read); // async initial read
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[900] flex justify-center px-4 pt-4">
      <motion.nav
        initial={false}
        animate={{
          maxWidth: scrolled ? 880 : 1120,
          paddingTop: scrolled ? 8 : 12,
          paddingBottom: scrolled ? 8 : 12,
        }}
        transition={{ duration: 0.6, ease: EASE.outExpo }}
        className={`flex w-full items-center justify-between rounded-2xl px-3 sm:px-4 ${
          scrolled
            ? "glass shadow-lg shadow-black/30"
            : "border border-transparent bg-transparent"
        }`}
      >
        <a
          href="#home"
          data-cursor="hover"
          aria-label="Cogneiss — home"
          className="shrink-0 rounded-lg px-1 py-0.5"
        >
          <Logo />
        </a>

        <ul
          className="hidden items-center gap-0.5 lg:flex"
        >
          {LINKS.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href} className="relative">
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(l.href);
                  }}
                  data-cursor="hover"
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block px-3.5 py-2 text-[0.82rem] font-medium tracking-tight transition-colors ${
                    isActive ? "text-chalk" : "text-mist hover:text-chalk"
                  }`}
                >
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-x-3.5 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-iris-soft to-transparent"
                    >
                      <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris shadow-[0_0_8px_1px_var(--color-iris)]" />
                    </motion.span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[0.7rem] text-mist xl:inline-flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
            </span>
            Available for projects
          </span>

          <ThemeToggle />

          <MagneticButton
            href="#contact"
            data-cursor="hover"
            className="hidden rounded-xl border border-iris/40 bg-iris/10 px-4 py-2 text-sm font-semibold text-chalk shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-colors hover:bg-iris/20 lg:inline-block"
          >
            Book a call
          </MagneticButton>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 lg:hidden"
            data-cursor="hover"
          >
            <span className={`h-0.5 w-6 bg-chalk transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-chalk transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-chalk transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE.outQuint }}
            className="glass-strong absolute inset-x-4 top-20 rounded-2xl p-3 lg:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, ease: EASE.outQuint }}
                >
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      scrollToSection(l.href);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 hover:bg-white/5 hover:text-chalk ${
                      active === l.href ? "text-chalk" : "text-mist"
                    }`}
                  >
                    {l.label}
                    {active === l.href && (
                      <span className="h-1.5 w-1.5 rounded-full bg-iris" />
                    )}
                  </a>
                </motion.li>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl border border-iris/40 bg-iris/15 px-4 py-3 text-center font-semibold text-chalk"
              >
                Book a call
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
