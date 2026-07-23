"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { useMediaQuery } from "@/hooks/useClient";
import { sceneState } from "@/lib/sceneState";

const FIELD_NODES = 1350;
const FIELD_LINKS_PER_NODE = 3;
const RIM_NODES = 720;
const SPARKS = 1700;
const BASE_BLOOM = 1.25;
const damp = THREE.MathUtils.damp;

const CYAN = new THREE.Color("#6EE7FF");
const BLUE = new THREE.Color("#64B5FF");
const VIOLET = new THREE.Color("#7C5CFF");
const PINK = new THREE.Color("#F0A6FF");
const tempColor = new THREE.Color();

function seeded(index) {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function palette(t) {
  if (t < 0.55) return tempColor.copy(CYAN).lerp(BLUE, t / 0.55);
  if (t < 0.9) return tempColor.copy(BLUE).lerp(VIOLET, (t - 0.55) / 0.35);
  return tempColor.copy(VIOLET).lerp(PINK, (t - 0.9) / 0.1);
}

function createFieldData() {
  const base = new Float32Array(FIELD_NODES * 3);
  const positions = new Float32Array(FIELD_NODES * 3);
  const colors = new Float32Array(FIELD_NODES * 3);
  const phase = new Float32Array(FIELD_NODES);
  const drift = new Float32Array(FIELD_NODES);
  const links = [];

  for (let i = 0; i < FIELD_NODES; i += 1) {
    const offset = i * 3;
    const x = (seeded(i + 11) - 0.5) * 10.4;
    const y = (seeded(i + 23) - 0.5) * 5.9;
    const z = -1.2 - seeded(i + 37) * 4.6;
    const wave =
      Math.sin(x * 1.25 + y * 0.8 + seeded(i + 41) * 6.28) * 0.46 +
      Math.cos(y * 1.8 + seeded(i + 53) * 6.28) * 0.26;

    base[offset] = x;
    base[offset + 1] = y + wave;
    base[offset + 2] = z;
    positions[offset] = base[offset];
    positions[offset + 1] = base[offset + 1];
    positions[offset + 2] = base[offset + 2];
    phase[i] = seeded(i + 67) * Math.PI * 2;
    drift[i] = 0.018 + seeded(i + 79) * 0.075;

    const color = palette(seeded(i + 83) * 0.95);
    const bright = seeded(i + 97) > 0.9 ? 1.45 : 0.72;
    colors[offset] = color.r * bright;
    colors[offset + 1] = color.g * bright;
    colors[offset + 2] = color.b * bright;
  }

  for (let i = 0; i < FIELD_NODES; i += 1) {
    const ax = base[i * 3];
    const ay = base[i * 3 + 1];
    const az = base[i * 3 + 2];
    const nearest = [];

    for (let step = 1; step <= 44; step += 1) {
      const j = (i + step * 13 + ((i * 19) % 47)) % FIELD_NODES;
      const dx = ax - base[j * 3];
      const dy = ay - base[j * 3 + 1];
      const dz = (az - base[j * 3 + 2]) * 0.42;
      const dist = dx * dx + dy * dy + dz * dz;
      if (dist < 0.52) nearest.push({ j, dist });
    }

    nearest
      .sort((a, b) => a.dist - b.dist)
      .slice(0, FIELD_LINKS_PER_NODE)
      .forEach(({ j }) => links.push(i, j));
  }

  return {
    base,
    positions,
    colors,
    phase,
    drift,
    links: new Uint16Array(links),
    linkPhase: Float32Array.from({ length: links.length / 2 }, (_, i) => seeded(i + 101) * Math.PI * 2),
    linePositions: new Float32Array(links.length * 3),
    lineColors: new Float32Array(links.length * 3),
  };
}

function createRimData() {
  const base = new Float32Array(RIM_NODES * 3);
  const positions = new Float32Array(RIM_NODES * 3);
  const colors = new Float32Array(RIM_NODES * 3);
  const phase = new Float32Array(RIM_NODES);
  const links = [];

  for (let i = 0; i < RIM_NODES; i += 1) {
    const offset = i * 3;
    const angle = (i / RIM_NODES) * Math.PI * 2;
    const band = seeded(i + 211) - 0.5;
    const radius = 1.36 + Math.sin(angle * 7.0) * 0.035 + band * 0.16;
    const z = -0.08 + band * 0.42;

    base[offset] = Math.cos(angle) * radius;
    base[offset + 1] = Math.sin(angle) * radius * 0.98;
    base[offset + 2] = z;
    positions[offset] = base[offset];
    positions[offset + 1] = base[offset + 1];
    positions[offset + 2] = base[offset + 2];
    phase[i] = seeded(i + 223) * Math.PI * 2;

    const color = palette(seeded(i + 227) * 0.5);
    colors[offset] = color.r * 1.5;
    colors[offset + 1] = color.g * 1.5;
    colors[offset + 2] = color.b * 1.6;

    links.push(i, (i + 1) % RIM_NODES);
    if (i % 2 === 0) links.push(i, (i + 7) % RIM_NODES);
  }

  return {
    base,
    positions,
    colors,
    phase,
    links: new Uint16Array(links),
    linkPhase: Float32Array.from({ length: links.length / 2 }, (_, i) => seeded(i + 239) * Math.PI * 2),
    linePositions: new Float32Array(links.length * 3),
    lineColors: new Float32Array(links.length * 3),
  };
}

function createSparkData() {
  const base = new Float32Array(SPARKS * 3);
  const positions = new Float32Array(SPARKS * 3);
  const colors = new Float32Array(SPARKS * 3);
  const phase = new Float32Array(SPARKS);

  for (let i = 0; i < SPARKS; i += 1) {
    const offset = i * 3;
    base[offset] = (seeded(i + 301) - 0.5) * 9.8;
    base[offset + 1] = (seeded(i + 313) - 0.5) * 5.4;
    base[offset + 2] = -0.8 - seeded(i + 331) * 5.8;
    positions[offset] = base[offset];
    positions[offset + 1] = base[offset + 1];
    positions[offset + 2] = base[offset + 2];
    phase[i] = seeded(i + 347) * Math.PI * 2;

    const color = palette(seeded(i + 359) * 0.5);
    colors[offset] = color.r;
    colors[offset + 1] = color.g;
    colors[offset + 2] = color.b;
  }

  return { base, positions, colors, phase };
}

function AnimatedWeb({ pointer }) {
  const group = useRef(null);
  const points = useRef(null);
  const lines = useRef(null);
  const [data] = useState(() => createFieldData());
  const dataRef = useRef(data);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const root = group.current;
    if (!root || !points.current || !lines.current) return;

    const { base, positions, colors, phase, drift, links, linkPhase, linePositions, lineColors } = dataRef.current;
    root.rotation.x = damp(root.rotation.x, pointer.current.y * 0.018, 2.4, delta);
    root.rotation.y = damp(root.rotation.y, pointer.current.x * 0.026, 2.4, delta);

    for (let i = 0; i < FIELD_NODES; i += 1) {
      const offset = i * 3;
      const local = time * 0.34 + phase[i];
      positions[offset] = base[offset] + Math.sin(local + base[offset + 1] * 0.6) * drift[i];
      positions[offset + 1] = base[offset + 1] + Math.cos(local * 0.9 + base[offset] * 0.22) * drift[i];
      positions[offset + 2] = base[offset + 2] + Math.sin(local * 0.7) * drift[i] * 0.55;
    }

    for (let edge = 0; edge < links.length; edge += 2) {
      const edgeIndex = edge / 2;
      const a = links[edge] * 3;
      const b = links[edge + 1] * 3;
      const out = edge * 3;
      const pulse = 0.22 + Math.pow(0.5 + 0.5 * Math.sin(time * 1.7 + linkPhase[edgeIndex]), 2) * 0.42;

      linePositions[out] = positions[a];
      linePositions[out + 1] = positions[a + 1];
      linePositions[out + 2] = positions[a + 2];
      linePositions[out + 3] = positions[b];
      linePositions[out + 4] = positions[b + 1];
      linePositions[out + 5] = positions[b + 2];

      lineColors[out] = colors[a] * pulse;
      lineColors[out + 1] = colors[a + 1] * pulse;
      lineColors[out + 2] = colors[a + 2] * pulse;
      lineColors[out + 3] = colors[b] * pulse;
      lineColors[out + 4] = colors[b + 1] * pulse;
      lineColors[out + 5] = colors[b + 2] * pulse;
    }

    points.current.geometry.attributes.position.needsUpdate = true;
    lines.current.geometry.attributes.position.needsUpdate = true;
    lines.current.geometry.attributes.color.needsUpdate = true;
    points.current.material.opacity = 0.55 + Math.sin(time * 0.45) * 0.07;
  });

  return (
    <group ref={group}>
      <points ref={points} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.positions, 3]} usage={THREE.DynamicDrawUsage} />
          <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial vertexColors size={0.024} sizeAttenuation transparent opacity={0.58} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <lineSegments ref={lines} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.linePositions, 3]} usage={THREE.DynamicDrawUsage} />
          <bufferAttribute attach="attributes-color" args={[data.lineColors, 3]} usage={THREE.DynamicDrawUsage} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.72} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

