import type { Work } from "@/data/work";

export default function Bars({ bars }: { bars: NonNullable<Work["bars"]> }) {
  const max = Math.max(...bars.items.map((b) => b.value));
  return (
    <figure className="bars">
      <figcaption>{bars.title}</figcaption>
      <ul>
        {bars.items.map((b) => (
          <li key={b.label} className={b.ours ? "ours" : undefined}>
            <span>{b.label}</span>
            <span className="track">
              <span style={{ width: `${(b.value / max) * 100}%` }} />
            </span>
            <span className="val">
              {b.value.toFixed(1)}
              {bars.unit}
            </span>
          </li>
        ))}
      </ul>
      {bars.note && <p className="note">{bars.note}</p>}
    </figure>
  );
}
