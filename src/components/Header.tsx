import Link from "next/link";
import { me } from "@/data/work";

export default function Header({ home = false }: { home?: boolean }) {
  return (
    <header className="header">
      {home ? <span /> : <Link href="/" className="brand">{me.name}</Link>}
      <nav aria-label="Main">
        <Link href="/projects">Projects</Link>
        <Link href="/#research">Research</Link>
        <Link href="/about">About</Link>
        <a href={me.github}>GitHub</a>
        <a href={me.linkedin}>LinkedIn</a>
      </nav>
    </header>
  );
}
