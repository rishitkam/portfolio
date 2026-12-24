import type { ReactNode } from "react";
import Image from "next/image";
import { details, type Detail, type Table } from "@/data/details";
import type { Work } from "@/data/work";
import Badges, { GithubLogo } from "./Badges";
import Bars from "./Bars";
import Code from "./Code";
import Header from "./Header";
import Icon from "./Icon";
import Near from "./Near";

const SIZES = "(max-width: 1180px) 100vw, 1100px";

function Flow({ flow }: { flow: Detail["flow"] }) {
  return (
    <>
      <ol className="flow">
        {flow.stages.map((stage) => (
          <li key={stage[0][0]}>
            {stage.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </li>
        ))}
      </ol>
      {flow.note && <p className="note">{flow.note}</p>}
    </>
  );
}

function DataTable({ t }: { t: Table }) {
  return (
    <figure className="data">
      <figcaption>{t.title}</figcaption>
      <div className="scroll" tabIndex={0} role="region" aria-label={t.title}>
        <table>
          <thead>
            <tr>
              {t.head.map((h, i) => (
                <th key={h} scope="col" className={i === t.strong ? "strong" : undefined}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) =>
                  i === 0 ? (
                    <th key={i} scope="row">
                      {c}
                    </th>
                  ) : (
                    <td key={i} className={i === t.strong ? "strong" : undefined}>
                      {c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {t.note && <p className="note">{t.note}</p>}
    </figure>
  );
}

export default function ProjectPage({ w }: { w: Work }) {
  const d = details[w.slug];
  const [first, ...rest] = w.images ?? [];

  const sections: [id: string, title: string, body: ReactNode][] = [
    [
      "overview",
      "Overview",
      <div key="o" className="prose">
        {d.overview.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>,
    ],
    [
      "features",
      "Features",
      <dl key="f" className="features">
        {d.features.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>,
    ],
    ["architecture", "Architecture", <Flow key="a" flow={d.flow} />],
    [
      "how-it-works",
      "How it works",
      <div key="h" className="internals">
        {d.internals.map((s) => (
          <div key={s.title}>
            <h3>{s.title}</h3>
            {s.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.code && (
              <pre className="snippet" tabIndex={0}>
                <code>{s.code}</code>
              </pre>
            )}
          </div>
        ))}
      </div>,
    ],
  ];
  if (d.tables || w.bars)
    sections.push([
      "results",
      "Results",
      <div key="r">
        {w.bars && <Bars bars={w.bars} />}
        {d.tables?.map((t) => <DataTable key={t.title} t={t} />)}
      </div>,
    ]);
  if (rest.length)
    sections.push([
      "screenshots",
      "Screenshots",
      <div key="s">
        {rest.map((im) => (
          <Image key={im.src} className="shot" src={im.src} alt={im.alt} width={im.w} height={im.h} sizes={SIZES} />
        ))}
      </div>,
    ]);
  if (d.start)
    sections.push([
      "getting-started",
      "Getting started",
      <div key="g">
        {d.start.text && <p className="lead">{d.start.text}</p>}
        <Code text={d.start.code} />
      </div>,
    ]);
  if (d.layout)
    sections.push([
      "structure",
      "Project structure",
      <dl key="p" className="tree">
        {d.layout.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>,
    ]);
  if (d.limits)
    sections.push([
      "limitations",
      "Limitations",
      <ul key="l" className="limits">
        {d.limits.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>,
    ]);

  return (
    <>
      <Header />
      <main className="wrap work project">
        <div className="project-head">
          <Icon slug={w.slug} />
          <div>
            <h1>{w.name}</h1>
            <p className="work-line">{w.line}</p>
          </div>
        </div>
        <Badges items={d.badges} />
        {w.links.length > 0 && (
          <p className="buttons">
            {w.links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label === "Code" && <GithubLogo />}
                {l.label === "Code" ? "View on GitHub" : l.label}
              </a>
            ))}
          </p>
        )}
        {first && (
          <Image className="shot" src={first.src} alt={first.alt} width={first.w} height={first.h} sizes={SIZES} priority />
        )}

        <div className="doc">
          <div className="doc-main">
            {sections.map(([id, title, body]) => (
              <section key={id} id={id}>
                <h2>{title}</h2>
                {body}
              </section>
            ))}
          </div>
          <aside>
            <nav aria-label="On this page">
              <h2>On this page</h2>
              <ul>
                {sections.map(([id, title]) => (
                  <li key={id}>
                    <a href={`#${id}`}>{title}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2>About</h2>
              <p>{w.year}</p>
              <p>{w.team ?? "Solo project"}</p>
            </div>
          </aside>
        </div>
        <Near w={w} />
      </main>
    </>
  );
}
