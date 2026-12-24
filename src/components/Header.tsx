"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { me } from "@/data/work";

export default function Header({ home = false }: { home?: boolean }) {
  const path = usePathname();
  const here = (prefix: string) => (path.startsWith(prefix) ? "page" : undefined);
  return (
    <header className="header">
      {home ? <span /> : <Link href="/" className="brand">{me.name}</Link>}
      <nav aria-label="Main">
        <Link href="/projects" aria-current={here("/projects")}>Projects</Link>
        <Link href="/#research" aria-current={here("/research")}>Research</Link>
        <Link href="/about" aria-current={here("/about")}>About</Link>
        <a href={me.github}>GitHub</a>
        <a href={me.linkedin}>LinkedIn</a>
        <a href={`mailto:${me.email}`}>Email</a>
      </nav>
    </header>
  );
}
