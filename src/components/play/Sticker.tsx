"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/hooks";

/**
 * A stuck-on label you can peel off and fling. Drag momentum plus an elastic
 * tether means it always springs home, so nothing can be lost off-screen.
 */
export default function Sticker({
  children,
  rotate = -4,
  className = "",
  color = "#FFC531",
  draggable = true,
  delay = 0,
}: {
  children: ReactNode;
  rotate?: number;
  className?: string;
  color?: string;
  draggable?: boolean;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      drag={draggable && !reduced}
      dragSnapToOrigin
      dragElastic={0.55}
      dragTransition={{ bounceStiffness: 320, bounceDamping: 18 }}
      whileDrag={{ scale: 1.12, rotate: 0, zIndex: 40, cursor: "grabbing" }}
      whileHover={reduced ? undefined : { scale: 1.06, rotate: rotate * -0.5 }}
      initial={reduced ? false : { opacity: 0, scale: 0.4, rotate: rotate + 18 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay }}
      className={`inline-flex select-none items-center gap-1.5 rounded-full border-[2.5px] border-ink px-3.5 py-1.5 text-[0.8rem] font-bold text-ink shadow-[0_3px_0_0_#1A1033] ${
        draggable && !reduced ? "cursor-grab" : ""
      } ${className}`}
      style={{ background: color }}
    >
      {children}
    </motion.div>
  );
}
