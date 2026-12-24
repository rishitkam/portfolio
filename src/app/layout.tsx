import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { me } from "@/data/work";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font" });

export const metadata: Metadata = {
  metadataBase: new URL("https://rishit-portfolio-jet.vercel.app"),
  title: { default: me.name, template: `%s · ${me.name}` },
  description: `${me.title} Shiv Nadar University.`,
  openGraph: { title: me.name, description: me.title, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f6f5f1", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <div id="main">{children}</div>
      </body>
    </html>
  );
}