/* Atom-model rings: several tilted orbits forming a sphere, each carrying a
   glowing electron. Each orbit is built from connected neural nodes (dots +
   links, like the outer rim) instead of a smooth ring. Materials are additive
   + depth-test off so the whole cage reads as a bright web inside the core. */
const ATOM_RINGS = [
  { r: 0.8, rot: [0, 0, 0], speed: 0.9, electrons: 1, color: CYAN },
  { r: 0.74, rot: [Math.PI * 0.5, 0, 0], speed: -1.1, electrons: 1, color: BLUE },
  { r: 0.82, rot: [Math.PI * 0.28, Math.PI * 0.33, 0], speed: 1.25, electrons: 1, color: VIOLET },
  { r: 0.7, rot: [Math.PI * 0.62, Math.PI * 0.15, Math.PI * 0.2], speed: -0.8, electrons: 2, color: PINK },
  { r: 0.84, rot: [Math.PI * 0.4, -Math.PI * 0.35, 0], speed: 1.05, electrons: 1, color: CYAN },
  { r: 0.68, rot: [-Math.PI * 0.3, Math.PI * 0.5, 0], speed: -1.3, electrons: 1, color: BLUE },
  { r: 0.78, rot: [Math.PI * 0.15, Math.PI * 0.72, Math.PI * 0.1], speed: 0.7, electrons: 1, color: VIOLET },
];

