"use client";

import { useEffect, useState } from "react";

/** Section links that mark where the reader is. */
export default function Toc({ items }: { items: [id: string, title: string][] }) {
  const [at, setAt] = useState(items[0][0]);
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setAt(e.target.id)),
      { rootMargin: "-10% 0px -80% 0px" },
    );
    items.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page">
      <h2>On this page</h2>
      <ul>
        {items.map(([id, title]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === at || undefined}>{title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
