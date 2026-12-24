"use client";

import { useEffect, useRef } from "react";

/**
 * A slow poisoning attack. Poisoned traffic sits just inside the edge of what
 * a detector accepts and pulls it towards the attack. An ordinary detector is
 * walked all the way there; FOA moves a fixed distance and stops.
 */
const HOME = { x: 370, y: 335 };
const GOAL = { x: 890, y: 300 };
const R = 185;
const HELD = 0.09;
const PERIOD = 13000;
const r1 = (n: number) => Math.round(n * 10) / 10;

let seed = 7;
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const cloud = (n: number, spread: number) =>
  Array.from({ length: n }, () => {
    const a = rand() * Math.PI * 2;
    const d = Math.pow(rand(), 0.7) * spread;
    return { x: r1(Math.cos(a) * d), y: r1(Math.sin(a) * d) };
  });

const NORMAL = cloud(150, 158).map((p) => ({ x: r1(HOME.x + p.x), y: r1(HOME.y + p.y) }));
const ATTACK = cloud(34, 72).map((p) => ({ x: r1(GOAL.x + 70 + p.x), y: r1(GOAL.y + p.y) }));
const ANGLE = Math.atan2(GOAL.y - HOME.y, GOAL.x - HOME.x);
const POISON = Array.from({ length: 22 }, () => {
  const a = ANGLE + (rand() - 0.5) * 1.1;
  const d = R * (0.78 + rand() * 0.17);
  return { x: r1(Math.cos(a) * d), y: r1(Math.sin(a) * d) };
});

const along = (k: number) => ({
  x: r1(HOME.x + (GOAL.x - HOME.x) * k),
  y: r1(HOME.y + (GOAL.y - HOME.y) * k),
});
const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = (t: number) => Math.max(0, Math.min(1, t));

/** Positions at time t in 0..1. Also used for the still frame. */
function frame(t: number) {
  const pull = smooth(clamp((t - 0.08) / 0.6));
  return {
    walked: along(pull),
    held: along(HELD * (1 - Math.exp(-pull * 9))),
    show: Math.min(clamp(t / 0.05), clamp((1 - t) / 0.05)),
  };
}
const STILL = frame(0.75);
const move = (p: { x: number; y: number }) => `translate(${p.x} ${p.y})`;

export default function Fleet() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = svg.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const part = (id: string) => root.querySelector<SVGElement>(`[data-part=${id}]`)!;
    const [walked, held, stage] = ["walked", "held", "stage"].map(part);
    const attack = root.querySelectorAll<SVGCircleElement>("[data-attack]");
    let raf = 0;
    let last = 0;
    let clock = 0;

    const draw = (now: number) => {
      clock = (clock + (last ? Math.min(now - last, 50) : 0)) % PERIOD;
      last = now;
      const f = frame(clock / PERIOD);
      walked.setAttribute("transform", move(f.walked));
      held.setAttribute("transform", move(f.held));
      stage.style.opacity = String(f.show);
      attack.forEach((c, i) => {
        const missed = Math.hypot(ATTACK[i].x - f.walked.x, ATTACK[i].y - f.walked.y) < R;
        c.dataset.attack = missed ? "missed" : "";
      });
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

  return (
    <svg
      ref={svg}
      className="fleet"
      viewBox="0 0 1200 640"
      role="img"
      aria-label="Under a slow poisoning attack, an ordinary detector drifts until it accepts the attack as normal, while FOA stays with normal traffic"
    >
      {NORMAL.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4.5" className="normal" />
      ))}
      {ATTACK.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="6"
          data-attack={Math.hypot(p.x - STILL.walked.x, p.y - STILL.walked.y) < R ? "missed" : ""}
        />
      ))}
      <text x={GOAL.x + 70} y={GOAL.y + 122} className="attack">Attack</text>
      <g data-part="stage">
        <g data-part="walked" transform={move(STILL.walked)}>
          <circle r={R} className="edge" />
          {POISON.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="5" className="poison" />
          ))}
          <text y={-R - 22}>Ordinary detector</text>
        </g>
        <g data-part="held" transform={move(STILL.held)}>
          <circle r={R} className="edge" />
          <text y={R + 48}>FOA</text>
        </g>
      </g>
    </svg>
  );
}
