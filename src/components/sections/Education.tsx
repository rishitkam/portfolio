"use client";

import { education } from "@/data/education";
import { navItems } from "@/data/nav";
import { accentVars, ACCENTS } from "@/lib/accents";
import { Section, SectionHeader, Stagger, StaggerItem, Tag, Tilty } from "@/components/ui";
import Sticker from "@/components/play/Sticker";

const sheet = navItems.find((n) => n.id === "education")!;

export default function Education() {
  return (
    <Section id="education" accent={sheet.accent} sheet={sheet.sheet}>
      <SectionHeader eyebrow="School" emoji="🎓" title="Where the maths came from." />

      <Stagger className="mt-12 grid gap-5 lg:grid-cols-2" step={0.08}>
        {education.map((e, i) => (
          <StaggerItem key={e.institution} className="h-full" rotate={i % 2 ? 1 : -1}>
            <Tilty strength={5}>
              <article style={accentVars(e.accent)} className="sheet flex h-full flex-col p-7">
                <div className="flex items-start justify-between gap-5">
                  <span
                    aria-hidden="true"
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-[2.5px] border-ink text-[1.6rem]"
                    style={{ background: "var(--accent-soft)" }}
                  >
                    {e.emoji}
                  </span>
                  <div
                    className="rounded-2xl border-[2.5px] border-ink px-4 py-2.5 text-center shadow-[0_3px_0_0_#1A1033]"
                    style={{ background: "var(--accent)" }}
                  >
                    <div className="font-display text-[1.5rem] font-bold leading-none text-white">
                      {e.metric}
                    </div>
                    <div className="mt-1 text-[0.66rem] font-bold uppercase tracking-wider text-white/85">
                      {e.metricLabel}
                    </div>
                  </div>
                </div>

                <h3 className="mt-6 text-[1.45rem] leading-tight text-ink">
                  {e.institution}
                </h3>
                <p className="mt-1.5 text-[1rem] font-semibold accent-text">
                  {e.qualification}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Tag color="#fff">{e.period}</Tag>
                  <Tag color="#fff">{e.place}</Tag>
                </div>

                <p className="mt-5 flex-1 text-[0.98rem] leading-relaxed text-ink-soft">
                  {e.detail}
                </p>
              </article>
            </Tilty>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-8 flex justify-center">
        <Sticker color={ACCENTS.lime.base} rotate={2}>
          📐 minor in maths — it shows up everywhere
        </Sticker>
      </div>
    </Section>
  );
}
