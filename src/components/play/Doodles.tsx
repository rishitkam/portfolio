"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";

/**
 * Hand-drawn marks that get scribbled on as they scroll into view. Every path
 * is deliberately a little wobbly — a perfect arc would look generated.
 */

type DoodleProps = {
  className?: string;
  color?: string;
  delay?: number;
  strokeWidth?: number;
};

function Drawn({
  d,
  viewBox,
  className,
  color = "#1A1033",
  delay = 0,
  strokeWidth = 5,
  fill = "none",
}: DoodleProps & { d: string; viewBox: string; fill?: string }) {
  const reduced = useReducedMotion();
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <motion.path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={fill}
        initial={reduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-12%" }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/** Loose underline for emphasising a word. */
export function Underline(props: DoodleProps) {
  return (
    <Drawn
      {...props}
      viewBox="0 0 300 18"
      d="M4 12 C 60 4, 120 16, 180 8 S 268 4, 296 10"
    />
  );
}

/** Curly arrow pointing down-right. */
export function ArrowCurl(props: DoodleProps) {
  return (
    <Drawn
      {...props}
      viewBox="0 0 120 120"
      d="M12 14 C 44 26, 74 44, 86 84 M86 84 L 62 74 M86 84 L 92 58"
      strokeWidth={props.strokeWidth ?? 6}
    />
  );
}

/** Four-point sparkle. */
export function Sparkle(props: DoodleProps) {
  return (
    <Drawn
      {...props}
      viewBox="0 0 100 100"
      d="M50 6 C 54 34, 66 46, 94 50 C 66 54, 54 66, 50 94 C 46 66, 34 54, 6 50 C 34 46, 46 34, 50 6 Z"
      strokeWidth={props.strokeWidth ?? 4}
      fill={props.color ?? "#FFC531"}
    />
  );
}

/** Zig-zag energy line. */
export function Zigzag(props: DoodleProps) {
  return (
    <Drawn
      {...props}
      viewBox="0 0 200 40"
      d="M6 30 L 38 10 L 70 30 L 102 10 L 134 30 L 166 10 L 194 28"
    />
  );
}

/** Loop-the-loop swirl. */
export function Swirl(props: DoodleProps) {
  return (
    <Drawn
      {...props}
      viewBox="0 0 140 90"
      d="M6 74 C 30 10, 74 4, 88 34 C 98 56, 66 70, 58 52 C 52 38, 74 28, 90 40 C 108 54, 116 70, 134 66"
    />
  );
}

/** Rough circle to ring something. */
export function CircleScribble(props: DoodleProps) {
  return (
    <Drawn
      {...props}
      viewBox="0 0 220 120"
      d="M112 8 C 44 6, 8 34, 12 62 C 16 96, 82 116, 140 110 C 196 104, 216 72, 206 46 C 196 20, 148 6, 96 12"
    />
  );
}

/** Three motion ticks, for things that are moving. */
export function Speed(props: DoodleProps) {
  return (
    <Drawn
      {...props}
      viewBox="0 0 100 60"
      d="M6 14 L 54 14 M18 30 L 76 30 M6 46 L 48 46"
      strokeWidth={props.strokeWidth ?? 6}
    />
  );
}
