"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** How far the magnification reaches, in pixels. */
const REACH = 190;

/** Grows the items near the pointer, like the macOS Dock. Items opt in with `data-dock`. */
export default function Dock({ axis, className, children }: { axis: "x" | "y"; className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const items = () => box.current?.querySelectorAll<HTMLElement>("[data-dock]") ?? [];

  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const at = axis === "x" ? e.clientX : e.clientY;
    items().forEach((el) => {
      const r = el.getBoundingClientRect();
      const mid = axis === "x" ? r.left + r.width / 2 : r.top + r.height / 2;
      const d = Math.min(Math.abs(at - mid) / REACH, 1);
      el.style.setProperty("--near", ((1 + Math.cos(d * Math.PI)) / 2).toFixed(3));
    });
  };
  const leave = () => items().forEach((el) => el.style.removeProperty("--near"));

  return (
    <div ref={box} className={className} data-axis={axis} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
