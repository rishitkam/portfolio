"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { hrefFor, work } from "@/data/work";
import Icon from "./Icon";

const N = work.length;
const mod = (n: number, m: number) => ((n % m) + m) % m;
/** Each row starts five projects further on, so repeats never line up. */
const pick = (i: number, j: number) => work[mod(i + j * 5, N)];
const KEY = "canvas-position";

type View = { i0: number; i1: number; j0: number; j1: number; cell: number };

function viewAt(x: number, y: number, w: number, h: number): View {
  const cell = w < 640 ? 138 : 212;
  return {
    i0: Math.floor(x / cell) - 1,
    i1: Math.ceil((x + w) / cell),
    j0: Math.floor(y / cell) - 1,
    j1: Math.ceil((y + h) / cell),
    cell,
  };
}

export default function Canvas() {
  const stage = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 70, y: 40, vx: 0, vy: 0 });
  const raf = useRef(0);
  const [view, setView] = useState<View>(() => viewAt(70, 40, 1440, 900));

  const paint = useCallback(() => {
    const el = stage.current;
    if (!el || !plane.current) return;
    const { x, y } = pos.current;
    plane.current.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
    const v = viewAt(x, y, el.clientWidth, el.clientHeight);
    setView((o) =>
      o.i0 === v.i0 && o.i1 === v.i1 && o.j0 === v.j0 && o.j1 === v.j1 && o.cell === v.cell ? o : v,
    );
  }, []);

  useEffect(() => {
    const el = stage.current!;
    const p = pos.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      if (Number.isFinite(saved?.x) && Number.isFinite(saved?.y)) Object.assign(p, saved);
    } catch {}
    paint();

    const stop = () => cancelAnimationFrame(raf.current);
    const glide = () => {
      let last = performance.now();
      const step = (now: number) => {
        const dt = Math.min(now - last, 40);
        last = now;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const k = Math.exp(-dt / 320);
        p.vx *= k;
        p.vy *= k;
        paint();
        if (Math.hypot(p.vx, p.vy) > 0.01) raf.current = requestAnimationFrame(step);
      };
      stop();
      raf.current = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      stop();
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? el.clientHeight : 1;
      const sideways = e.shiftKey && !e.deltaX;
      p.x += (sideways ? e.deltaY : e.deltaX) * unit;
      p.y += (sideways ? 0 : e.deltaY) * unit;
      paint();
    };

    let drag: { id: number; x: number; y: number; t: number; moved: number } | null = null;
    let blockClick = false;
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || !e.isPrimary) return;
      stop();
      blockClick = false;
      p.vx = p.vy = 0;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, moved: 0 };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      const dt = Math.max(e.timeStamp - drag.t, 1);
      drag.moved += Math.hypot(dx, dy);
      if (drag.moved > 6 && !blockClick) {
        // Capture only once it is a drag, so a plain click still reaches the link.
        blockClick = true;
        el.setPointerCapture(e.pointerId);
        el.dataset.dragging = "";
      }
      p.x -= dx;
      p.y -= dy;
      p.vx = p.vx * 0.6 - (dx / dt) * 0.4;
      p.vy = p.vy * 0.6 - (dy / dt) * 0.4;
      Object.assign(drag, { x: e.clientX, y: e.clientY, t: e.timeStamp });
      paint();
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const still = e.timeStamp - drag.t > 80;
      drag = null;
      delete el.dataset.dragging;
      if (!still && !calm.matches && blockClick) glide();
    };
    const onClick = (e: MouseEvent) => {
      if (blockClick) {
        e.preventDefault();
        e.stopPropagation();
        blockClick = false;
      }
    };
    const onKey = (e: KeyboardEvent) => {
      const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!by || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      if (calm.matches) {
        p.x += by[0] * 160;
        p.y += by[1] * 160;
        paint();
      } else {
        p.vx = by[0] * 0.55;
        p.vy = by[1] * 0.55;
        glide();
      }
    };

    const ro = new ResizeObserver(paint);
    ro.observe(el);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClick, true);
    window.addEventListener("keydown", onKey);
    return () => {
      stop();
      ro.disconnect();
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClick, true);
      window.removeEventListener("keydown", onKey);
      try {
        sessionStorage.setItem(KEY, JSON.stringify({ x: p.x, y: p.y }));
      } catch {}
    };
  }, [paint]);

  const tiles = [];
  for (let j = view.j0; j <= view.j1; j++) {
    for (let i = view.i0; i <= view.i1; i++) {
      const w = pick(i, j);
      tiles.push(
        <Link
          key={`${i}:${j}`}
          href={hrefFor(w)}
          prefetch={false}
          draggable={false}
          tabIndex={-1}
          className="tile"
          style={{
            left: i * view.cell + (mod(j, 2) ? view.cell / 2 : 0),
            top: j * view.cell,
            width: view.cell,
            height: view.cell,
          }}
        >
          <Icon slug={w.slug} />
          <span>{w.name}</span>
        </Link>,
      );
    }
  }

  // The plane repeats every project, so assistive tech and Tab use the list view instead.
  return (
    <div ref={stage} className="stage" aria-hidden="true">
      <div ref={plane} className="plane" style={{ transform: "translate3d(-70px, -40px, 0)" }}>
        {tiles}
      </div>
    </div>
  );
}
