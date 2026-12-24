"use client";

import Link from "next/link";
import { useState } from "react";
import { hrefFor, work } from "@/data/work";
import Canvas from "./Canvas";
import Icon from "./Icon";

export default function Projects() {
  const [list, setList] = useState(false);
  return (
    <main className={list ? "wrap" : "full"}>
      <h1 className="sr">Projects</h1>
      <button type="button" className="toggle" aria-label={list ? "View as canvas" : "View as list"} onClick={() => setList(!list)}>
        {list ? "Canvas" : "List"}
      </button>
      {list ? (
        <ul className="index">
          {work.map((w) => (
            <li key={w.slug}>
              <Link href={hrefFor(w)}>
                <Icon slug={w.slug} />
                <span className="index-name">{w.name}</span>
                <span className="index-line">{w.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <Canvas />
      )}
    </main>
  );
}
