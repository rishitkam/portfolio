"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { experience, type Role } from "@/data/experience";
import { navItems } from "@/data/nav";
import { accentVars, ACCENTS } from "@/lib/accents";
import { useReducedMotion } from "@/lib/hooks";
import {
  Section,
  SectionHeader,
  Stagger,
  StaggerItem,
  Tag,
  Tilty,
} from "@/components/ui";
import { Swirl } from "@/components/play/Doodles";
import Sticker from "@/components/play/Sticker";

const sheet = navItems.find((n) => n.id === "experience")!;

function RoleBlock({ role }: { role: Role }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 78%", "end 62%"],
  });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      {/* Badge */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 26, rotate: -1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: -0.6 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        style={accentVars("sky")}
        className="sheet mt-12 p-7 sm:p-9"
      >
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
          <div>
            <h3 className="text-[clamp(1.7rem,3.4vw,2.4rem)] text-ink">
              {role.role}
            </h3>
            <p className="mt-2 text-[1.05rem] font-semibold text-ink-soft">
              {role.org} <span className="text-ink-faint">· {role.parent}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Tag color={ACCENTS.sunshine.base}>{role.period}</Tag>
            <Tag color="#fff">{role.place}</Tag>
          </div>
        </div>

        <p className="mt-5 text-[1.2rem] font-semibold leading-snug text-ink">
          {role.blurb}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {role.stack.map((s) => (
            <li key={s}>
              <span className="sticker">{s}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Streams on a spine that fills as you read */}
      <div ref={trackRef} className="relative mt-5">
        <span
          aria-hidden="true"
          className="absolute left-[30px] top-8 hidden h-[calc(100%-4rem)] w-[3px] rounded bg-ink/12 sm:block"
        />
        <motion.span
          aria-hidden="true"
          className="absolute left-[30px] top-8 hidden w-[3px] origin-top rounded sm:block"
          style={{
            height: "calc(100% - 4rem)",
            scaleY: reduced ? 1 : fill,
            background: ACCENTS.sky.base,
          }}
        />

        <Stagger className="space-y-4" step={0.06}>
          {role.streams.map((s, i) => (
            <StaggerItem key={s.title} rotate={i % 2 ? 0.5 : -0.5}>
              <Tilty strength={4}>
                <article
                  style={accentVars(s.accent)}
                  className="sheet relative p-6 sm:p-7 sm:pl-24"
                >
                  {/* Spine node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[13px] top-7 hidden h-10 w-10 place-items-center rounded-full border-[2.5px] border-ink text-lg sm:grid"
                    style={{ background: "var(--accent)" }}
                  >
                    {s.emoji}
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xl sm:hidden" aria-hidden="true">
                      {s.emoji}
                    </span>
                    <h4 className="text-[1.35rem] text-ink">{s.title}</h4>
                    {s.projectId && (
                      <a
                        href={`#${s.projectId}`}
                        className="sticker text-[0.75rem]"
                        style={{ background: "var(--accent-soft)" }}
                      >
                        case study
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="mt-2 text-[1.02rem] font-medium text-ink-soft">
                    {s.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.points.map((pt) => (
                      <li
                        key={pt}
                        className="rounded-xl border-2 border-ink/12 px-3 py-2 text-[0.9rem] font-medium text-ink-soft"
                        style={{ background: "var(--accent-soft)" }}
                      >
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilty>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </>
  );
}

export default function Experience() {
  return (
    <Section id="experience" accent={sheet.accent} sheet={sheet.sheet}>
      <div className="relative">
        <SectionHeader
          eyebrow="Work"
          emoji="💼"
          title="One internship. Two platforms in production."
        />
        <Swirl
          className="absolute -top-4 right-0 hidden h-20 w-32 lg:block"
          color={ACCENTS.tangerine.base}
          delay={0.3}
        />
      </div>

      {experience.map((role) => (
        <RoleBlock key={role.id} role={role} />
      ))}

      <div className="mt-8 flex justify-center">
        <Sticker color={ACCENTS.lime.base} rotate={-3}>
          🎧 also: sat in a lot of meetings, actually listened
        </Sticker>
      </div>
    </Section>
  );
}
