"use client";

import Link from "next/link";
import { useState } from "react";
import { hrefFor, work } from "@/data/work";
import Canvas from "./Canvas";
import Dock from "./Dock";
import Icon from "./Icon";

export default function Projects() {
  const [list, setList] = useState(true);
  return (
    <main className={list ? "wrap" : "full"}>
      <div className={list ? "index-head" : undefined}>
        <h1 className={list ? undefined : "sr"}>Projects</h1>
        <button type="button" className="toggle" aria-label={list ? "View as canvas" : "View as list"} onClick={() => setList(!list)}>
          {list ? "Canvas" : "List"}
        </button>
      </div>
      {list ? (
        <Dock axis="y">
          <ul className="index">
            {work.map((w) => (
              <li key={w.slug} data-dock>
                <Link href={hrefFor(w)}>
                  <Icon slug={w.slug} />
                  <span className="index-text">
                    <span className="index-name">{w.name}</span>
                    <span className="index-line">{w.line}</span>
                  </span>
                  <span className="index-boast">{w.boast}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Dock>
      ) : (
        <Canvas />
      )}
    </main>
  );
}
