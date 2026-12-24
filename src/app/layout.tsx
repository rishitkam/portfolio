import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { me } from "@/data/work";
import "./globals.css";

const host = Host_Grotesk({ subsets: ["latin"], variable: "--font" });

export const metadata: Metadata = {
  metadataBase: new URL("https://rishit-portfolio-jet.vercel.app"),
  title: { default: me.name, template: `%s · ${me.name}` },
  description: `${me.title} Shiv Nadar University.`,
  openGraph: { title: me.name, description: me.title, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f5f5f7", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={host.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <div id="main">{children}</div>
      </body>
    </html>
  );
}
