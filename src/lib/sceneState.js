// Shared, mutable transform target for the single global 3D object.
//
// GSAP ScrollTrigger (in Hero / CTA) writes the *target* on scroll; the R3F
// useFrame loop reads it and damps toward it every frame. This decouples the
// scroll thread from the render thread, so the object glides at 60fps
// regardless of scroll velocity — and there is exactly one source of truth for
// where the object should be at any scroll position.

export const sceneState = {
  target: {
    x: 0, // world units, +right
    y: 0, // world units, +up
    scale: 1, // relative to base
    glow: 1, // bloom intensity multiplier
  },
};

// Resting pose when the object has parked in the upper-left corner (end of the
// hero animation, held through the middle sections). Computed from the actual
// viewport so the object lands in the visible upper-left on ANY aspect ratio
// (on narrow phones a fixed world-x would push it off-screen).
const CAM_Z = 5.4;
const FOV = 45;

export function getCornerPose() {
  if (typeof window === "undefined") {
    return { x: -3.4, y: 1.85, scale: 0.5, glow: 0.72 };
  }
  const aspect = window.innerWidth / window.innerHeight;
  const halfH = Math.tan((FOV * Math.PI) / 180 / 2) * CAM_Z; // ≈ 2.24
  const halfW = halfH * aspect;
  return {
    x: -halfW * 0.74,
    y: halfH * 0.72,
    scale: aspect < 0.85 ? 0.42 : 0.5,
    glow: 0.72,
  };
}

export function setSceneTarget(partial) {
  Object.assign(sceneState.target, partial);
}

// Linear interpolate helper shared by the scroll controllers.
export function lerp(a, b, t) {
  return a + (b - a) * t;
}
