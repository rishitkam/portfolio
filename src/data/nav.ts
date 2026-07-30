import type { Accent } from "@/lib/accents";

export type NavItem = {
  id: string;
  label: string;
  emoji: string;
  /** Tints the background goo while this section is in view. */
  accent: Accent;
  /** Paper colour of the section sheet. */
  sheet: string;
};

/**
 * Single source for the nav, the scroll-spy, the background colour and the
 * paper each section is cut from. Adding a section is one entry here plus one
 * component in `page.tsx`.
 */
export const navItems: NavItem[] = [
  { id: "home", label: "Home", emoji: "👋", accent: "grape", sheet: "#FFFAF2" },
  { id: "about", label: "About", emoji: "✨", accent: "lime", sheet: "#F2FBEC" },
  {
    id: "experience",
    label: "Work",
    emoji: "💼",
    accent: "sky",
    sheet: "#EDF8FF",
  },
  {
    id: "projects",
    label: "Projects",
    emoji: "🧪",
    accent: "grape",
    sheet: "#F7F1FF",
  },
  { id: "skills", label: "Skills", emoji: "🛠️", accent: "tangerine", sheet: "#FFF4EA" },
  {
    id: "achievements",
    label: "Wins",
    emoji: "🏆",
    accent: "sunshine",
    sheet: "#FFFAE8",
  },
  {
    id: "education",
    label: "School",
    emoji: "🎓",
    accent: "sky",
    sheet: "#EDF8FF",
  },
  {
    id: "contact",
    label: "Say hi",
    emoji: "💌",
    accent: "bubblegum",
    sheet: "#FFF0F6",
  },
];
