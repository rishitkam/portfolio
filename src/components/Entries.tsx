import type { ReactNode } from "react";

export type Entry = { title: string; meta?: string; text?: ReactNode };

/** A résumé section: heading on the left, entries on the right. */
export default function Entries({ title, items }: { title: string; items: Entry[] }) {
  return (
    <section className="cv">
      <h2>{title}</h2>
      <div>
        {items.map((e) => (
          <div key={e.title} className="entry">
            <h3>{e.title}</h3>
            {e.meta && <p className="meta">{e.meta}</p>}
            {e.text && <p>{e.text}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
