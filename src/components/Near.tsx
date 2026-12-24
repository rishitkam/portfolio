import Link from "next/link";
import { hrefFor, work, type Work } from "@/data/work";
import Icon from "./Icon";

export default function Near({ w }: { w: Work }) {
  const at = work.indexOf(w);
  const near = [work[(at + work.length - 1) % work.length], work[(at + 1) % work.length]];
  return (
    <nav className="near" aria-label="More projects">
      {near.map((n) => (
        <Link key={n.slug} href={hrefFor(n)}>
          <Icon slug={n.slug} />
          {n.name}
        </Link>
      ))}
      <Link href="/projects" className="near-all">
        All projects
      </Link>
    </nav>
  );
}
