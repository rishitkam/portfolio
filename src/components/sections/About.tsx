"use client";

import { motion } from "framer-motion";
import { principles } from "@/data/profile";
import { navItems } from "@/data/nav";
import { projects } from "@/data/projects";
import { accentVars, ACCENTS } from "@/lib/accents";
import { useReducedMotion } from "@/lib/hooks";
import { Section, SectionHeader, Stagger, StaggerItem, Tilty } from "@/components/ui";
import { CircleScribble } from "@/components/play/Doodles";
import Sticker from "@/components/play/Sticker";

const sheet = navItems.find((n) => n.id === "about")!;

/*
  Pulled from the project data rather than typed out here, so editing a
  benchmark number in one place can never leave this claim contradicting it.
*/
const invoice = projects.find((p) => p.id === "invoice-ai");
const gain =
  invoice?.metrics.find((m) => m.label.toLowerCase().includes("points"))?.value ??
  "";
const noCloud =
  invoice?.compare?.rows.find((r) => r.label.toLowerCase().includes("no cloud"))
    ?.value ?? "";

export default function About() {
  const reduced = useReducedMotion();

  return (
    <Section id="about" accent={sheet.accent} sheet={sheet.sheet}>
      <SectionHeader
        eyebrow="About"
        emoji="✨"
        title={
          <>
            Four things I&nbsp;
            <span className="relative inline-block">
              actually
              <CircleScribble
                className="absolute -inset-x-4 -inset-y-3 h-[150%] w-[128%]"
                color={ACCENTS.bubblegum.base}
                strokeWidth={4}
                delay={0.4}
              />
            </span>
            &nbsp;believe.
          </>
        }
      />

      <Stagger className="mt-12 grid gap-4 md:grid-cols-2" step={0.08}>
        {principles.map((p, i) => (
          <StaggerItem key={p.id} rotate={i % 2 ? 0.7 : -0.7}>
            <Tilty>
              <article
                style={accentVars(p.accent)}
                className="sheet group h-full p-7"
              >
                <motion.span
                  aria-hidden="true"
                  className="inline-grid h-14 w-14 place-items-center rounded-2xl border-[2.5px] border-ink text-[1.6rem]"
                  style={{ background: "var(--accent-soft)" }}
                  whileHover={reduced ? undefined : { rotate: [0, -14, 14, 0], scale: 1.12 }}
                  transition={{ duration: 0.5 }}
                >
                  {p.emoji}
                </motion.span>

                <h3 className="mt-5 text-[1.45rem] leading-tight text-ink">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-pretty text-[1.02rem] leading-relaxed text-ink-soft">
                  {p.body}
                </p>
              </article>
            </Tilty>
          </StaggerItem>
        ))}
      </Stagger>

      {/* The receipt */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 30, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: -0.8 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        style={accentVars("grape")}
        className="sheet mt-5 flex flex-col items-start gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9"
      >
        <p className="max-w-2xl text-[1.25rem] font-semibold leading-snug text-ink">
          Two 7B models added{" "}
          <span className="marker" style={{ "--marker": ACCENTS.sunshine.base } as React.CSSProperties}>
            {gain} points
          </span>{" "}
          on top of a paid cloud service — and held {noCloud} with it switched
          off entirely.
        </p>
        <Sticker color={ACCENTS.grape.base} rotate={4} className="!text-white">
          <a href="#invoice-ai">show me →</a>
        </Sticker>
      </motion.div>
    </Section>
  );
}
