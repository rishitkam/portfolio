"use client";

import { useEffect, useRef } from "react";

/**
 * A drone crossing a cellular network on a known route. The cell it is in and
 * the next cell on the route are filled; the rest of the route is dashed.
 */
const W = 1200;
const H = 640;
const R = 118;
const r2 = (n: number) => Math.round(n * 100) / 100;

type P = { x: number; y: number };

const CELLS: P[] = [];
for (let row = -1; row < 5; row++) {
  for (let col = -1; col < 7; col++) {
    CELLS.push({
      x: r2(col * R * Math.sqrt(3) + (row % 2 ? (R * Math.sqrt(3)) / 2 : 0) + 20),
      y: r2(row * R * 1.5 + 50),
    });
  }
}

const hex = (c: P) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${r2(c.x + R * Math.cos(a))},${r2(c.y + R * Math.sin(a))}`;
  }).join(" ");

const KNOTS: P[] = [
  { x: -60, y: 560 },
  { x: 180, y: 480 },
  { x: 380, y: 250 },
  { x: 620, y: 200 },
  { x: 780, y: 400 },
  { x: 990, y: 440 },
  { x: 1120, y: 200 },
  { x: 1270, y: 70 },
];

const N = 400;
const ROUTE: P[] = Array.from({ length: N + 1 }, (_, k) => {
  const u = (k / N) * (KNOTS.length - 1);
  const i = Math.min(Math.floor(u), KNOTS.length - 2);
  const t = u - i;
  const at = (j: number) => KNOTS[Math.max(0, Math.min(KNOTS.length - 1, j))];
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  const f = (p: number, q: number, r: number, s: number) =>
    0.5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t * t * t);
  return { x: r2(f(a.x, b.x, c.x, d.x)), y: r2(f(a.y, b.y, c.y, d.y)) };
});

const nearest = (p: P) => {
  let best = 0;
  let min = Infinity;
  CELLS.forEach((c, i) => {
    const d = (c.x - p.x) ** 2 + (c.y - p.y) ** 2;
    if (d < min) {
      min = d;
      best = i;
    }
  });
  return best;
};
const SERVING = ROUTE.map(nearest);
const NEXT = SERVING.map((s, k) => SERVING.slice(k).find((n) => n !== s) ?? s);
const d = (pts: P[]) => "M" + pts.map((p) => `${p.x} ${p.y}`).join("L");
const START = 170;

export default function FlightPath() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = svg.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cells = root.querySelectorAll<SVGPolygonElement>("[data-cell]");
    const [flown, ahead, link, plan, drone] = ["flown", "ahead", "link", "plan", "drone"].map(
      (id) => root.querySelector<SVGElement>(`[data-part=${id}]`)!,
    );
    let raf = 0;
    let last = 0;
    let pos = START;

    const draw = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 0;
      last = now;
      pos = (pos + dt * 0.016) % N;
      const k = Math.floor(pos);
      const f = pos - k;
      const p = {
        x: ROUTE[k].x + (ROUTE[k + 1].x - ROUTE[k].x) * f,
        y: ROUTE[k].y + (ROUTE[k + 1].y - ROUTE[k].y) * f,
      };
      cells.forEach((c, i) => {
        const v = i === SERVING[k] ? "on" : i === NEXT[k] ? "next" : "";
        if (c.dataset.cell !== v) c.dataset.cell = v;
      });
      flown.setAttribute("d", d([...ROUTE.slice(0, k + 1), p]));
      ahead.setAttribute("d", d([p, ...ROUTE.slice(k + 1)]));
      const s = CELLS[SERVING[k]];
      const n = CELLS[NEXT[k]];
      link.setAttribute("d", `M${s.x} ${s.y}L${p.x} ${p.y}`);
      plan.setAttribute("d", `M${n.x} ${n.y}L${p.x} ${p.y}`);
      drone.setAttribute("transform", `translate(${p.x} ${p.y})`);
      raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(draw);
    });
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const p = ROUTE[START];
  const s = CELLS[SERVING[START]];
  const n = CELLS[NEXT[START]];
  return (
    <svg
      ref={svg}
      className="flight"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="A drone flying a planned route across a cellular network, with the next cell prepared before it arrives"
    >
      {CELLS.map((c, i) => (
        <polygon
          key={i}
          points={hex(c)}
          data-cell={i === SERVING[START] ? "on" : i === NEXT[START] ? "next" : ""}
        />
      ))}
      {CELLS.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r="5" className="mast" />
      ))}
      <path data-part="ahead" d={d(ROUTE.slice(START))} />
      <path data-part="flown" d={d(ROUTE.slice(0, START + 1))} />
      <path data-part="plan" d={`M${n.x} ${n.y}L${p.x} ${p.y}`} />
      <path data-part="link" d={`M${s.x} ${s.y}L${p.x} ${p.y}`} />
      <g data-part="drone" transform={`translate(${p.x} ${p.y})`}>
        <path d="M-15-15 15 15M15-15-15 15" />
        <circle cx="-15" cy="-15" r="9" />
        <circle cx="15" cy="-15" r="9" />
        <circle cx="-15" cy="15" r="9" />
        <circle cx="15" cy="15" r="9" />
      </g>
    </svg>
  );
}
