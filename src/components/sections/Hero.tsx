"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { useCallback, useRef } from "react";
import { profile, traits } from "@/data/profile";
import { accentVars, ACCENTS } from "@/lib/accents";
import { useReducedMotion } from "@/lib/hooks";
import { celebrate } from "@/lib/play-state";
import { BigButton, Magnetic } from "@/components/ui";
import { GitHubMark, LinkedInMark } from "@/components/icons";
import Portrait from "@/components/Portrait";
import Mascot from "@/components/play/Mascot";
import Sticker from "@/components/play/Sticker";
import { ArrowCurl, Sparkle, Underline, Zigzag } from "@/components/play/Doodles";

const POP = { type: "spring", stiffness: 220, damping: 18 } as const;

export default function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // The hero sinks and fades as the next sheet slides over it.
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "14%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.15]);

  const onCelebrate = useCallback((origin: { x: number; y: number }) => {
    celebrate(origin.x, origin.y, 60);
  }, []);

  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { ...POP, delay },
  });

  return (
    <section
      id="home"
      ref={ref}
      style={accentVars("grape")}
      className="relative px-5 pb-24 pt-28 sm:px-8 md:pb-32 md:pt-36 lg:px-10"
      aria-label="Introduction"
    >
      <motion.div
        style={{ y, opacity }}
        className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14"
      >
        {/* Words */}
        <div className="relative">
          <motion.div {...rise(0.05)} className="flex flex-wrap items-center gap-2.5">
            <Sticker color={ACCENTS.sunshine.base} rotate={-3} delay={0.1}>
              👋 {profile.wave}
            </Sticker>
            <Sticker color={ACCENTS.lime.base} rotate={2.5} delay={0.2}>
              🇮🇳 Delhi NCR
            </Sticker>
          </motion.div>

          <h1 className="relative mt-6 text-[clamp(2.7rem,7.6vw,5rem)] leading-[0.98] text-ink">
            {profile.headline.map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={reduced ? false : { opacity: 0, y: 34, rotate: 3 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ ...POP, delay: 0.15 + i * 0.09 }}
              >
                {line === profile.markerWord ? (
                  <span className="relative inline-block">
                    <span className="relative z-10">{line}</span>
                    <Underline
                      className="absolute -bottom-2 left-0 h-[0.3em] w-[104%]"
                      color={ACCENTS.bubblegum.base}
                      strokeWidth={7}
                      delay={0.9}
                    />
                  </span>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            {...rise(0.45)}
            className="mt-6 max-w-lg text-[1.3rem] font-semibold leading-snug text-ink"
          >
            {profile.pitch}
          </motion.p>

          <motion.p
            {...rise(0.52)}
            className="mt-3 max-w-lg text-pretty text-[1.02rem] leading-relaxed text-ink-soft"
          >
            {profile.blurb}
          </motion.p>

          <motion.div
            {...rise(0.6)}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <BigButton href="#projects">
                See the good stuff
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </BigButton>
            </Magnetic>
            <Magnetic>
              <BigButton href={`mailto:${profile.email}`} tone="paper">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email me
              </BigButton>
            </Magnetic>

            {[
              { href: profile.github, Icon: GitHubMark, label: "GitHub" },
              { href: profile.linkedin, Icon: LinkedInMark, label: "LinkedIn" },
            ].map(({ href, Icon, label }) => (
              <Magnetic key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="squish grid h-12 w-12 place-items-center rounded-full border-[2.5px] border-ink bg-white text-ink shadow-[0_4px_0_0_#1A1033]"
                >
                  <Icon className="h-[19px] w-[19px]" />
                </a>
              </Magnetic>
            ))}
          </motion.div>

          {/* Doodle pointing at the mascot */}
          <ArrowCurl
            className="absolute -right-6 bottom-10 hidden h-24 w-24 rotate-[18deg] xl:block"
            color={ACCENTS.grape.base}
            delay={1.2}
          />
        </div>

        {/* Face */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ ...POP, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[300px] lg:max-w-[400px]"
        >
          <Portrait />

          <Sparkle
            className="absolute -left-4 top-2 h-12 w-12"
            color={ACCENTS.sunshine.base}
            delay={1}
          />
          <Zigzag
            className="absolute -right-2 bottom-8 h-8 w-24"
            color={ACCENTS.sky.base}
            delay={1.15}
          />

          {/* Poke me */}
          <div className="absolute -bottom-6 -left-4 flex items-end gap-1 sm:-left-8">
            <Mascot size={92} onCelebrate={onCelebrate} />
            <Sticker
              color="#fff"
              rotate={-8}
              draggable={false}
              delay={1.3}
              className="mb-4"
            >
              poke me →
            </Sticker>
          </div>
        </motion.div>
      </motion.div>

      {/* Stat stickers */}
      <motion.ul
        {...rise(0.75)}
        className="mx-auto mt-20 grid w-full max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {traits.map((t, i) => (
          <motion.li
            key={t.label}
            style={accentVars(t.accent)}
            initial={reduced ? false : { opacity: 0, y: 24, rotate: i % 2 ? 3 : -3 }}
            animate={{ opacity: 1, y: 0, rotate: i % 2 ? 1.2 : -1.2 }}
            transition={{ ...POP, delay: 0.8 + i * 0.07 }}
            whileHover={reduced ? undefined : { y: -6, rotate: 0, scale: 1.03 }}
            className="sheet-tint px-5 py-4"
          >
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden="true">
                {t.emoji}
              </span>
              <span className="label text-ink-faint">{t.label}</span>
            </div>
            <div className="mt-1.5 font-display text-[1.7rem] font-bold leading-none text-ink">
              {t.value}
            </div>
            <div className="mt-1.5 text-[0.85rem] font-medium text-ink-soft">
              {t.note}
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
