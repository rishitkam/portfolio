"use client";

import { useEffect, useRef } from "react";
import { ACCENT_KEYS, ACCENTS } from "@/lib/accents";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";
import { play } from "@/lib/play-state";

type Blob = { x: number; y: number; vx: number; vy: number; r: number; c: string; life: number };
type Confetti = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  c: string;
  life: number;
  w: number;
  h: number;
};

/**
 * One canvas doing two jobs: a soft trail of colour that follows the pointer,
 * and confetti when something on the page decides to celebrate.
 *
 * Both are decorative, both are skipped entirely on touch and under
 * reduced-motion, and the canvas never intercepts a click.
 */
export default function CursorFun() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    document.body.dataset.cursor = "on";

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const blobs: Blob[] = [];
    const confetti: Confetti[] = [];
    const pointer = { x: w / 2, y: h / 2, px: w / 2, py: h / 2 };
    const ring = { x: w / 2, y: h / 2, scale: 1 };
    let hovering = false;
    let raf = 0;
    let spawnAccumulator = 0;

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      hovering =
        (e.target as HTMLElement).closest("a, button, [data-hover]") !== null;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Anything on the page can ask for a party.
    const burst = (x: number, y: number, count = 46) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 3 + Math.random() * 7;
        confetti.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.35,
          c: ACCENTS[ACCENT_KEYS[i % ACCENT_KEYS.length]].base,
          life: 1,
          w: 6 + Math.random() * 7,
          h: 9 + Math.random() * 8,
        });
      }
    };
    play.burst = burst;

    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      // Trail — spawn proportional to pointer speed so slow moves stay calm.
      const dx = pointer.x - pointer.px;
      const dy = pointer.y - pointer.py;
      const speed = Math.hypot(dx, dy);
      pointer.px = pointer.x;
      pointer.py = pointer.y;

      spawnAccumulator += speed;
      while (spawnAccumulator > 26 && blobs.length < 60) {
        spawnAccumulator -= 26;
        blobs.push({
          x: pointer.x + (Math.random() - 0.5) * 14,
          y: pointer.y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1 - 0.35,
          r: 9 + Math.random() * 16,
          c: ACCENTS[ACCENT_KEYS[Math.floor(Math.random() * ACCENT_KEYS.length)]]
            .base,
          life: 1,
        });
      }

      ctx.globalCompositeOperation = "source-over";
      for (let i = blobs.length - 1; i >= 0; i--) {
        const b = blobs[i];
        b.x += b.vx;
        b.y += b.vy;
        b.life -= 0.022;
        if (b.life <= 0) {
          blobs.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = b.life * 0.4;
        ctx.fillStyle = b.c;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
        ctx.fill();
      }

      // Confetti — gravity, drag, spin.
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.vy += 0.28;
        c.vx *= 0.985;
        c.vy *= 0.985;
        c.x += c.vx;
        c.y += c.vy;
        c.rot += c.vr;
        c.life -= 0.009;
        if (c.life <= 0 || c.y > h + 60) {
          confetti.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, c.life * 1.6);
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.c;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      // Cursor ring
      ring.x += (pointer.x - ring.x) * 0.18;
      ring.y += (pointer.y - ring.y) * 0.18;
      const target = hovering ? 1.9 : 1;
      ring.scale += (target - ring.scale) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${ring.scale})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      delete document.body.dataset.cursor;
      play.burst = undefined;
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90]"
        style={{ mixBlendMode: "multiply" }}
      />
      <div className="pointer-events-none fixed inset-0 z-[95]" aria-hidden="true">
        <div
          ref={ringRef}
          className="absolute left-0 top-0 h-9 w-9 rounded-full border-[2.5px] border-ink"
        />
        <div
          ref={dotRef}
          className="absolute left-0 top-0 h-2 w-2 rounded-full bg-ink"
        />
      </div>
    </>
  );
}
