import type { Accent } from "@/lib/accents";

export type SkillGroup = {
  id: string;
  emoji: string;
  label: string;
  caption: string;
  accent: Accent;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "slm",
    emoji: "🤏",
    label: "Small & local models",
    caption: "The favourite child.",
    accent: "grape",
    items: [
      "Qwen 2.5 7B",
      "Qwen 2.5 VL",
      "Ollama",
      "CPU inference",
      "Quantisation",
      "Context budgeting",
      "Structured output",
      "Benchmarking",
      "Calibration",
    ],
  },
  {
    id: "ai",
    emoji: "🕸️",
    label: "Agents & retrieval",
    caption: "Getting models to work together.",
    accent: "sky",
    items: [
      "LangGraph",
      "LangChain",
      "LangSmith",
      "RAG",
      "FAISS",
      "Vector DBs",
      "Semantic search",
      "Grounding",
      "Human-in-the-loop",
      "Groq",
    ],
  },
  {
    id: "ml",
    emoji: "🧠",
    label: "Machine learning",
    caption: "Models that survive live data.",
    accent: "bubblegum",
    items: [
      "PyTorch Geometric",
      "RGCN",
      "GRU",
      "scikit-learn",
      "RandomForest",
      "IsolationForest",
      "One-Class SVM",
      "Anomaly detection",
      "Online learning",
    ],
  },
  {
    id: "backend",
    emoji: "⚙️",
    label: "Backend & systems",
    caption: "Stays up while the model thinks.",
    accent: "lime",
    items: [
      "Python",
      "FastAPI",
      "asyncio",
      "WebSockets",
      "REST",
      "MongoDB",
      "Docker",
      "OR-Tools",
      "SCIP",
    ],
  },
  {
    id: "maths",
    emoji: "📐",
    label: "Maths & foundations",
    caption: "Minor in maths. It shows.",
    accent: "tangerine",
    items: [
      "Linear algebra",
      "Probability",
      "Optimisation",
      "Graph theory",
      "Discrete maths",
      "Numerical methods",
      "DSA",
      "Operating systems",
    ],
  },
  {
    id: "tooling",
    emoji: "🧰",
    label: "Everything else",
    caption: "Daily rotation.",
    accent: "sunshine",
    items: ["TypeScript", "React", "C", "C++", "Git", "Azure DI", "OCR", "PyMuPDF"],
  },
];
