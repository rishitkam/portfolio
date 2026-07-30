"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import { ACCENTS } from "@/lib/accents";
import { useScrollSpy } from "@/lib/hooks";

export default function Nav() {
  const active = useScrollSpy(navItems);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const activeAccent = navItems.find((i) => i.id === active)?.accent ?? "grape";

  return (
    <>
      {/* Chunky scroll bar across the very top */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-1.5 origin-left"
        style={{ scaleX: progress, background: ACCENTS[activeAccent].base }}
        aria-hidden="true"
      />

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-5">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border-[2.5px] border-ink bg-white/95 py-2 pl-4 pr-2 shadow-[0_4px_0_0_#1A1033] backdrop-blur-md sm:pl-5"
        >
          <a
            href="#home"
            className="shrink-0 font-display text-[1.05rem] font-bold text-ink"
          >
            {profile.first}
            <span style={{ color: ACCENTS[activeAccent].base }}>.</span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.slice(1).map((item) => {
              const on = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={on ? "true" : undefined}
                    className="relative block rounded-full px-3.5 py-2 text-[0.9rem] font-bold transition-colors duration-200"
                    style={{ color: on ? "#fff" : "#4F4368" }}
                  >
                    {on && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full border-2 border-ink"
                        style={{ background: ACCENTS[item.accent].base }}
                        transition={{ type: "spring", stiffness: 420, damping: 30 }}
                      />
                    )}
                    <span className="mr-1.5" aria-hidden="true">
                      {item.emoji}
                    </span>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="squish hidden rounded-full border-[2.5px] border-ink bg-ink px-5 py-2.5 text-[0.88rem] font-bold text-white shadow-[0_3px_0_0_#1A1033] sm:block"
            >
              Say hi 👋
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="squish grid h-11 w-11 place-items-center rounded-full border-[2.5px] border-ink bg-white text-ink shadow-[0_3px_0_0_#1A1033] lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <motion.div
          id="mobile-nav"
          initial={false}
          animate={{
            opacity: open ? 1 : 0,
            y: open ? 0 : -14,
            scale: open ? 1 : 0.96,
            pointerEvents: open ? "auto" : "none",
          }}
          transition={{ type: "spring", stiffness: 340, damping: 26 }}
          className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border-[2.5px] border-ink bg-white shadow-[0_5px_0_0_#1A1033] lg:hidden"
          hidden={!open}
        >
          <ul className="grid grid-cols-2 gap-2 p-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-2xl border-2 border-ink px-3.5 py-3 text-[0.95rem] font-bold text-ink"
                  style={{ background: ACCENTS[item.accent].soft }}
                  aria-current={active === item.id ? "true" : undefined}
                >
                  <span aria-hidden="true">{item.emoji}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </header>
    </>
  );
}
