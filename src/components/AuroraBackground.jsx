"use client";

/**
 * WEAKNESS: the original site relied on a few static blur-blobs bolted onto
 * individual sections, so the background felt flat and disconnected between
 * scroll positions.
 * FIX: one fixed, theme-aware "aurora" layer of slowly drifting colour fields
 * behind the whole page — cohesive, luxurious ambient depth that never scrolls
 * away. Pure CSS transforms (GPU) so it stays cheap.
 */
export default function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* base wash so themes read consistently over the aurora */}
      <div className="absolute inset-0 bg-ink" />

      <div
        className="absolute -left-[15%] -top-[20%] h-[70vmax] w-[70vmax] rounded-full blur-[110px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle at center, var(--aurora-1), transparent 60%)",
          animation: "aurora-drift 26s var(--ease-in-out-quart) infinite",
        }}
      />
      <div
        className="absolute -right-[10%] top-[10%] h-[60vmax] w-[60vmax] rounded-full blur-[120px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle at center, var(--aurora-2), transparent 60%)",
          animation: "aurora-drift 32s var(--ease-in-out-quart) infinite reverse",
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[25%] h-[55vmax] w-[55vmax] rounded-full blur-[130px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle at center, var(--aurora-3), transparent 62%)",
          animation: "aurora-drift 38s var(--ease-in-out-quart) infinite",
        }}
      />

      {/* faint global grid for structure + a subtle slowly-drifting fine grid */}
      <div className="absolute inset-0 grid-lines opacity-[0.22]" />
      <div
        className="absolute inset-0 grid-fine opacity-[0.16] will-change-[background-position]"
        style={{ animation: "grid-pan 14s linear infinite" }}
      />
      {/* vignette to keep focus centred */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, transparent 55%, color-mix(in srgb, var(--bg) 85%, transparent))",
        }}
      />
    </div>
  );
}
