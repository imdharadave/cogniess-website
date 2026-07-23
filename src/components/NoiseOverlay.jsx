"use client";

/**
 * WEAKNESS: large flat gradient areas banded and looked "digital/cheap" on
 * wide displays.
 * FIX: a top-level animated film-grain overlay. It dithers the gradients,
 * kills banding, and adds the tactile, printed quality of high-end sites.
 * Fixed + pointer-events-none so it never interferes with interaction.
 */
export default function NoiseOverlay() {
  return <div aria-hidden="true" className="grain" />;
}
