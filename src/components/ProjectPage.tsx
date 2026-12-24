import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { details, type Table } from "@/data/details";
import type { Work } from "@/data/work";
import Badges, { GithubLogo } from "./Badges";
import Bars from "./Bars";
import Code from "./Code";
import Diagram from "./Diagram";
import Footer from "./Footer";
import Header from "./Header";
import Icon from "./Icon";
import Near from "./Near";
import Toc from "./Toc";
import { themes, type SectionId } from "./themes";

const SIZES = "(max-width: 1180px) 100vw, 1100px";

function DataTable({ t }: { t: Table }) {
  return (
    <figure className="data">
      <figcaption>{t.title}</figcaption>
      <div className="scroll" tabIndex={0} role="region" aria-label={t.title}>
        <table>
          <thead>
            <tr>
              {t.head.map((h) => (
                <th key={h} scope="col">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r, n) => (
              <tr key={r[0]}>
                {r.map((c, i) =>
                  i === 0 ? (
                    <th key={i} scope="row">
                      {c}
                    </th>
                  ) : (
                    <td key={i} className={i === (t.best?.[n] ?? t.strong) ? "strong" : undefined}>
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
  const images = w.images ?? [];
  const first = w.video ? undefined : images[0];
  const rest = w.video ? images : images.slice(1);

  const theme = themes[w.slug];

  const all: Record<SectionId, [title: string, body: ReactNode] | null | undefined | false> = {
    overview: [
      "Overview",
      <div key="o" className="prose">
        {d.overview.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>,
    ],
    delivery: d.delivery && [
      "From requirements to delivery",
      <div key="d" className="prose">
        {d.delivery.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>,
    ],
    features: [
      "Features",
      <dl key="f" className="features" data-form={theme.features}>
        {d.features.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>,
    ],
    internals: [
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
    results: (d.tables || w.bars) && [
      "Results",
      <div key="r">
        {w.bars && <Bars bars={w.bars} />}
        {d.tables?.map((t) => <DataTable key={t.title} t={t} />)}
      </div>,
    ],
    screenshots: rest.length > 0 && [
      "Screenshots",
      <div key="s">
        {rest.map((im) => (
          <Image key={im.src} className="shot" src={im.src} alt={im.alt} width={im.w} height={im.h} sizes={SIZES} />
        ))}
      </div>,
    ],
    start: d.start && [
      "Getting started",
      <div key="g">
        {d.start.text && <p className="lead">{d.start.text}</p>}
        <Code text={d.start.code} />
      </div>,
    ],
    layout: d.layout && [
      "Project structure",
      <dl key="p" className="tree">
        {d.layout.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>,
    ],
    limits: d.limits && [
      "Limitations",
      <ul key="l" className="limits">
        {d.limits.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>,
    ],
  };
  const sections = theme.order.flatMap((id) => (all[id] ? [{ id, title: all[id][0], body: all[id][1] }] : []));

  return (
    <div
      className={`themed ${theme.font}`}
      style={{ "--tint": theme.tint, "--accent": theme.accent, "--label": `${theme.label}px` } as CSSProperties}
    >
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
        {w.video && (
          <figure className="film">
            <video controls playsInline preload="none" poster={w.video.poster} width={w.video.w} height={w.video.h} aria-label={w.video.label}>
              <source src={w.video.src} type="video/mp4" />
              <a href={w.video.src}>Download the recording</a>
            </video>
            <figcaption>{w.video.note}</figcaption>
          </figure>
        )}
        {first && (
          <Image className="shot" src={first.src} alt={first.alt} width={first.w} height={first.h} sizes={SIZES} priority />
        )}

        <Diagram slug={w.slug} caption={theme.caption} flow={d.flow} />

        <div className="doc">
          <div className="doc-main">
            {sections.map(({ id, title, body }) => (
              <section key={id} id={id}>
                <h2>{title}</h2>
                {body}
              </section>
            ))}
          </div>
          <aside>
            <Toc items={sections.map(({ id, title }) => [id, title])} />
            <div>
              <h2>About</h2>
              <p>{w.year}</p>
              <p>{w.team ?? "Solo project"}</p>
            </div>
          </aside>
        </div>
        <Near w={w} />
      </main>
      <Footer />
    </div>
  );
}
