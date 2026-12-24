import { detection } from "@/data/foa-detection";

const W = 1100;
const H = 380;
const x = (c: number) => Math.round((c / 239) * W * 10) / 10;
const y = (v: number) => Math.round((H - (v / 100) * H) * 10) / 10;
const path = (pts: number[][]) => "M" + pts.map(([c, v]) => `${x(c)} ${y(v)}`).join("L");

const OTHERS = ["frozen", "kl", "auto"] as const;

export default function Detection() {
  return (
    <figure className="detection">
      <figcaption>Share of real attacks still caught while a device is being poisoned</figcaption>
      <div className="plot">
        <svg viewBox={`0 -6 ${W} ${H + 12}`} preserveAspectRatio="none" role="img" aria-label="FOA keeps catching every attack. RTTAD falls to 0% and the alarm switch-off to 14%.">
          {[0, 50, 100].map((v) => (
            <path key={v} d={`M0 ${y(v)}H${W}`} className="gridline" />
          ))}
          {OTHERS.map((k) => (
            <path key={k} d={path(detection[k])} className={k} />
          ))}
          <path d={`M0 ${y(100)}H${W}`} className="foa" />
        </svg>
        <span className="foa" style={{ top: 0 }}>FOA 100%</span>
        <span style={{ top: "85.7%" }}>Switch-off 14%</span>
        <span style={{ top: "100%" }}>RTTAD 0%</span>
      </div>
      <p>
        Average over 240 learning cycles, with the attacker holding 30% of the device’s traffic. The green line is
        WARDEN, which recovers here but raises false alarms on 21.6% of traffic across these tests, against 0.8% for
        FOA.
      </p>
    </figure>
  );
}
