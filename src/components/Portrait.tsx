"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { portrait } from "@/data/profile";
import { ACCENTS } from "@/lib/accents";
import { useReducedMotion } from "@/lib/hooks";

/**
 * The portrait, cut out and stuck on a wobbling blob.
 *
 * Swapping the photo touches nothing else: drop a file at
 * `public/me/original.jpg`, run `npm run photo`. Until a cut-out exists this
 * falls back to a monogram rather than a broken image.
 */
/**
 * Node and the browser's JS engine disagree on the final bit of `Math.sin` and
 * `Math.cos`, which React reports as a hydration mismatch. Rounding makes both
 * sides produce byte-identical markup.
 */
const round = (v: number) => Math.round(v * 1000) / 1000;

export default function Portrait() {
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div className="relative aspect-square w-full">
      {/*
        Wobbling blob behind the subject. Squished with scale rather than `d`
        keyframes — Framer cannot interpolate path strings and emits
        "undefined" between them.
      */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        animate={
          reduced
            ? undefined
            : {
                scaleX: [1, 1.03, 0.97, 1],
                scaleY: [1, 0.97, 1.03, 1],
                rotate: [0, 2, -2, 0],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M100 8 C 152 8, 192 48, 192 100 C 192 152, 152 192, 100 192 C 48 192, 8 152, 8 100 C 8 48, 48 8, 100 8 Z"
          fill={ACCENTS.sunshine.base}
          stroke="#1A1033"
          strokeWidth={5}
        />
      </motion.svg>

      {/* Radiating sun rays */}
      <div
        aria-hidden="true"
        className={`absolute inset-[-14%] -z-10 ${reduced ? "" : "animate-spin-slow"}`}
      >
        <svg viewBox="0 0 200 200" className="h-full w-full">
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const x1 = round(100 + Math.cos(a) * 74);
            const y1 = round(100 + Math.sin(a) * 74);
            const x2 = round(100 + Math.cos(a) * 96);
            const y2 = round(100 + Math.sin(a) * 96);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 2 ? ACCENTS.tangerine.base : ACCENTS.grape.base}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={0.55}
              />
            );
          })}
        </svg>
      </div>

      {failed ? (
        <div className="absolute inset-0 grid place-content-center place-items-center gap-3">
          <span className="font-display text-[clamp(3.5rem,13vw,6rem)] font-bold leading-none text-ink">
            {portrait.fallbackInitials}
          </span>
          <span className="rounded-full border-2 border-ink bg-white px-3 py-1 text-[0.72rem] font-bold text-ink">
            photo coming soon
          </span>
        </div>
      ) : (
        /*
          Taller than the blob and anchored to its base, so the head rises out
          of the circle — a person popping off a sticker rather than a portrait
          trapped in a frame.
        */
        <div
          className="absolute inset-x-[4%] -top-[22%] bottom-[2%]"
          /*
            The subject runs off the bottom and right of the original frame, so
            the cut-out has hard straight edges there. Fading both makes the
            body dissolve into the blob instead of looking guillotined.
          */
          style={{
            maskImage:
              "linear-gradient(to bottom, #000 62%, transparent 94%), linear-gradient(to right, #000 84%, transparent 99%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 62%, transparent 94%), linear-gradient(to right, #000 84%, transparent 99%)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        >
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            priority
            sizes="(max-width: 1024px) 68vw, 420px"
            onError={() => setFailed(true)}
            className="object-contain object-bottom"
          />
        </div>
      )}
    </div>
  );
}
