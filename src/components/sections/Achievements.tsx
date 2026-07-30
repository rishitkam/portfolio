"use client";

import { motion } from "framer-motion";
import { achievements, activities } from "@/data/achievements";
import { navItems } from "@/data/nav";
import { accentVars, ACCENTS } from "@/lib/accents";
import { useReducedMotion } from "@/lib/hooks";
import { celebrate } from "@/lib/play-state";
import {
  Counter,
  Section,
  SectionHeader,
  Stagger,
  StaggerItem,
  Tilty,
} from "@/components/ui";
import { Zigzag } from "@/components/play/Doodles";

const sheet = navItems.find((n) => n.id === "achievements")!;

export default function Achievements() {
  const reduced = useReducedMotion();

  // Clicking a trophy pops a small burst from that exact card.
  const pop = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    celebrate(r.left + r.width / 2, r.top + r.height / 2, 26);
  };

  return (
    <Section id="achievements" accent={sheet.accent} sheet={sheet.sheet}>
      <div className="relative">
        <SectionHeader
          eyebrow="Wins"
          emoji="🏆"
          title="Receipts."
          lede="Click one. Go on."
        />
        <Zigzag
          className="absolute right-0 top-6 hidden h-10 w-32 lg:block"
          color={ACCENTS.tangerine.base}
          delay={0.3}
        />
      </div>

      <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" step={0.07}>
        {achievements.map((a, i) => (
          <StaggerItem key={a.label} className="h-full" rotate={i % 2 ? 1.2 : -1.2}>
            <motion.button
              type="button"
              onClick={pop}
              style={accentVars(a.accent)}
              whileHover={reduced ? undefined : { y: -8, rotate: 0, scale: 1.03 }}
              whileTap={reduced ? undefined : { scale: 0.95 }}
              className="sheet-tint h-full w-full cursor-pointer p-6 text-left"
            >
              <span className="text-4xl" aria-hidden="true">
                {a.emoji}
              </span>
              <div className="mt-3 label text-ink-faint">{a.label}</div>
              <Counter
                value={a.value}
                display={a.display}
                className="mt-1 block font-display text-[2.6rem] font-bold leading-none text-ink"
              />
              <p className="mt-3 text-[0.88rem] font-medium leading-relaxed text-ink-soft">
                {a.note}
              </p>
            </motion.button>
          </StaggerItem>
        ))}
      </Stagger>

      <h3 className="mt-12 label text-ink-faint">Outside the transcript</h3>
      <Stagger className="mt-4 grid gap-3 md:grid-cols-2" step={0.05}>
        {activities.map((a, i) => (
          <StaggerItem key={a.title} rotate={i % 2 ? 0.6 : -0.6}>
            <Tilty strength={4}>
              <div
                style={accentVars(a.accent)}
                className="sheet flex h-full items-start gap-4 p-5"
              >
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-[2.5px] border-ink text-xl"
                  style={{ background: "var(--accent-soft)" }}
                >
                  {a.emoji}
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[0.72rem] font-bold text-ink-faint">
                    {a.period}
                  </div>
                  <h4 className="mt-1 font-display text-[1.05rem] font-bold leading-snug text-ink">
                    {a.title}
                  </h4>
                  <p className="mt-0.5 text-[0.88rem] text-ink-soft">{a.detail}</p>
                </div>
              </div>
            </Tilty>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
