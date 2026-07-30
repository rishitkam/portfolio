"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import { navItems } from "@/data/nav";
import { accentVars, ACCENTS } from "@/lib/accents";
import { useReducedMotion } from "@/lib/hooks";
import { Section, SectionHeader, Stagger, StaggerItem, Tilty } from "@/components/ui";
import { Sparkle } from "@/components/play/Doodles";

const sheet = navItems.find((n) => n.id === "skills")!;

export default function Skills() {
  const reduced = useReducedMotion();

  return (
    <Section id="skills" accent={sheet.accent} sheet={sheet.sheet}>
      <div className="relative">
        <SectionHeader
          eyebrow="Skills"
          emoji="🛠️"
          title="The toolbox."
          lede="Grouped by what they're for — not by which logo looks best."
        />
        <Sparkle
          className="absolute right-4 top-0 hidden h-14 w-14 lg:block"
          color={ACCENTS.sunshine.base}
          delay={0.3}
        />
      </div>

      <Stagger className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3" step={0.06}>
        {skillGroups.map((g, gi) => (
          <StaggerItem key={g.id} className="h-full" rotate={gi % 2 ? 0.7 : -0.7}>
            <Tilty strength={5}>
              <article style={accentVars(g.accent)} className="sheet h-full p-6">
                <div className="flex items-start gap-3">
                  <motion.span
                    aria-hidden="true"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-[2.5px] border-ink text-[1.4rem]"
                    style={{ background: "var(--accent)" }}
                    whileHover={
                      reduced ? undefined : { rotate: [0, -16, 16, 0], scale: 1.14 }
                    }
                    transition={{ duration: 0.5 }}
                  >
                    {g.emoji}
                  </motion.span>
                  <div>
                    <h3 className="text-[1.2rem] leading-tight text-ink">{g.label}</h3>
                    <p className="mt-1 text-[0.88rem] font-medium text-ink-faint">
                      {g.caption}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {g.items.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={reduced ? false : { opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-6%" }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 18,
                        delay: Math.min(i * 0.025, 0.4),
                      }}
                      whileHover={reduced ? undefined : { y: -3, scale: 1.08 }}
                      className="cursor-default rounded-full border-2 border-ink px-2.5 py-1.5 text-[0.78rem] font-bold"
                      style={{
                        background: "var(--accent-soft)",
                        color: "var(--accent-ink)",
                      }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </article>
            </Tilty>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
