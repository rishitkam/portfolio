import type { ReactNode } from "react";

type BoxProps = {
  x: number;
  y: number;
  w: number;
  h?: number;
  t: string;
  /** Second line, smaller. */
  s?: string;
  kind?: "solid" | "ghost" | "plain";
  r?: number;
};

/** A labelled box. x and y are its top left corner. */
export function Box({ x, y, w, h = 56, t, s, kind, r = 0 }: BoxProps) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g data-kind={kind}>
      <rect className="node" x={x} y={y} width={w} height={h} rx={r} />
      <text className="t" x={cx} y={s ? cy - 4 : cy + 5}>
        {t}
      </text>
      {s && (
        <text className="s" x={cx} y={cy + 16}>
          {s}
        </text>
      )}
    </g>
  );
}

/** A connector. Ends in an arrowhead unless `plain`. */
export function Line({ d, dash, plain, soft }: { d: string; dash?: boolean; plain?: boolean; soft?: boolean }) {
  return (
    <path
      className="line"
      d={d}
      data-dash={dash || undefined}
      data-soft={soft || undefined}
      markerEnd={plain ? undefined : "url(#tip)"}
    />
  );
}

export function Text({
  x,
  y,
  at = "start",
  big,
  strong,
  children,
}: {
  x: number;
  y: number;
  at?: "start" | "middle" | "end";
  big?: boolean;
  strong?: boolean;
  children: ReactNode;
}) {
  return (
    <text className={strong ? "t" : "s"} x={x} y={y} style={{ textAnchor: at, fontSize: big ? 21 : undefined }}>
      {children}
    </text>
  );
}

/** Every diagram is 1100 units wide. On phones it scrolls sideways so the labels stay readable. */
export function Sheet({ h, children }: { h: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 1100 ${h}`} aria-hidden="true">
      <defs>
        <marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
          <path className="tip" d="M0 0 10 5 0 10Z" />
        </marker>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path className="hatch" d="M0 0V7" />
        </pattern>
      </defs>
      {children}
    </svg>
  );
}
