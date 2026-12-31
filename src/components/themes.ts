import {
  Albert_Sans, Anek_Devanagari, Archivo, Barlow, Chivo, Figtree, IBM_Plex_Sans_Condensed, Instrument_Sans,
  JetBrains_Mono, Jost, Lexend, Martian_Mono, Onest, Public_Sans, Schibsted_Grotesk,
} from "next/font/google";

const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--display", preload: false });
const figtree = Figtree({ subsets: ["latin"], variable: "--display", preload: false });
const archivo = Archivo({ subsets: ["latin"], variable: "--display", preload: false });
const anek = Anek_Devanagari({ subsets: ["latin", "devanagari"], variable: "--display", preload: false });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--display", preload: false });
const martian = Martian_Mono({ subsets: ["latin"], variable: "--display", preload: false });
const lexend = Lexend({ subsets: ["latin"], variable: "--display", preload: false });
const condensed = IBM_Plex_Sans_Condensed({ subsets: ["latin"], weight: ["400", "500"], variable: "--display", preload: false });
const albert = Albert_Sans({ subsets: ["latin"], variable: "--display", preload: false });
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--display", preload: false });
const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500"], variable: "--display", preload: false });
const chivo = Chivo({ subsets: ["latin"], variable: "--display", preload: false });
const onest = Onest({ subsets: ["latin"], variable: "--display", preload: false });
const publicSans = Public_Sans({ subsets: ["latin"], variable: "--display", preload: false });
const jost = Jost({ subsets: ["latin"], variable: "--display", preload: false });

export type SectionId = "overview" | "delivery" | "features" | "internals" | "results" | "screenshots" | "start" | "layout" | "limits";

export type Theme = {
  font: string;
  /** Page background, and a dark colour of the same hue that passes AA on it. */
  tint: string;
  accent: string;
  /** Size of diagram labels. Wide typefaces need less. */
  label: number;
  /** What the diagram shows, in one sentence. */
  caption: string;
  features: "grid" | "ledger" | "runin" | "glossary";
  order: SectionId[];
};

export const themes: Record<string, Theme> = {
  "project-register": {
    font: instrument.variable, tint: "#f1f7f8", accent: "#173f49", label: 15, features: "ledger",
    caption: "What each layer between a purchase order and the database is there to stop.",
    order: ["overview", "internals", "results", "features", "screenshots", "start", "layout", "limits"],
  },
  linden: {
    font: figtree.variable, tint: "#f3f5fe", accent: "#4049b8", label: 15, features: "runin",
    caption: "Where the time goes on a live call, from the caller’s last word to the reply.",
    order: ["overview", "features", "internals", "screenshots", "start", "layout", "limits"],
  },
  phonesense: {
    font: archivo.variable, tint: "#f0faf5", accent: "#17663f", label: 15, features: "grid",
    caption: "Shared reviewers link phones into a graph, while quality and reliability are estimated together. A small invented example.",
    order: ["overview", "internals", "results", "features", "limits", "start", "layout"],
  },
  dhvani: {
    font: anek.variable, tint: "#fef3f1", accent: "#b32812", label: 16, features: "glossary",
    caption: "Three ways of asking about earthquake tremors, and how each one reaches the same index.",
    order: ["overview", "features", "results", "internals", "start", "layout", "limits"],
  },
  graphite: {
    font: jetbrains.variable, tint: "#f3f4f5", accent: "#3a3e43", label: 14, features: "ledger",
    caption: "The trained model settles clear alerts, the agent investigates the rest, and possible fraud rings go to a person.",
    order: ["overview", "results", "internals", "features", "limits", "start", "layout"],
  },
  cyclops: {
    font: martian.variable, tint: "#eff4fc", accent: "#1b3a6b", label: 12, features: "runin",
    caption: "Only one direction reaches the monitor. Acknowledgements in that direction reveal how much was sent in the other.",
    order: ["overview", "results", "features", "internals", "screenshots", "limits", "start", "layout"],
  },
  alma: {
    font: lexend.variable, tint: "#fff5ef", accent: "#a33d12", label: 14.5, features: "glossary",
    caption: "The model works at the edges. Every decision about the plan is made in code.",
    order: ["overview", "internals", "results", "features", "limits", "start", "layout"],
  },
  "invoice-ai": {
    font: condensed.variable, tint: "#f7faeb", accent: "#47601a", label: 16, features: "ledger",
    caption: "Cheap, exact methods go first. Each stage only sees the fields the one before it could not resolve.",
    order: ["overview", "delivery", "results", "internals", "features"],
  },
  "enterprise-rag": {
    font: albert.variable, tint: "#f8f3fe", accent: "#5a45b0", label: 15, features: "grid",
    caption: "Two people ask the same question and search different passages.",
    order: ["overview", "internals", "features", "limits"],
  },
  "shl-recommender": {
    font: schibsted.variable, tint: "#edfafb", accent: "#066575", label: 15, features: "runin",
    caption: "Two rankings that disagree, joined by position and then checked against the catalogue. A small invented example.",
    order: ["overview", "features", "internals", "start", "layout"],
  },
  "smart-grid": {
    font: barlow.variable, tint: "#fffae7", accent: "#735600", label: 16, features: "grid",
    caption: "When one line fails, its power moves to others. Each plan is tested against every single failure before an operator sees it.",
    order: ["overview", "results", "internals", "features", "screenshots", "limits", "start", "layout"],
  },
  "deadlock-gnn": {
    font: chivo.variable, tint: "#f0f3f5", accent: "#3b5375", label: 15, features: "ledger",
    caption: "Left, the pattern it looks for. Right, how the network and the classical checks reach one verdict.",
    order: ["overview", "internals", "limits", "features", "start", "layout"],
  },
  synapse: {
    font: onest.variable, tint: "#fdf1f9", accent: "#a02363", label: 14.5, features: "runin",
    caption: "The tables behind the map, and the check every suggested link has to pass.",
    order: ["overview", "features", "internals", "limits", "start", "layout"],
  },
  "policy-analyzer": {
    font: publicSans.variable, tint: "#f7f3f2", accent: "#6f4a2c", label: 15, features: "glossary",
    caption: "One policy goes out to four specialists and comes back as one report.",
    order: ["overview", "features", "internals", "start", "layout", "limits"],
  },
  "clothing-search": {
    font: jost.variable, tint: "#fff2f5", accent: "#7a1735", label: 15, features: "ledger",
    caption: "Two descriptions with the same words, as the positional index stores them.",
    order: ["overview", "results", "internals", "features", "start", "layout"],
  },
};
