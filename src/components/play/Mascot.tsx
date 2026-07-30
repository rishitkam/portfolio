"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";

/* Geometry in the 200×200 viewBox, so it scales with any `size`. */
const EYE_R = 15;
const PUPIL_R = 7.4;
const PUPIL_TRAVEL = 6;

/**
 * A small blob with opinions. Its eyes track the pointer, it blinks on its own,
 * and it reacts when you poke it — three pokes and it throws a tiny party.
 *
 * `onCelebrate` lets the page fire confetti without the mascot knowing what
 * confetti is.
 */
export default function Mascot({
  size = 128,
  color = "#7C3AED",
  className = "",
  onCelebrate,
}: {
  size?: number;
  color?: string;
  className?: string;
  onCelebrate?: (origin: { x: number; y: number }) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const [pokes, setPokes] = useState(0);
  const [mood, setMood] = useState<"idle" | "happy" | "surprised">("idle");

  // Eye offset, in a -1..1 box, springed so it feels like it has a neck.
  const ex = useSpring(0, { stiffness: 160, damping: 16, mass: 0.35 });
  const ey = useSpring(0, { stiffness: 160, damping: 16, mass: 0.35 });
  const pupilX = useTransform(ex, (v) => v * PUPIL_TRAVEL);
  const pupilY = useTransform(ey, (v) => v * PUPIL_TRAVEL);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      // Saturate quickly so the eyes feel eager rather than proportional.
      const reach = Math.min(1, dist / 260);
      ex.set((dx / dist) * reach);
      ey.set((dy / dist) * reach);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [ex, ey, reduced]);

  const poke = () => {
    const next = pokes + 1;
    setPokes(next);
    setMood(next % 3 === 0 ? "happy" : "surprised");
    setTimeout(() => setMood("idle"), 1200);

    if (next % 3 === 0 && onCelebrate) {
      const r = ref.current?.getBoundingClientRect();
      onCelebrate({
        x: r ? r.left + r.width / 2 : window.innerWidth / 2,
        y: r ? r.top + r.height / 2 : window.innerHeight / 2,
      });
    }
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={poke}
      aria-label="Poke the mascot"
      className={`relative block cursor-pointer border-0 bg-transparent p-0 ${className}`}
      style={{ width: size, height: size }}
      whileTap={reduced ? undefined : { scale: 0.88, rotate: -6 }}
      animate={
        reduced
          ? undefined
          : mood === "happy"
            ? { y: [0, -18, 0, -9, 0], rotate: [0, -8, 8, -4, 0] }
            : mood === "surprised"
              ? { scale: [1, 1.12, 1] }
              : {}
      }
      transition={{ duration: mood === "happy" ? 0.8 : 0.35, ease: "easeOut" }}
    >
      <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
        {/*
          Body. Framer can't interpolate two `d` strings — it emits "undefined"
          between keyframes — so the squish is done with scale, which reads the
          same and never throws.
        */}
        <motion.path
          d="M100 12 C 148 12, 190 46, 190 96 C 190 148, 152 190, 100 190 C 46 190, 10 150, 10 98 C 10 46, 52 12, 100 12 Z"
          fill={color}
          stroke="#1A1033"
          strokeWidth={7}
          style={{ originX: "100px", originY: "100px" }}
          animate={
            reduced
              ? undefined
              : { scaleX: [1, 1.04, 0.98, 1], scaleY: [1, 0.96, 1.03, 1] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Cheeks */}
        <ellipse cx="56" cy="122" rx="13" ry="8" fill="#FF3D8B" opacity="0.5" />
        <ellipse cx="144" cy="122" rx="13" ry="8" fill="#FF3D8B" opacity="0.5" />

        {/* Eye whites */}
        {[74, 126].map((cx) => (
          <circle
            key={cx}
            cx={cx}
            cy="92"
            r={EYE_R}
            fill="#fff"
            stroke="#1A1033"
            strokeWidth={5}
          />
        ))}

        {/* Pupils move as one group — the springs are -1..1, scaled to svg here */}
        <motion.g style={{ x: pupilX, y: pupilY }}>
          <circle cx="74" cy="92" r={PUPIL_R} fill="#1A1033" />
          <circle cx="126" cy="92" r={PUPIL_R} fill="#1A1033" />
        </motion.g>

        {/* Mouth */}
        <motion.path
          d={
            mood === "happy"
              ? "M74 132 Q 100 158, 126 132"
              : mood === "surprised"
                ? "M88 136 Q 100 128, 112 136 Q 100 150, 88 136 Z"
                : "M80 134 Q 100 148, 120 134"
          }
          stroke="#1A1033"
          strokeWidth={6}
          strokeLinecap="round"
          fill={mood === "surprised" ? "#1A1033" : "none"}
        />
      </svg>

      {/* Speech bubble on the third poke */}
      {mood === "happy" && (
        <motion.span
          initial={{ opacity: 0, y: 8, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="sticker absolute -right-4 -top-3 text-[0.72rem]"
        >
          yay!
        </motion.span>
      )}
    </motion.button>
  );
}
