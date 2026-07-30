"use client";

/* eslint-disable react-hooks/immutability --
 * Uniforms are mutated in place every frame; that is what a render loop is.
 * They belong to three.js, are never read during render, and are created once
 * per mount via lazy initial state.
 */

/**
 * Layer 1: liquid colour. A domain-warped blob field on a single fullscreen
 * quad — the warp is what makes it feel like lava-lamp goo rather than a
 * gradient that happens to move.
 *
 * One draw call, no geometry, no post-processing.
 */

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useState } from "react";
import * as THREE from "three";
import { ACCENTS } from "@/lib/accents";
import { play } from "@/lib/play-state";
import { useMediaQuery, useMounted, useReducedMotion } from "@/lib/hooks";

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uPointer;
  uniform float uAspect;
  uniform float uIntro;
  uniform vec3  uA;
  uniform vec3  uB;
  uniform vec3  uC;
  uniform vec3  uPaper;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  float blob(vec2 uv, vec2 c, float r) {
    float d = length((uv - c) * vec2(uAspect, 1.0));
    return smoothstep(r, 0.0, d);
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.08;

    // Domain warp — the whole field gets pushed around by slow noise, which is
    // what stops the blobs reading as circles on fixed orbits.
    vec2 warp = vec2(
      fbm(uv * 2.2 + vec2(0.0, t)),
      fbm(uv * 2.2 + vec2(5.3, -t))
    );
    uv += (warp - 0.5) * 0.22;

    vec2 p = uPointer * 0.05;

    vec2 c1 = vec2(0.20 + sin(t * 1.10) * 0.12, 0.26 + cos(t * 0.90) * 0.10) + p;
    vec2 c2 = vec2(0.84 + cos(t * 0.80) * 0.12, 0.20 + sin(t * 1.30) * 0.11) + p * 0.7;
    vec2 c3 = vec2(0.50 + sin(t * 0.65) * 0.18, 0.80 + cos(t * 0.75) * 0.10) + p * 1.3;
    vec2 c4 = vec2(0.10 + cos(t * 1.05) * 0.10, 0.78 + sin(t * 0.60) * 0.12) + p * 0.5;
    vec2 c5 = vec2(0.92 + sin(t * 0.95) * 0.09, 0.70 + cos(t * 1.20) * 0.11) + p * 0.9;

    vec3 col = uPaper;
    col = mix(col, uA, blob(uv, c1, 0.74) * 0.95);
    col = mix(col, uB, blob(uv, c2, 0.70) * 0.92);
    col = mix(col, uC, blob(uv, c3, 0.78) * 0.90);
    col = mix(col, uB, blob(uv, c4, 0.54) * 0.72);
    col = mix(col, uA, blob(uv, c5, 0.58) * 0.68);

    col = mix(uPaper, col, uIntro);

    // Dither — large flat gradients band badly without it.
    col += (hash(gl_FragCoord.xy) - 0.5) * 0.008;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const PAPER = new THREE.Color("#FFFAF2");

/** Pastel versions — this sits behind everything, so it never runs at full chroma. */
function wash(hex: string, amount: number) {
  return new THREE.Color(hex).lerp(PAPER, amount);
}

function Field({ still }: { still: boolean }) {
  const [uniforms] = useState(() => ({
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2() },
    uAspect: { value: 1 },
    uIntro: { value: still ? 1 : 0 },
    uA: { value: wash(ACCENTS.grape.base, 0.68) },
    uB: { value: wash(ACCENTS.sunshine.base, 0.6) },
    uC: { value: wash(ACCENTS.bubblegum.base, 0.68) },
    uPaper: { value: PAPER.clone() },
  }));

  const [targets] = useState(() => ({
    a: wash(ACCENTS.grape.base, 0.68),
    b: wash(ACCENTS.sunshine.base, 0.6),
    c: wash(ACCENTS.bubblegum.base, 0.68),
  }));

  useFrame(({ size }, delta) => {
    const dt = Math.min(delta, 1 / 30);
    if (!still) uniforms.uTime.value += dt;

    uniforms.uAspect.value = size.width / Math.max(1, size.height);
    uniforms.uPointer.value.set(play.pointer.x, play.pointer.y);
    uniforms.uIntro.value +=
      (play.intro - uniforms.uIntro.value) * (1 - Math.exp(-2 * dt));

    // The active section picks the palette; the other two blobs are derived
    // from it so the three always agree.
    const accent = ACCENTS[play.accent];
    targets.a.set(accent.base).lerp(PAPER, 0.66);
    targets.b.set(accent.base).offsetHSL(0.14, -0.06, 0.05).lerp(PAPER, 0.6);
    targets.c.set(accent.base).offsetHSL(-0.16, -0.03, 0.03).lerp(PAPER, 0.66);

    const k = 1 - Math.exp(-1.3 * dt);
    uniforms.uA.value.lerp(targets.a, k);
    uniforms.uB.value.lerp(targets.b, k);
    uniforms.uC.value.lerp(targets.c, k);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function Goo() {
  const mounted = useMounted();
  const reduced = useReducedMotion();
  const coarse = useMediaQuery("(pointer: coarse)", false);

  useEffect(() => {
    if (!mounted) return;

    const target = { x: 0, y: 0 };
    const start = performance.now();
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const tick = () => {
      play.pointer.x += (target.x - play.pointer.x) * 0.05;
      play.pointer.y += (target.y - play.pointer.y) * 0.05;
      const t = Math.min(1, (performance.now() - start) / 1000);
      play.intro = reduced ? 1 : t * t * (3 - 2 * t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    if (!coarse) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [mounted, coarse, reduced]);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-30" aria-hidden="true">
      <Canvas
        orthographic
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: false }}
        frameloop={reduced ? "demand" : "always"}
      >
        <Field still={reduced} />
      </Canvas>
    </div>
  );
}
