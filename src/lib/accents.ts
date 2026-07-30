import type { CSSProperties } from "react";

export type Accent =
  | "grape"
  | "bubblegum"
  | "tangerine"
  | "sunshine"
  | "lime"
  | "sky";

/**
 * A loud, happy palette. Three roles per colour:
 *  - `base` fills, stickers, blobs, doodles (decorative — never body text)
 *  - `ink`  accent-coloured *text*, all ≥ 4.5:1 on paper
 *  - `soft` tinted paper for cards and sheets
 */
export const ACCENTS: Record<
  Accent,
  { base: string; ink: string; soft: string; rgb: string }
> = {
  grape: { base: "#7C3AED", ink: "#5B21B6", soft: "#EFE7FF", rgb: "124,58,237" },
  bubblegum: { base: "#FF3D8B", ink: "#B4126C", soft: "#FFE4EF", rgb: "255,61,139" },
  tangerine: { base: "#FF7A18", ink: "#B24500", soft: "#FFEBDA", rgb: "255,122,24" },
  sunshine: { base: "#FFC531", ink: "#8A5B00", soft: "#FFF4D2", rgb: "255,197,49" },
  lime: { base: "#57CC3B", ink: "#2F6E22", soft: "#E4FADB", rgb: "87,204,59" },
  sky: { base: "#1FB6FF", ink: "#0369A1", soft: "#DDF3FF", rgb: "31,182,255" },
};

export const ACCENT_KEYS = Object.keys(ACCENTS) as Accent[];

/** Spread onto any element to scope `--accent*` to its subtree. */
export function accentVars(accent: Accent): CSSProperties {
  const a = ACCENTS[accent];
  return {
    "--accent": a.base,
    "--accent-ink": a.ink,
    "--accent-soft": a.soft,
    "--accent-rgb": a.rgb,
  } as CSSProperties;
}

/** Cycles the palette so lists of any length stay colourful. */
export function accentAt(i: number): Accent {
  return ACCENT_KEYS[i % ACCENT_KEYS.length];
}