const ORBIT_NODES = 44;

/* Build a single orbit as a jagged loop of connected nodes (points + line
   segments) sitting in the local XY plane. */
function createOrbitData(r, seed) {
  const positions = new Float32Array(ORBIT_NODES * 3);
  const links = [];

  for (let k = 0; k < ORBIT_NODES; k += 1) {
    const offset = k * 3;
    const angle = (k / ORBIT_NODES) * Math.PI * 2;
    const rr = r + (seeded(k + seed) - 0.5) * 0.045 + Math.sin(angle * 5 + seed) * 0.014;
    positions[offset] = Math.cos(angle) * rr;
    positions[offset + 1] = Math.sin(angle) * rr;
    positions[offset + 2] = (seeded(k + seed + 7) - 0.5) * 0.04;

    links.push(k, (k + 1) % ORBIT_NODES);
    if (k % 4 === 0) links.push(k, (k + 2) % ORBIT_NODES);
  }

  const linePositions = new Float32Array(links.length * 3);
  for (let e = 0; e < links.length; e += 1) {
    const src = links[e] * 3;
    const out = e * 3;
    linePositions[out] = positions[src];
    linePositions[out + 1] = positions[src + 1];
    linePositions[out + 2] = positions[src + 2];
  }

  return { positions, linePositions };
}

