"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ACCENTS, type Accent } from "@/lib/accents";
import { useReducedMotion } from "@/lib/hooks";

/**
 * Layers 2–4: floating shapes at three depths, a dot grid, and grain. Fixed and
 * parallaxed, so the page has depth once the goo has supplied the colour.
 *
 * Deterministic positions — no randomness, so server and client agree.
 */

type Shape = {
  top: string;
  left: string;
  size: number;
  accent: Accent;
  kind: "blob" | "ring" | "squircle" | "star" | "pill";
  depth: 0 | 1 | 2;
  tilt: number;
};

const SHAPES: Shape[] = [
  { top: "8%", left: "4%", size: 150, accent: "grape", kind: "blob", depth: 0, tilt: -8 },
  { top: "18%", left: "88%", size: 96, accent: "sunshine", kind: "star", depth: 2, tilt: 12 },
  { top: "31%", left: "92%", size: 130, accent: "sky", kind: "blob", depth: 1, tilt: 6 },
  { top: "38%", left: "2%", size: 76, accent: "bubblegum", kind: "ring", depth: 2, tilt: 0 },
  { top: "52%", left: "94%", size: 88, accent: "lime", kind: "squircle", depth: 0, tilt: -14 },
  { top: "58%", left: "5%", size: 116, accent: "tangerine", kind: "blob", depth: 1, tilt: 10 },
  { top: "70%", left: "90%", size: 70, accent: "grape", kind: "pill", depth: 2, tilt: -20 },
  { top: "78%", left: "3%", size: 132, accent: "sunshine", kind: "blob", depth: 0, tilt: 4 },
  { top: "88%", left: "86%", size: 100, accent: "bubblegum", kind: "squircle", depth: 1, tilt: 16 },
  { top: "94%", left: "8%", size: 82, accent: "sky", kind: "star", depth: 2, tilt: -6 },
];

const BLOB_PATH =
  "M52 4 C 78 2, 98 24, 96 50 C 94 78, 72 98, 46 96 C 20 94, 2 72, 4 46 C 6 20, 26 6, 52 4 Z";

function ShapeMark({ shape }: { shape: Shape }) {
  const c = ACCENTS[shape.accent].base;
  const common = { stroke: "#1A1033", strokeWidth: 4 };

  switch (shape.kind) {
    case "blob":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <path d={BLOB_PATH} fill={c} {...common} />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle cx="50" cy="50" r="40" fill="none" stroke={c} strokeWidth="14" />
        </svg>
      );
    case "squircle":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <rect x="8" y="8" width="84" height="84" rx="30" fill={c} {...common} />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <path
            d="M50 6 C 55 34, 66 45, 94 50 C 66 55, 55 66, 50 94 C 45 66, 34 55, 6 50 C 34 45, 45 34, 50 6 Z"
            fill={c}
            {...common}
          />
        </svg>
      );
    case "pill":
      return (
        <svg viewBox="0 0 100 60" className="h-full w-full">
          <rect x="6" y="10" width="88" height="40" rx="20" fill={c} {...common} />
        </svg>
      );
  }
}

export default function Confetti() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Three depths, three speeds.
  const slow = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const mid = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const fast = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const lanes = [slow, mid, fast];

  return (
    <div className="pointer-events-none fixed inset-0 -z-20" aria-hidden="true">
      {/* Dot grid, drifting fastest */}
      <motion.div
        style={{ y: reduced ? "0%" : fast }}
        className="absolute inset-x-0 -top-[25%] h-[170%] opacity-60"
      >
        <div
          className="dots h-full w-full"
          style={{
            maskImage:
              "radial-gradient(125% 85% at 50% 30%, #000 15%, transparent 76%)",
            WebkitMaskImage:
              "radial-gradient(125% 85% at 50% 30%, #000 15%, transparent 76%)",
          }}
        />
      </motion.div>

      {/* Shapes, one wrapper per depth lane */}
      {[0, 1, 2].map((depth) => (
        <motion.div
          key={depth}
          style={{ y: reduced ? "0%" : lanes[depth] }}
          className="absolute inset-x-0 -top-[12%] h-[145%]"
        >
          {SHAPES.filter((s) => s.depth === depth).map((s, i) => (
            <span
              key={`${s.top}-${s.left}`}
              className={reduced ? "" : "animate-bob"}
              style={
                {
                  position: "absolute",
                  top: s.top,
                  left: s.left,
                  width: s.size,
                  height: s.size,
                  opacity: 0.34 - depth * 0.06,
                  "--tilt": `${s.tilt}deg`,
                  animationDelay: `${i * 1.3 + depth * 0.7}s`,
                  animationDuration: `${7 + depth * 2}s`,
                } as React.CSSProperties
              }
            >
              <ShapeMark shape={s} />
            </span>
          ))}
        </motion.div>
      ))}

      <div className="grain absolute inset-0 opacity-[0.05] mix-blend-multiply" />
    </div>
  );
}
