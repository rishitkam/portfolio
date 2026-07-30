"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { projects, type Project } from "@/data/projects";
import { navItems } from "@/data/nav";
import { accentVars, ACCENTS } from "@/lib/accents";
import { useOnceInView, useReducedMotion } from "@/lib/hooks";
import { celebrate } from "@/lib/play-state";
import {
  PopIn,
  Section,
  SectionHeader,
  Stagger,
  StaggerItem,
  Tilty,
} from "@/components/ui";
import { GitHubMark } from "@/components/icons";
import { Speed } from "@/components/play/Doodles";
import Sticker from "@/components/play/Sticker";

const sheet = navItems.find((n) => n.id === "projects")!;
const POP = { type: "spring", stiffness: 240, damping: 18 } as const;

/* ------------------------------------------------------------------ */

function RepoLink({ project }: { project: Project }) {
  if (!project.repo) return null;
  return (
    <a
      href={project.repo}
      target="_blank"
      rel="noopener noreferrer"
      className="squish inline-flex max-w-full items-center gap-2 rounded-full border-[2.5px] border-ink bg-white px-4 py-2.5 font-mono text-[0.8rem] font-bold text-ink shadow-[0_3px_0_0_#1A1033]"
    >
      <GitHubMark className="h-4 w-4 shrink-0" />
      <span className="min-w-0 break-all">{project.repoLabel}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}

/** The ladder, as a row of stacked cards rather than prose. */
function Pipeline({ project }: { project: Project }) {
  if (!project.pipeline) return null;
  return (
    <div className="mt-8">
      <h4 className="label text-ink-faint">The ladder ↓</h4>
      <Stagger className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5" step={0.06}>
        {project.pipeline.map((stage, i) => (
          <StaggerItem key={stage.name} rotate={i % 2 ? 1 : -1}>
            <div className="h-full rounded-2xl border-[2.5px] border-ink bg-white p-4 shadow-[0_3px_0_0_#1A1033]">
              <div className="text-2xl" aria-hidden="true">
                {stage.emoji}
              </div>
              <div className="mt-2 font-display text-[1.05rem] font-bold text-ink">
                {stage.name}
              </div>
              <p className="mt-1 text-[0.85rem] leading-snug text-ink-soft">
                {stage.detail}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {stage.timing && (
                  <span className="rounded-full bg-ink/6 px-2 py-0.5 font-mono text-[0.7rem] font-bold text-ink-soft">
                    {stage.timing}
                  </span>
                )}
                {stage.score && (
                  <span
                    className="rounded-full px-2 py-0.5 font-mono text-[0.7rem] font-bold"
                    style={{
                      background: "var(--accent-soft)",
                      color: "var(--accent-ink)",
                    }}
                  >
                    {stage.score}
                  </span>
                )}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

/** Accuracy as bars you can read in one glance. */
function Scoreboard({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  if (!project.compare) return null;

  return (
    <div className="mt-8">
      <h4 className="label text-ink-faint">Same benchmark, different models</h4>
      <ul className="mt-4 space-y-2.5">
        {project.compare.rows.map((row, i) => {
          const pct = parseFloat(row.value);
          return (
            <motion.li
              key={row.label}
              initial={reduced ? false : { opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ ...POP, delay: i * 0.08 }}
              className="rounded-2xl border-[2.5px] border-ink p-3.5 sm:p-4"
              style={{
                background: row.emphasis ? "var(--accent-soft)" : "#fff",
                boxShadow: row.emphasis ? "0 4px 0 0 #1A1033" : "0 3px 0 0 #1A1033",
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="text-[0.95rem] font-semibold leading-snug text-ink-soft">
                  {row.emphasis && <span aria-hidden="true">🏆 </span>}
                  {row.label}
                </span>
                <span
                  className="font-mono text-[1.15rem] font-bold"
                  style={{ color: row.emphasis ? "var(--accent-ink)" : "#1A1033" }}
                >
                  {row.value}
                </span>
              </div>
              <div className="mt-2.5 h-3 overflow-hidden rounded-full border-2 border-ink bg-white">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: row.emphasis
                      ? "var(--accent)"
                      : ACCENTS.sky.base,
                  }}
                  initial={reduced ? false : { width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true, margin: "-8%" }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-3 text-[0.85rem] text-ink-faint">{project.compare.caption}</p>
    </div>
  );
}

/** The blooper reel, hidden until asked for. */
function Notes({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  if (!project.notes) return null;

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="squish inline-flex items-center gap-2 rounded-full border-[2.5px] border-ink bg-white px-5 py-2.5 text-[0.92rem] font-bold text-ink shadow-[0_3px_0_0_#1A1033]"
      >
        🙈 {open ? "Hide" : "Show"} the blooper reel
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <Stagger className="mt-4 grid gap-3 sm:grid-cols-2" step={0.06}>
          {project.notes.map((n, i) => (
            <StaggerItem key={n.title} rotate={i % 2 ? 0.8 : -0.8}>
              <div className="h-full rounded-2xl border-[2.5px] border-ink bg-white p-5 shadow-[0_3px_0_0_#1A1033]">
                <span className="text-2xl" aria-hidden="true">
                  {n.emoji}
                </span>
                <h5 className="mt-2 font-display text-[1.05rem] font-bold text-ink">
                  {n.title}
                </h5>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft">
                  {n.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      )}
      {!reduced && open && (
        <p className="mt-3 text-[0.82rem] text-ink-faint">
          Every one of these cost me a day. Worth it.
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function BigProject({ project, index }: { project: Project; index: number }) {
  // The headline project throws a little party when you reach it.
  const onReach = useCallback(
    (el: HTMLDivElement) => {
      if (index !== 0) return;
      const r = el.getBoundingClientRect();
      celebrate(r.left + r.width / 2, r.top + 40, 34);
    },
    [index],
  );
  const partyRef = useOnceInView<HTMLDivElement>(onReach);

  return (
    <PopIn rotate={index % 2 ? 0.4 : -0.4}>
      <article
        id={project.id}
        style={accentVars(project.accent)}
        className="sheet scroll-mt-32 overflow-hidden"
      >
        {/* Header band */}
        <div
          ref={partyRef}
          className="relative border-b-[2.5px] border-ink px-7 pb-7 pt-8 sm:px-9"
          style={{ background: "var(--accent-soft)" }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="sticker" style={{ background: "#fff" }}>
              {project.year}
            </span>
            {project.context && (
              <span className="sticker" style={{ background: "var(--accent)", color: "#fff" }}>
                {project.context}
              </span>
            )}
          </div>

          <h3 className="mt-4 flex flex-wrap items-center gap-3 text-[clamp(2rem,4.6vw,3.2rem)] text-ink">
            <span className="text-[1.1em]" aria-hidden="true">
              {project.emoji}
            </span>
            {project.title}
          </h3>
          <p className="mt-2 max-w-2xl text-[1.15rem] font-semibold leading-snug text-ink-soft">
            {project.tagline}
          </p>
        </div>

        <div className="p-7 sm:p-9">
          <p className="max-w-2xl text-[1.08rem] leading-relaxed text-ink-soft">
            {project.summary}
          </p>

          {/* Numbers */}
          <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {project.metrics.map((m, i) => (
              <li
                key={m.label}
                className="rounded-2xl border-[2.5px] border-ink bg-white px-3.5 py-3.5 text-center shadow-[0_3px_0_0_#1A1033]"
                style={{ transform: `rotate(${i % 2 ? 0.9 : -0.9}deg)` }}
              >
                <div className="font-display text-[1.35rem] font-bold leading-none accent-text">
                  {m.value}
                </div>
                <div className="mt-1.5 text-[0.74rem] font-semibold leading-tight text-ink-faint">
                  {m.label}
                </div>
              </li>
            ))}
          </ul>

          <Pipeline project={project} />
          <Scoreboard project={project} />

          {/* Wins */}
          <div className="mt-8">
            <h4 className="label text-ink-faint">Why it works</h4>
            <Stagger className="mt-4 grid gap-2.5 md:grid-cols-2" step={0.06}>
              {project.wins.map((w, i) => (
                <StaggerItem key={w} rotate={i % 2 ? 0.5 : -0.5}>
                  <div className="flex h-full items-start gap-3 rounded-2xl border-[2.5px] border-ink bg-white p-4 shadow-[0_3px_0_0_#1A1033]">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-[0.7rem] font-bold"
                      style={{ background: "var(--accent-soft)" }}
                    >
                      {i + 1}
                    </span>
                    <p className="text-[0.95rem] leading-relaxed text-ink-soft">{w}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <Notes project={project} />

          {project.shots && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {project.shots.map((shot, i) => (
                <PopIn key={shot.src} delay={i * 0.08} rotate={i % 2 ? 1 : -1}>
                  <figure className="overflow-hidden rounded-2xl border-[2.5px] border-ink bg-white shadow-[0_4px_0_0_#1A1033]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={1800}
                      height={1030}
                      sizes="(max-width: 640px) 90vw, 45vw"
                      loading="lazy"
                      quality={80}
                      className="h-auto w-full"
                    />
                  </figure>
                </PopIn>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t-[2.5px] border-dashed border-ink/15 pt-7">
            <RepoLink project={project} />
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <li key={s}>
                  <span
                    className="rounded-full border-2 border-ink px-2.5 py-1 text-[0.75rem] font-bold text-ink"
                    style={{ background: "var(--accent-soft)" }}
                  >
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </PopIn>
  );
}

function SmallProject({ project, index }: { project: Project; index: number }) {
  return (
    <StaggerItem className="h-full" rotate={index % 2 ? 0.8 : -0.8}>
      <Tilty strength={5}>
        <article
          id={project.id}
          style={accentVars(project.accent)}
          className="sheet flex h-full scroll-mt-32 flex-col p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="text-4xl" aria-hidden="true">
              {project.emoji}
            </span>
            <span className="sticker text-[0.72rem]">{project.year}</span>
          </div>

          <h3 className="mt-4 text-[1.55rem] leading-tight text-ink">
            {project.title}
          </h3>
          <p className="mt-1.5 text-[0.98rem] font-semibold accent-text">
            {project.tagline}
          </p>
          <p className="mt-3 flex-1 text-[0.96rem] leading-relaxed text-ink-soft">
            {project.summary}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.metrics.map((m) => (
              <li
                key={m.label}
                className="rounded-xl border-2 border-ink px-2.5 py-1.5"
                style={{ background: "var(--accent-soft)" }}
              >
                <span className="font-mono text-[0.85rem] font-bold accent-text">
                  {m.value}
                </span>
                <span className="ml-1.5 text-[0.72rem] font-semibold text-ink-soft">
                  {m.label}
                </span>
              </li>
            ))}
          </ul>

          <details className="group mt-4">
            <summary className="squish inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 text-[0.84rem] font-bold text-ink">
              What&rsquo;s inside
              <ChevronDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <ul className="mt-3 space-y-2">
              {project.wins.map((w) => (
                <li key={w} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-0.5 text-[0.8rem]">
                    ✳️
                  </span>
                  <p className="text-[0.9rem] leading-relaxed text-ink-soft">{w}</p>
                </li>
              ))}
            </ul>
          </details>

          <div className="mt-5 flex flex-wrap gap-1.5 border-t-2 border-dashed border-ink/15 pt-5">
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border-2 border-ink/15 px-2.5 py-1 text-[0.72rem] font-semibold text-ink-soft"
              >
                {s}
              </span>
            ))}
          </div>

          {project.repo && (
            <div className="mt-4">
              <RepoLink project={project} />
            </div>
          )}
        </article>
      </Tilty>
    </StaggerItem>
  );
}

/* ------------------------------------------------------------------ */

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" accent={sheet.accent} sheet={sheet.sheet}>
      <div className="relative">
        <SectionHeader
          eyebrow="Projects"
          emoji="🧪"
          title="Stuff I built, and what it scores."
          lede="Every number is from a benchmark I ran and can explain. Including the embarrassing ones."
        />
        <Speed
          className="absolute right-2 top-8 hidden h-12 w-20 lg:block"
          color={ACCENTS.bubblegum.base}
          delay={0.4}
        />
      </div>

      <div className="mt-12 space-y-6">
        {featured.map((p, i) => (
          <BigProject key={p.id} project={p} index={i} />
        ))}
      </div>

      <div className="mt-10 flex items-center gap-3">
        <Sticker color={ACCENTS.sunshine.base} rotate={-2}>
          ✌️ smaller things
        </Sticker>
        <span className="h-[3px] flex-1 rounded bg-ink/10" aria-hidden="true" />
      </div>

      <Stagger className="mt-5 grid gap-5 md:grid-cols-2" step={0.08}>
        {rest.map((p, i) => (
          <SmallProject key={p.id} project={p} index={i} />
        ))}
      </Stagger>
    </Section>
  );
}
