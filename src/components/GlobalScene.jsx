"use client";

import dynamic from "next/dynamic";

// One persistent, page-wide 3D layer. Client-only (WebGL), lazy so it never
// blocks first paint or SSR. The scene positions itself via sceneState, which
// GSAP ScrollTrigger drives from Hero and CTA.
const NeuralScene = dynamic(() => import("@/three/NeuralScene"), { ssr: false });

export default function GlobalScene() {
  return <NeuralScene />;
}
