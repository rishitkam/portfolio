import type { Detail } from "@/data/details";
import { diagrams } from "./diagrams";

/** The drawing, plus the same steps as a list for screen readers. */
export default function Diagram({ slug, caption, flow }: { slug: string; caption: string; flow: Detail["flow"] }) {
  const Art = diagrams[slug];
  return (
    <figure className="diagram">
      <div className="sheet" tabIndex={0} role="region" aria-label="Diagram">
        <Art />
      </div>
      <figcaption>{caption}</figcaption>
      <ol className="sr">
        {flow.stages.map((stage) => (
          <li key={stage[0][0]}>{stage.map(([t, s]) => `${t}: ${s}`).join(". ")}</li>
        ))}
        {flow.note && <li>{flow.note}</li>}
      </ol>
    </figure>
  );
}
