"use client";

import { motion } from "framer-motion";
import { Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { navItems } from "@/data/nav";
import { accentVars, ACCENTS } from "@/lib/accents";
import { useReducedMotion } from "@/lib/hooks";
import { celebrate } from "@/lib/play-state";
import { BigButton, Magnetic, Section } from "@/components/ui";
import { GitHubMark, LinkedInMark } from "@/components/icons";
import Mascot from "@/components/play/Mascot";
import Sticker from "@/components/play/Sticker";
import { ArrowCurl } from "@/components/play/Doodles";

const sheet = navItems.find((n) => n.id === "contact")!;

const FIELD =
  "peer w-full rounded-2xl border-[2.5px] border-ink bg-white px-4 pb-3 pt-6 font-medium text-ink placeholder-transparent transition-shadow duration-200 focus:shadow-[0_3px_0_0_#1A1033] focus:outline-none";
const LABEL =
  "pointer-events-none absolute left-4 top-4 origin-left text-[0.92rem] font-semibold text-ink-faint transition-all duration-200 peer-focus:top-2 peer-focus:text-[0.7rem] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[0.7rem]";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  const copyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      const r = e.currentTarget.getBoundingClientRect();
      celebrate(r.left + r.width / 2, r.top, 20);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the address is visible and selectable anyway.
    }
  };

  /*
    No backend, so the form composes the message and hands it to the visitor's
    own mail client. The button says exactly that.
  */
  const compose = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim() || "Hello Rishit";
    const message = String(data.get("message") ?? "").trim();
    const body = name ? `${message}\n\n— ${name}` : message;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Section id="contact" accent={sheet.accent} sheet={sheet.sheet} className="pb-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        {/* Left */}
        <div className="relative">
          <Sticker color={ACCENTS.sunshine.base} rotate={-4}>
            💌 Contact
          </Sticker>

          <h2 className="mt-5 text-balance text-[clamp(2.4rem,6.5vw,4.2rem)] leading-[0.98] text-ink">
            Let&rsquo;s make
            <br />
            something{" "}
            <span
              className="marker"
              style={{ "--marker": ACCENTS.lime.base } as React.CSSProperties}
            >
              fun
            </span>
            .
          </h2>

          <p className="mt-5 max-w-sm text-[1.1rem] font-medium leading-relaxed text-ink-soft">
            Internships, research, or just to argue about whether 7B is enough.
            (It usually is.)
          </p>

          <ul className="mt-8 space-y-3">
            <li className="sheet flex flex-wrap items-center gap-3 p-4">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink"
                style={{ background: ACCENTS.bubblegum.soft }}
              >
                <Mail className="h-4 w-4" />
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="min-w-0 break-all font-semibold text-ink underline decoration-2 underline-offset-4"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="squish ml-auto inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3 py-1.5 text-[0.78rem] font-bold text-ink"
                aria-label={copied ? "Email copied" : "Copy email address"}
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copied ? "Copied!" : "Copy"}
              </button>
            </li>

            <li className="sheet flex items-center gap-3 p-4">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink"
                style={{ background: ACCENTS.lime.soft }}
              >
                <Phone className="h-4 w-4" />
              </span>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="font-semibold text-ink"
              >
                {profile.phone}
              </a>
            </li>

            <li className="sheet flex items-center gap-3 p-4">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-ink"
                style={{ background: ACCENTS.sky.soft }}
              >
                <MapPin className="h-4 w-4" />
              </span>
              <span className="font-semibold text-ink-soft">{profile.location}</span>
            </li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {[
              { href: profile.github, Icon: GitHubMark, label: "GitHub" },
              { href: profile.linkedin, Icon: LinkedInMark, label: "LinkedIn" },
            ].map(({ href, Icon, label }) => (
              <Magnetic key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="squish inline-flex items-center gap-2 rounded-full border-[2.5px] border-ink bg-white px-4 py-2.5 text-[0.9rem] font-bold text-ink shadow-[0_3px_0_0_#1A1033]"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              </Magnetic>
            ))}
          </div>

          <ArrowCurl
            className="absolute -right-2 top-40 hidden h-24 w-24 scale-x-[-1] lg:block"
            color={ACCENTS.grape.base}
            delay={0.5}
          />
        </div>

        {/* Form */}
        <motion.form
          onSubmit={compose}
          initial={reduced ? false : { opacity: 0, y: 28, rotate: 1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0.5 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          style={accentVars("bubblegum")}
          className="sheet relative space-y-4 p-6 sm:p-8"
        >
          <div className="absolute -right-4 -top-8 hidden sm:block">
            <Mascot size={72} color={ACCENTS.bubblegum.base} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Name"
                autoComplete="name"
                className={FIELD}
              />
              <label htmlFor="name" className={LABEL}>
                Your name
              </label>
            </div>
            <div className="relative">
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Subject"
                className={FIELD}
              />
              <label htmlFor="subject" className={LABEL}>
                Subject
              </label>
            </div>
          </div>

          <div className="relative">
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder="Message"
              className={`${FIELD} resize-none`}
            />
            <label htmlFor="message" className={LABEL}>
              Message
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Magnetic>
              <BigButton type="submit">
                Send it
                <Mail className="h-4 w-4" aria-hidden="true" />
              </BigButton>
            </Magnetic>
            <p className="max-w-[14rem] text-[0.8rem] font-medium leading-relaxed text-ink-faint">
              Opens a draft in your own mail app — nothing is sent from here.
            </p>
          </div>
        </motion.form>
      </div>

      <footer className="mt-16 flex flex-col items-center gap-3 border-t-[3px] border-dashed border-ink/15 pt-8 text-[0.88rem] font-semibold text-ink-faint sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="text-center">Built with too much coffee ☕ and Next.js</p>
        <a href="#home" className="squish text-ink-soft hover:text-ink">
          back to top ↑
        </a>
      </footer>
    </Section>
  );
}
