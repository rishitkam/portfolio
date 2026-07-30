import type { Accent } from "@/lib/accents";

export type Education = {
  institution: string;
  place: string;
  period: string;
  qualification: string;
  detail: string;
  metric: string;
  metricLabel: string;
  accent: Accent;
  emoji: string;
};

export const education: Education[] = [
  {
    institution: "Shiv Nadar University",
    place: "Delhi NCR",
    period: "2024 — 2028",
    qualification: "B.Tech CSE, minor in Mathematics",
    detail: "Dean's List every semester: 9.80, 9.51, 9.88, 9.57.",
    metric: "9.57",
    metricLabel: "CGPA",
    accent: "grape",
    emoji: "🎓",
  },
  {
    institution: "MSMS Vidyalaya, Jaipur",
    place: "Jaipur",
    period: "2022 — 2024",
    qualification: "CBSE — Science with Maths",
    detail: "School topper twice. Class X: 98.6%.",
    metric: "97.4%",
    metricLabel: "Class XII",
    accent: "sky",
    emoji: "🏫",
  },
];
