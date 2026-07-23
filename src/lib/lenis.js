// Tiny module singleton so any component can reach the one Lenis instance
// created in SmoothScroll — used for programmatic smooth scroll-to-section
// from the floating navigation without prop-drilling or context.

let instance = null;

export function setLenis(l) {
  instance = l;
}

export function getLenis() {
  return instance;
}

/** Smoothly scroll to a hash target (falls back to native if Lenis is absent). */
export function scrollToSection(hash, { offset = 0 } = {}) {
  const el = document.querySelector(hash);
  if (!el) return;
  const lenis = instance;
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
