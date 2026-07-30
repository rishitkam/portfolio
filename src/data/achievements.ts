import type { Accent } from "@/lib/accents";

export type Achievement = {
  value: number;
  display: string;
  label: string;
  note: string;
  accent: Accent;
  emoji: string;
};

export const achievements: Achievement[] = [
  {
    value: 9.57,
    display: "9.57",
    label: "CGPA",
    note: "Dean's List, all four semesters",
    accent: "grape",
    emoji: "🎓",
  },
  {
    value: 6,
    display: "6th",
    label: "Hackdata SNU",
    note: "Out of 250+ applicants",
    accent: "bubblegum",
    emoji: "🏆",
  },
  {
    value: 1,
    display: "Top 1%",
    label: "CEO Challenge",
    note: "Master's Union — 100,000+ entrants",
    accent: "tangerine",
    emoji: "🚀",
  },
  {
    value: 98.6,
    display: "98.6%",
    label: "Class X",
    note: "School topper. Class XII: 97.4%",
    accent: "sky",
    emoji: "📚",
  },
];

export type Activity = {
  period: string;
  title: string;
  detail: string;
  accent: Accent;
  emoji: string;
};

export const activities: Activity[] = [
  {
    period: "Mar 2026",
    title: "6th at Hackdata SNU",
    detail: "From 250+ applicants.",
    accent: "bubblegum",
    emoji: "💻",
  },
  {
    period: "Feb 2026 — now",
    title: "Secretary, Food Affairs Committee",
    detail: "Yes, I run the food.",
    accent: "tangerine",
    emoji: "🍜",
  },
  {
    period: "Aug 2025 — now",
    title: "Marketing & Content, Breeze",
    detail: "SNU's fest. 15,000+ footfall.",
    accent: "grape",
    emoji: "🎪",
  },
  {
    period: "2025 — now",
    title: "Peer Support Guide · PRINCIPIA",
    detail: "Physics convention organising committee.",
    accent: "sky",
    emoji: "🧭",
  },
  {
    period: "Sep 2025",
    title: "Half-marathon, under 2:40",
    detail: "First attempt. Legs disagreed.",
    accent: "lime",
    emoji: "🏃",
  },
  {
    period: "2022 — 23",
    title: "1st place, intra-school boxing",
    detail: "75–80kg. Also 3rd at web building.",
    accent: "sunshine",
    emoji: "🥊",
  },
];
