// Shared motion language — mirrors the CSS easings in globals.css so
// framer-motion and CSS transitions feel like one system.

export const EASE = {
  outExpo: [0.16, 1, 0.3, 1],
  outQuint: [0.22, 1, 0.36, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
};

// Fade + rise, used by the Reveal wrapper and section headers.
export const riseIn = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE.outQuint },
  },
};

// Parent that staggers its children in sequence.
export const stagger = (childrenDelay = 0.09, delay = 0.15) => ({
  hidden: {},
  show: { transition: { staggerChildren: childrenDelay, delayChildren: delay } },
});
