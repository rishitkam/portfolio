import type { Accent } from "@/lib/accents";

export type Metric = { value: string; label: string };

export type PipelineStage = {
  emoji: string;
  name: string;
  detail: string;
  timing?: string;
  score?: string;
};

export type CompareRow = {
  label: string;
  value: string;
  /** The row that carries the whole argument. */
  emphasis?: boolean;
};

export type Project = {
  id: string;
  emoji: string;
  title: string;
  tagline: string;
  year: string;
  accent: Accent;
  featured?: boolean;
  context?: string;
  /** One or two short sentences. Never more. */
  summary: string;
  metrics: Metric[];
  /** Short enough to scan. ~14 words each. */
  wins: string[];
  stack: string[];
  repo?: string;
  repoLabel?: string;
  shots?: { src: string; alt: string }[];
  pipeline?: PipelineStage[];
  compare?: { caption: string; rows: CompareRow[] };
  /** Hidden behind a toggle — the fun, longer story. */
  notes?: { emoji: string; title: string; body: string }[];
};

export const projects: Project[] = [
  {
    id: "invoice-ai",
    emoji: "🧾",
    title: "Invoice AI",
    tagline: "Two 7B models vs a commercial cloud service. The 7Bs won.",
    year: "2026",
    accent: "grape",
    featured: true,
    context: "Built at Shiv Nadar Foundation (HCL Group)",
    summary:
      "Reads 12 fields off Indian GST invoices. CPU-only, open models, nothing leaves the building. It started at 27.7%.",
    metrics: [
      { value: "95.0%", label: "Accuracy" },
      { value: "+13.6", label: "Points vs cloud" },
      { value: "90.5%", label: "With zero cloud" },
      { value: "12", label: "Fields" },
      { value: "220", label: "Benchmarked" },
      { value: "0", label: "GPUs" },
    ],
    pipeline: [
      {
        emoji: "🔳",
        name: "QR",
        detail: "Signed GST e-invoice JWT",
        timing: "20ms",
        score: "100%",
      },
      {
        emoji: "📄",
        name: "Text layer",
        detail: "PyMuPDF with word boxes",
        timing: "200ms",
        score: "lossless",
      },
      {
        emoji: "✅",
        name: "Rules",
        detail: "Regex, checksums, labels",
        timing: "50ms",
        score: "100%",
      },
      {
        emoji: "🧠",
        name: "Read",
        detail: "One LLM call, all 12 fields",
        timing: "18s",
        score: "96.3%",
      },
      {
        emoji: "🪜",
        name: "Escalate",
        detail: "Only if a critical field is still missing",
        timing: "4–70s",
      },
    ],
    compare: {
      caption: "Same 20 invoices, 220 fields. Only the models change.",
      rows: [
        { label: "Cloud service + rules, no local models", value: "81.4%" },
        { label: "Same cloud + qwen2.5:7b", value: "95.0%", emphasis: true },
        { label: "No cloud at all — qwen2.5vl:7b reads scans", value: "90.5%" },
        { label: "Where it started", value: "27.7%" },
      ],
    },
    wins: [
      "Route by the question, not the fanciest tool. Checksums answer verifiable things at 100%.",
      "Nothing is believed unless it's grounded in the source text. Both models included.",
      "Outcomes, not confidence floats. \"I don't know\" beats a confident guess.",
      "The cloud service is great at pixels-to-text and bad at judgement. So I only ask it for pixels.",
    ],
    notes: [
      {
        emoji: "🤦",
        title: "The 27.7% was one config line",
        body: "A context window sat below the token floor for one page image, so the image was silently dropped from every single vision request.",
      },
      {
        emoji: "👻",
        title: "A phantom baseline lived for weeks",
        body: "Everyone believed 55.9%. It was a run with three tiers switched off. Now every eval stamps its own config and shouts NOT A CLEAN BASELINE.",
      },
      {
        emoji: "🐌",
        title: "Local OCR is off by default",
        body: "One extra field for 2.5× the runtime — and three scanned docs actually scored better without it.",
      },
      {
        emoji: "👯",
        title: "Two passes of one model isn't two opinions",
        body: "A second vision pass scored 7.7% against the first pass's 92.2% — and was overwriting it.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Qwen 2.5 7B",
      "Qwen 2.5 VL",
      "PyMuPDF",
      "Azure DI",
      "Ollama",
      "Docker",
    ],
  },
  {
    id: "smart-grid",
    emoji: "⚡",
    title: "Power Grid Manager",
    tagline: "Who loses power in a heatwave? The machine advises. A human decides.",
    year: "2026",
    accent: "tangerine",
    featured: true,
    summary:
      "Does the brutal maths of load shedding, then hands the operator three defensible plans. It never pulls the trigger itself.",
    metrics: [
      { value: "<5s", label: "To a decision" },
      { value: "3", label: "Solver-proven plans" },
      { value: "4", label: "AI agents" },
      { value: "0", label: "Hospitals cut" },
    ],
    wins: [
      "Four LangGraph agents, an OR-Tools SCIP solver and two ML models, fused.",
      "Hospitals and critical infra are hard constraints. Never cut. Ever.",
      "When the ML and the LLM disagree, that disagreement is itself the alert.",
      "A hard interrupt gate stops everything and waits for a human to approve.",
      "Learns from every decision it gets overruled on.",
    ],
    stack: [
      "Python",
      "LangGraph",
      "Groq",
      "OR-Tools",
      "scikit-learn",
      "MongoDB",
      "React",
    ],
    repo: "https://github.com/Lowkirkinuely/smart-grid-system",
    repoLabel: "smart-grid-system",
  },
  {
    id: "deadlock-gnn",
    emoji: "🔗",
    title: "DeadlockGNN",
    tagline: "Sees an OS deadlock coming one tick before it happens.",
    year: "2026",
    accent: "bubblegum",
    featured: true,
    summary:
      "Classical detection finds the cycle once you're already stuck. A graph neural net sees it forming.",
    metrics: [
      { value: "93.7%", label: "Accuracy" },
      { value: "0.983", label: "AUC-ROC" },
      { value: "2.9ms", label: "Inference" },
      { value: "200k", label: "Graphs trained" },
    ],
    wins: [
      "Relational GCN over 200,000 synthetic resource-allocation graphs.",
      "A temporal variant forecasts deadlock a full OS tick ahead.",
      "Wired into a live xv6-riscv kernel running under QEMU.",
      "Trained against provable labels from Banker's algorithm, not guesses.",
      "Shapley values explain why it flagged any given state.",
    ],
    stack: ["PyTorch Geometric", "RGCN", "GRU", "xv6-riscv", "QEMU"],
    repo: "https://github.com/rishitkam/DeadlockPredictionUsingGNN",
    repoLabel: "DeadlockPredictionUsingGNN",
  },
  {
    id: "policy-analyzer",
    emoji: "🕵️",
    title: "Privacy Policy Analyzer",
    tagline: "Four agents read the thing you clicked past.",
    year: "2026",
    accent: "sky",
    summary:
      "Turns a privacy policy into a risk report in seconds — then lets you interrogate it.",
    metrics: [
      { value: "6-7s", label: "Full audit" },
      { value: "4", label: "Agents at once" },
    ],
    wins: [
      "Data Scout, Risk Officer, Compliance Lawyer and Reputation Researcher, in parallel.",
      "Tells you what's collected, who gets it, and which rights you waived.",
      "Follow-up chatbot answers from the document or a live web search.",
    ],
    stack: ["LangGraph", "LangSmith", "FAISS", "Pydantic", "Gradio"],
    repo: "https://github.com/rishitkam/capstone-project",
    repoLabel: "capstone-project",
    shots: [
      {
        src: "/shots/analyzer-report.jpg",
        alt: "Risk report for Google's privacy policy showing a HIGH risk verdict, dark patterns, permissions and waived rights.",
      },
      {
        src: "/shots/analyzer-chat.jpg",
        alt: "The follow-up chatbot answering a question about how Google keeps user data safe.",
      },
    ],
  },
  {
    id: "leak-detection",
    emoji: "💧",
    title: "Water Leak Detection",
    tagline: "Finds burst pipes in a stream nobody labelled.",
    year: "2025",
    accent: "lime",
    summary:
      "Learns what normal water usage looks like, then flags everything that isn't.",
    metrics: [
      { value: "0", label: "Labels needed" },
      { value: "2σ", label: "False-alarm filter" },
    ],
    wins: [
      "One-Class SVM on live smart-meter data — fully unsupervised.",
      "A second filter stops crews drowning in false alarms.",
      "Alerts carry timestamp, reading and location. Actionable as-is.",
    ],
    stack: ["scikit-learn", "One-Class SVM", "Feature engineering"],
  },
];
