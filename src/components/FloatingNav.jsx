"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { scrollToSection } from "@/lib/lenis";

const ITEMS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Why Cogneiss", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#work" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function FloatingNav() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("#about");
  const [open, setOpen] = useState(false);

  // Fades in once the About section scrolls into view (stays hidden while the
  // hero is fully visible), and scroll-spies the active section. setState only
  // fires from the async scroll listener / rAF — never synchronously in the
  // effect body.
  useEffect(() => {
    const read = () => {
      const about = document.querySelector("#about");
      const v = !!about && about.getBoundingClientRect().top < window.innerHeight * 0.6;
      setVisible(v);
      if (!v) setOpen(false); // collapse mobile menu when the pill hides
      const mid = window.innerHeight * 0.4;
      let current = ITEMS[0].href;
      for (const it of ITEMS) {
        const el = document.querySelector(it.href);
        if (el && el.getBoundingClientRect().top <= mid) current = it.href;
      }
      setActive(current);
    };
    const raf = requestAnimationFrame(read);
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(href, { offset: -100 });
  };

  const activeLabel = ITEMS.find((i) => i.href === active)?.label ?? "Menu";

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: EASE.outQuint }}
          aria-label="Section navigation"
          className="fixed left-1/2 top-24 z-[850] -translate-x-1/2 px-4"
        >
          {/* Desktop / tablet: full glass pill */}
          <div className="glass hidden items-center gap-0.5 rounded-full p-1.5 shadow-lg shadow-black/40 md:flex">
            {ITEMS.map((it) => {
              const isActive = active === it.href;
              return (
                <a
                  key={it.href}
                  href={it.href}
                  onClick={(e) => go(e, it.href)}
                  data-cursor="hover"
                  aria-current={isActive ? "true" : undefined}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[0.8rem] font-medium tracking-tight transition-colors ${
                    isActive ? "text-chalk" : "text-mist hover:text-chalk"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="floatnav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-iris/40 bg-iris/15"
                    />
                  )}
                  {it.label}
                </a>
              );
            })}
          </div>

          {/* Mobile: compact pill that expands into a vertical menu */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen((v) => !v)}
              data-cursor="hover"
              aria-expanded={open}
              aria-label="Open section navigation"
              className="glass flex items-center gap-2.5 rounded-full py-2 pl-4 pr-2.5 shadow-lg shadow-black/40"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-iris" />
              <span className="text-sm font-medium text-chalk">{activeLabel}</span>
              <span
                className={`grid h-6 w-6 place-items-center rounded-full border border-line text-mist transition-transform duration-300 ${
                  open ? "rotate-180" : ""
                }`}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            </button>

            <AnimatePresence>
              {open && (
                <motion.ul
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: EASE.outQuint }}
                  className="glass-strong mt-2 flex w-56 flex-col gap-0.5 rounded-2xl p-2 shadow-xl shadow-black/50"
                >
                  {ITEMS.map((it) => {
                    const isActive = active === it.href;
                    return (
                      <li key={it.href}>
                        <a
                          href={it.href}
                          onClick={(e) => go(e, it.href)}
                          aria-current={isActive ? "true" : undefined}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                            isActive ? "bg-iris/15 text-chalk" : "text-mist hover:bg-white/5 hover:text-chalk"
                          }`}
                        >
                          {it.label}
                          {isActive && <span className="h-1.5 w-1.5 rounded-full bg-iris" />}
                        </a>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
