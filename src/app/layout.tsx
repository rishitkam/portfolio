import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

/* Fraunces has SOFT and WONK axes — the display face is deliberately a bit
   off-kilter, which is where most of the handmade feeling comes from. */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const description =
  "Rishit Kamboj makes small AI models punch way above their weight. Local-first, grounded, and measurably better than models that cost far more.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rishitkamboj.vercel.app"),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: [
    "Rishit Kamboj",
    "AI Engineer",
    "Small Language Models",
    "Local LLM",
    "RAG",
    "LangGraph",
    "Graph Neural Networks",
    "Shiv Nadar University",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${profile.name} — ${profile.role}`,
    description,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fffaf2",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${spaceMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
