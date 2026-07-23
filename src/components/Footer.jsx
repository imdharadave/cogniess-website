import Logo from "@/components/Logo";

const LINKS = {
  Company: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
  ],
  Explore: [
    { label: "Process", href: "#process" },
    { label: "Industries", href: "#industries" },
    { label: "Why Cogneiss", href: "#why" },
    { label: "Contact", href: "#contact" },
  ],
};

const SOCIALS = ["Instagram", "Twitter", "LinkedIn", "YouTube"];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-soft">
      <div className="mx-auto max-w-6xl px-6 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
              Future-proofing businesses with generative AI, big data and NLP —
              from first idea to launch.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-iris/40 bg-iris/10 px-4 py-2.5 text-sm font-semibold text-chalk transition-colors hover:bg-iris/20"
            >
              Book a call →
            </a>
          </div>

          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <h4 className="eyebrow mb-5">{group}</h4>
              <ul className="space-y-3.5">
                {items.map((i) => (
                  <li key={i.label}>
                    <a
                      href={i.href}
                      className="text-sm text-mist transition-colors hover:text-chalk"
                    >
                      {i.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-line py-7 text-sm text-mist sm:flex-row">
          <p>© 2026 Cogneiss Systems Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-5">
            {SOCIALS.map((s) => (
              <a key={s} href="#" className="transition-colors hover:text-chalk">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Oversized ghost wordmark — editorial, enterprise register. */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none px-6 pb-4"
      >
        <div className="bg-gradient-to-b from-white/[0.045] to-transparent bg-clip-text text-center font-display text-[19vw] font-bold leading-[0.8] tracking-tighter text-transparent">
          Cogneiss
        </div>
      </div>
    </footer>
  );
}
