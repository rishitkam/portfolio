import Link from "next/link";
import { hrefFor, work, type Work } from "@/data/work";
import Icon from "./Icon";

export default function Near({ w }: { w: Work }) {
  const at = work.indexOf(w);
  const near = [
    { label: "Previous", item: work[at - 1] },
    { label: "Next", item: work[at + 1] },
  ].filter((n) => n.item);
  return (
    <nav className="near" aria-label="More projects">
      {near.map(({ label, item: n }) => (
        <Link key={n.slug} href={hrefFor(n)}>
          <Icon slug={n.slug} />
          <span>
            <small>{label}</small>
            {n.name}
          </span>
        </Link>
      ))}
      <Link href="/projects" className="near-all">
        All projects
      </Link>
    </nav>
  );
}