function Orbit({ r, rot, speed, electrons, color, phase, seed }) {
  const elRefs = useRef([]);
  const [geo] = useState(() => createOrbitData(r, seed));

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + phase;
    for (let k = 0; k < electrons; k += 1) {
      const el = elRefs.current[k];
      if (!el) continue;
      const a = t + (k / electrons) * Math.PI * 2;
      el.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
    }
  });

  return (
    <group rotation={rot}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[geo.positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={color} size={0.022} sizeAttenuation transparent opacity={0.95} toneMapped={false} depthWrite={false} depthTest={false} blending={THREE.AdditiveBlending} />
      </points>
      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[geo.linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={color} transparent opacity={0.4} toneMapped={false} depthWrite={false} depthTest={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      {Array.from({ length: electrons }).map((_, k) => (
        <mesh key={k} ref={(el) => (elRefs.current[k] = el)}>
          <sphereGeometry args={[0.032, 14, 14]} />
          <meshBasicMaterial color={color} toneMapped={false} depthWrite={false} depthTest={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
    </group>
  );
}

function AtomOrbits() {
  const group = useRef(null);

  useFrame((state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.14;
  });

  return (
    <group ref={group} position={[0, 0, 0.08]}>
      {ATOM_RINGS.map((ring, i) => (
        <Orbit key={i} {...ring} seed={i * 97 + 13} phase={seeded(i + 401) * Math.PI * 2} />
      ))}
    </group>
  );
}

function NeuralAperture({ pointer, bloomRef }) {
  const group = useRef(null);
  const rimPoints = useRef(null);
  const rimLines = useRef(null);
  const darkCore = useRef(null);
  const [data] = useState(() => createRimData());
  const dataRef = useRef(data);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const target = sceneState.target;
    const root = group.current;
    if (!root || !rimPoints.current || !rimLines.current) return;

    root.position.x = damp(root.position.x, target.x + pointer.current.x * 0.08, 3.0, delta);
    root.position.y = damp(root.position.y, target.y + pointer.current.y * 0.05 + Math.sin(time * 0.55) * 0.03, 3.0, delta);
    const scale = damp(root.scale.x, target.scale * (1 + Math.sin(time * 0.8) * 0.025), 3.0, delta);
    root.scale.setScalar(scale);
    root.rotation.z += delta * 0.025;

    const { base, positions, colors, phase, links, linkPhase, linePositions, lineColors } = dataRef.current;
    for (let i = 0; i < RIM_NODES; i += 1) {
      const offset = i * 3;
      const pulse = Math.sin(time * 1.4 + phase[i]) * 0.035;
      positions[offset] = base[offset] * (1 + pulse);
      positions[offset + 1] = base[offset + 1] * (1 + pulse);
      positions[offset + 2] = base[offset + 2] + Math.sin(time * 1.1 + phase[i]) * 0.035;

      const energy = 0.72 + Math.pow(0.5 + 0.5 * Math.sin(time * 2.2 + phase[i]), 3) * 0.72;
      colors[offset] = 0.26 * energy;
      colors[offset + 1] = 0.86 * energy;
      colors[offset + 2] = 1.15 * energy;
    }

    for (let edge = 0; edge < links.length; edge += 2) {
      const edgeIndex = edge / 2;
      const a = links[edge] * 3;
      const b = links[edge + 1] * 3;
      const out = edge * 3;
      const pulse = 0.48 + Math.pow(0.5 + 0.5 * Math.sin(time * 3.4 + linkPhase[edgeIndex]), 4) * 0.92;

      linePositions[out] = positions[a];
      linePositions[out + 1] = positions[a + 1];
      linePositions[out + 2] = positions[a + 2];
      linePositions[out + 3] = positions[b];
      linePositions[out + 4] = positions[b + 1];
      linePositions[out + 5] = positions[b + 2];

      lineColors[out] = 0.18 * pulse;
      lineColors[out + 1] = 0.9 * pulse;
      lineColors[out + 2] = 1.2 * pulse;
      lineColors[out + 3] = 0.28 * pulse;
      lineColors[out + 4] = 0.74 * pulse;
      lineColors[out + 5] = 1.05 * pulse;
    }

    rimPoints.current.geometry.attributes.position.needsUpdate = true;
    rimPoints.current.geometry.attributes.color.needsUpdate = true;
    rimLines.current.geometry.attributes.position.needsUpdate = true;
    rimLines.current.geometry.attributes.color.needsUpdate = true;

    if (darkCore.current) {
      darkCore.current.scale.setScalar(1 + Math.sin(time * 0.72) * 0.018);
    }
    if (bloomRef.current) {
      bloomRef.current.intensity = damp(bloomRef.current.intensity, BASE_BLOOM * target.glow, 2.8, delta);
    }
  });

  return (
    <group ref={group}>
      <mesh ref={darkCore} position={[0, 0, 0.08]} frustumCulled={false}>
        <sphereGeometry args={[1.18, 72, 40]} />
        <meshBasicMaterial color="#01020b" transparent opacity={0.98} depthWrite />
      </mesh>
      <AtomOrbits />
      <points ref={rimPoints} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.positions, 3]} usage={THREE.DynamicDrawUsage} />
          <bufferAttribute attach="attributes-color" args={[data.colors, 3]} usage={THREE.DynamicDrawUsage} />
        </bufferGeometry>
        <pointsMaterial vertexColors size={0.036} sizeAttenuation transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <lineSegments ref={rimLines} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.linePositions, 3]} usage={THREE.DynamicDrawUsage} />
          <bufferAttribute attach="attributes-color" args={[data.lineColors, 3]} usage={THREE.DynamicDrawUsage} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.92} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <mesh rotation={[Math.PI * 0.55, 0, Math.PI * 0.08]}>
        <torusGeometry args={[1.48, 0.005, 8, 192]} />
        <meshBasicMaterial color="#6EE7FF" transparent opacity={0.28} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

function SparkField() {
  const points = useRef(null);
  const [data] = useState(() => createSparkData());
  const dataRef = useRef(data);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    if (!points.current) return;

    const { base, positions, phase } = dataRef.current;
    for (let i = 0; i < SPARKS; i += 1) {
      const offset = i * 3;
      const wave = time * 0.42 + phase[i];
      positions[offset] = base[offset] + Math.cos(wave * 0.86) * 0.045;
      positions[offset + 1] = base[offset + 1] + Math.sin(wave) * 0.06;
      positions[offset + 2] = base[offset + 2] + Math.sin(wave * 0.64) * 0.025;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
    points.current.rotation.y += delta * 0.008;
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} usage={THREE.DynamicDrawUsage} />
        <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial vertexColors size={0.011} sizeAttenuation transparent opacity={0.46} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function NeuralScene() {
  const pointer = useRef({ x: 0, y: 0 });
  const bloomRef = useRef(null);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const mobile = useMediaQuery("(max-width: 640px)");

  useEffect(() => {
    const move = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[100svh] overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        frameloop={reduceMotion ? "demand" : "always"}
        camera={{ position: [0, 0, 5.2], fov: 45, near: 0.1, far: 28 }}
        dpr={mobile ? [1, 1.25] : [1, 1.55]}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
        }}
      >
        <fog attach="fog" args={["#01020b", 4.4, 14.5]} />
        <ambientLight intensity={0.22} color="#64B5FF" />
        <hemisphereLight args={["#6EE7FF", "#02010b", 0.5]} />
        <pointLight position={[2.8, 1.6, 2.4]} intensity={8} color="#6EE7FF" distance={8} />
        <pointLight position={[-2.5, -1.2, 2]} intensity={5} color="#7C5CFF" distance={7} />

        <SparkField />
        <AnimatedWeb pointer={pointer} />
        <NeuralAperture pointer={pointer} bloomRef={bloomRef} />

        <EffectComposer disableNormalPass multisampling={0}>
          <Bloom
            ref={bloomRef}
            intensity={BASE_BLOOM}
            luminanceThreshold={0.12}
            luminanceSmoothing={0.45}
            mipmapBlur
            radius={0.6}
          />
          <Vignette eskil={false} offset={0.12} darkness={0.72} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
