"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { accentVars, type Accent } from "@/lib/accents";
import { useReducedMotion } from "@/lib/hooks";

/** Springy, slightly overshooting — nothing on this page eases linearly. */
const POP = { type: "spring", stiffness: 240, damping: 18, mass: 0.7 } as const;
const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Section scaffolding                                                 */
/* ------------------------------------------------------------------ */

/**
 * A sheet of coloured paper with a torn top edge. Sections overlap slightly and
 * each sits above the previous one, which is what makes scrolling feel like
 * flipping through a stack rather than passing dividers.
 */
export function Section({
  id,
  accent,
  sheet,
  children,
  className = "",
  torn = true,
}: {
  id: string;
  accent: Accent;
  /** Paper colour. Omit for a transparent section that shows the goo. */
  sheet?: string;
  children: ReactNode;
  className?: string;
  torn?: boolean;
}) {
  return (
    <section
      id={id}
      style={{ ...accentVars(accent), background: sheet ?? "transparent" }}
      className={`relative ${sheet ? "z-10" : ""} ${className}`}
    >
      {torn && sheet && <TornEdge fill={sheet} />}
      <div className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28 lg:px-10">
        {children}
      </div>
    </section>
  );
}

/** The wobbly top edge of a paper sheet. */
export function TornEdge({ fill }: { fill: string }) {
  return (
    <svg
      viewBox="0 0 1440 70"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute -top-[68px] left-0 h-[70px] w-full"
    >
      <path
        d="M0 70 L0 34 C 120 12, 210 46, 330 38 C 470 29, 540 4, 690 14 C 830 23, 900 52, 1030 44 C 1160 36, 1250 8, 1440 26 L1440 70 Z"
        fill={fill}
      />
    </svg>
  );
}

export function SectionHeader({
  eyebrow,
  emoji,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  emoji?: string;
  title: ReactNode;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative max-w-3xl">
      <Reveal>
        <span className="sticker" style={{ background: "var(--accent-soft)" }}>
          {emoji && <span aria-hidden="true">{emoji}</span>}
          <span className="label">{eyebrow}</span>
        </span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 text-balance text-[clamp(2.2rem,6vw,4rem)] text-ink">
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.12}>
          <p className="mt-4 max-w-xl text-pretty text-[1.15rem] leading-relaxed text-ink-soft">
            {lede}
          </p>
        </Reveal>
      )}
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Motion                                                              */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
      transition={{ ...POP, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Cards don't fade in — they pop, with a bit of rotation for personality. */
export function PopIn({
  children,
  delay = 0,
  rotate = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  rotate?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, scale: 0.82, y: 28, rotate: rotate + 6 }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ ...POP, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  step = 0.07,
}: {
  children: ReactNode;
  className?: string;
  step?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, margin: "-6% 0px" }}
      variants={{ shown: { transition: { staggerChildren: step } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={
        reduced
          ? undefined
          : {
              hidden: { opacity: 0, scale: 0.85, y: 26, rotate: rotate + 5 },
              shown: { opacity: 1, scale: 1, y: 0, rotate, transition: POP },
            }
      }
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Counter                                                             */
/* ------------------------------------------------------------------ */

export function Counter({
  value,
  display,
  className,
}: {
  value: number;
  display: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(reduced ? display : "");

  const decimals = display.match(/\.(\d+)/)?.[1].length ?? 0;
  const prefix = display.match(/^[^\d.]*/)?.[0] ?? "";
  const suffix = display.match(/[^\d.]*$/)?.[0] ?? "";

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: EASE,
      onUpdate: (v) => setShown(`${prefix}${v.toFixed(decimals)}${suffix}`),
      onComplete: () => setShown(display),
    });
    return () => controls.stop();
  }, [inView, reduced, value, decimals, prefix, suffix, display]);

  return (
    <span ref={ref} className={className}>
      {shown || display.replace(/\d/g, "0")}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Interaction                                                         */
/* ------------------------------------------------------------------ */

export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 280, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 280, damping: 16, mass: 0.4 });

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      if (Math.hypot(dx, dy) < Math.max(r.width, r.height) * 0.9) {
        x.set(dx * strength);
        y.set(dy * strength);
      } else {
        x.set(0);
        y.set(0);
      }
    };
    const reset = () => {
      x.set(0);
      y.set(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", reset);
    };
  }, [strength, x, y, reduced]);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={`inline-block ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

/** Tilts toward the pointer and lifts. Used on every card. */
export function Tilty({
  children,
  className = "",
  strength = 7,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateX(${-py * strength}deg) rotateY(${px * strength}deg) translateY(-4px)`;
    };
    const reset = () => {
      el.style.transform = "";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", reset);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", reset);
    };
  }, [strength, reduced]);

  return (
    <div
      ref={ref}
      className={`transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Atoms                                                               */
/* ------------------------------------------------------------------ */

export function Tag({
  children,
  color,
}: {
  children: ReactNode;
  color?: string;
}) {
  return (
    <span
      className="inline-flex items-center rounded-full border-2 border-ink px-3 py-1 text-[0.78rem] font-bold text-ink"
      style={{ background: color ?? "var(--accent-soft)" }}
    >
      {children}
    </span>
  );
}

export function BigButton({
  href,
  children,
  tone = "solid",
  external,
  onClick,
  type = "link",
}: {
  href?: string;
  children: ReactNode;
  tone?: "solid" | "paper";
  external?: boolean;
  onClick?: () => void;
  type?: "link" | "button" | "submit";
}) {
  const cls = `squish inline-flex items-center gap-2.5 rounded-full border-[2.5px] border-ink px-7 py-3.5 text-[1rem] font-bold shadow-[0_4px_0_0_#1A1033] ${
    tone === "solid" ? "text-white" : "bg-white text-ink"
  }`;
  const style = tone === "solid" ? { background: "var(--accent)" } : undefined;

  if (type !== "link") {
    return (
      <button type={type === "submit" ? "submit" : "button"} onClick={onClick} className={cls} style={style}>
        {children}
      </button>
    );
  }

  return (
    <a
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cls}
      style={style}
    >
      {children}
    </a>
  );
}
