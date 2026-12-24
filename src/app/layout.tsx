import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { me } from "@/data/work";
import "./globals.css";

const host = Host_Grotesk({ subsets: ["latin"], variable: "--font" });

export const metadata: Metadata = {
  metadataBase: new URL("https://rishit-portfolio-jet.vercel.app"),
  title: { default: me.name, template: `%s · ${me.name}` },
  description: `${me.title}. Shiv Nadar University.`,
  openGraph: { title: me.name, description: me.title, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={host.variable}>
      <body>{children}</body>
    </html>
  );
}
