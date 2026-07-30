import type { Accent } from "@/lib/accents";

export const profile = {
  name: "Rishit Kamboj",
  first: "Rishit",
  last: "Kamboj",
  role: "AI & Systems Engineer",
  location: "Delhi NCR, India",
  email: "kambojrishit@gmail.com",
  phone: "+91 9997094849",
  linkedin: "https://www.linkedin.com/in/rishit-k-a89327270/",
  github: "https://github.com/rishitkam",

  wave: "Hi, I'm Rishit",
  /** Split so the middle bit can get a marker highlight. */
  headline: ["I make small models", "punch way above", "their weight."],
  markerWord: "punch way above",

  /** One breath. That's the limit. */
  pitch: "Tiny local models. Big results. Nothing you can't verify.",

  /** Still short — this is the longest sentence on the page and it's fine. */
  blurb:
    "CS undergrad at Shiv Nadar University, minor in maths. I'm obsessed with making 7B models beat things ten times their size and proving it with benchmarks.",
} as const;

/**
 * Portrait. Drop a photo at `public/me/original.jpg`, run `npm run photo`, and
 * the cut-out lands at `public/me/cutout.png`. Point `src` elsewhere to swap it —
 * nothing else hardcodes a path.
 */
export const portrait = {
  src: "/me/cutout.png",
  alt: "Rishit Kamboj",
  fallbackInitials: "RK",
} as const;

export type Trait = {
  label: string;
  value: string;
  note: string;
  accent: Accent;
  emoji: string;
};

/** Hero stat stickers. About the person, not any one project. */
export const traits: Trait[] = [
  { label: "CGPA", value: "9.57", note: "B.Tech CSE", accent: "grape", emoji: "🎓" },
  {
    label: "Dean's List",
    value: "4/4",
    note: "Every semester",
    accent: "bubblegum",
    emoji: "🏅",
  },
  {
    label: "Minor",
    value: "Maths",
    note: "The good stuff",
    accent: "sky",
    emoji: "📐",
  },
  {
    label: "Obsession",
    value: "Small LMs",
    note: "Local-first",
    accent: "lime",
    emoji: "🤏",
  },
];

export type Principle = {
  id: string;
  emoji: string;
  title: string;
  body: string;
  accent: Accent;
};

/** Four claims, one line each. */
export const principles: Principle[] = [
  {
    id: "small",
    emoji: "🤏",
    title: "Small beats big",
    body: "A well-routed 7B llm outscores multimillion dollar specialised models  that cost 10× more to use . I have the benchmarks.",
    accent: "grape",
  },
  {
    id: "local",
    emoji: "🔒",
    title: "Runs on your machine",
    body: "CPU-only, air-gappable, no cloud LLM. Privacy stops being a trade-off.",
    accent: "lime",
  },
  {
    id: "trust",
    emoji: "🧾",
    title: "If it's not on the page, I don't believe it",
    body: "Every value gets grounded against the source before anyone sees it.",
    accent: "bubblegum",
  },
  {
    id: "measure",
    emoji: "📊",
    title: "Measured, or it didn't happen",
    body: "Benchmarks that stamp their own config. Including the runs that embarrassed me.",
    accent: "sky",
  },
];

export const socials = [
  { label: "GitHub", href: profile.github, kind: "github" },
  { label: "LinkedIn", href: profile.linkedin, kind: "linkedin" },
  { label: "Email", href: `mailto:${profile.email}`, kind: "mail" },
] as const;
