import type { Accent } from "@/lib/accents";

export type WorkStream = {
  emoji: string;
  title: string;
  /** One line. Anything longer belongs in the project case study. */
  summary: string;
  /** Three bullets, max ~12 words each. */
  points: string[];
  accent: Accent;
  projectId?: string;
};

export type Role = {
  id: string;
  role: string;
  org: string;
  parent: string;
  period: string;
  place: string;
  blurb: string;
  streams: WorkStream[];
  stack: string[];
};

export const experience: Role[] = [
  {
    id: "snf",
    role: "AI Engineering Intern",
    org: "Shiv Nadar Foundation",
    parent: "HCL Group",
    period: "May — Jul 2026",
    place: "Delhi NCR",
    blurb: "Two AI platforms, built end to end. One shipped to production.",
    streams: [
      {
        emoji: "🧾",
        title: "Invoice AI",
        summary: "Mine, start to finish. Architecture to production maintenance.",
        points: [
          "12 GST invoice fields at 95% accuracy — CPU only",
          "Beat a commercial cloud service by 13.6 points",
          "Live in internal systems, processing real invoices",
        ],
        accent: "grape",
        projectId: "invoice-ai",
      },
      {
        emoji: "🔍",
        title: "Enterprise RAG platform",
        summary:
          "Org-wide knowledge retrieval with real access control. Backend finished; never got hooked up to Teams.",
        points: [
          "Ingestion, chunking, indexing, vector search",
          "User / department / org knowledge scopes with SSO",
          "Designed to feed Copilot context instead of running our own chat model",
        ],
        accent: "sky",
      },
      {
        emoji: "⚙️",
        title: "Backend & platform",
        summary: "The plumbing that carried the AI into production.",
        points: [
          "FastAPI services, async endpoints, enterprise APIs",
          "Dockerised deploys, kept them alive in production",
          "Designed for air-gapped, low-latency, cheap",
        ],
        accent: "lime",
      },
      {
        emoji: "🔬",
        title: "Evaluation & research",
        summary: "Built the benchmarks that told everyone what was true.",
        points: [
          "Compared Azure DI, local OCR, LLMs and vision models",
          "Found a config bug silently eating every page image",
          "Killed a fake baseline the team believed for weeks",
        ],
        accent: "tangerine",
      },
      {
        emoji: "🤝",
        title: "Everything else",
        summary: "Across AI, backend, product and audit teams.",
        points: [
          "KOT ordering sites and client ERP systems",
          "Architecture and requirements meetings — listened first",
          "Debugged internal projects, joined UI/UX calls",
        ],
        accent: "bubblegum",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Qwen 2.5 7B",
      "Ollama",
      "Azure DI",
      "RAG",
      "Docker",
      "OCR",
    ],
  },
];
