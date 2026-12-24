import Image from "next/image";
import Link from "next/link";
import { hrefFor, work, type Work } from "@/data/work";
import FlightPath from "./FlightPath";
import Header from "./Header";
import Icon from "./Icon";

export default function WorkPage({ w }: { w: Work }) {
  const at = work.indexOf(w);
  const near = [work[(at + work.length - 1) % work.length], work[(at + 1) % work.length]];
  const max = w.bars ? Math.max(...w.bars.items.map((b) => b.value)) : 0;
  const [first, ...rest] = w.images ?? [];

  return (
    <>
      <Header />
      <main className="wrap work">
        <div className="work-head">
          <Icon slug={w.slug} />
          <h1>{w.name}</h1>
          <p className="work-line">{w.line}</p>
          {w.links.length > 0 && (
            <p className="links">
              {w.links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </p>
          )}
        </div>

        {w.slug === "uav-oran" && <FlightPath />}
        {first && (
          <Image className="shot" src={first.src} alt={first.alt} width={first.w} height={first.h} sizes="(max-width: 1180px) 100vw, 1100px" priority />
        )}

        <div className="work-body">
          <div className="prose">
            {w.body.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <dl className="facts">
            {w.results?.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            {w.built && (
              <div className="stack">
                <dt>Built with</dt>
                <dd>{w.built}</dd>
              </div>
            )}
            {w.team && (
              <div className="stack">
                <dt>Who</dt>
                <dd>{w.team}</dd>
              </div>
            )}
          </dl>
        </div>

        {w.bars && (
          <figure className="bars">
            <figcaption>{w.bars.title}</figcaption>
            <ul>
              {w.bars.items.map((b) => (
                <li key={b.label} className={b.ours ? "ours" : undefined}>
                  <span>{b.label}</span>
                  <span className="track">
                    <span style={{ width: `${(b.value / max) * 100}%` }} />
                  </span>
                  <span className="val">
                    {b.value.toFixed(1)}
                    {w.bars!.unit}
                  </span>
                </li>
              ))}
            </ul>
          </figure>
        )}

        {rest.map((im) => (
          <Image
            key={im.src}
            className={im.h > im.w ? "shot tall" : "shot"}
            src={im.src}
            alt={im.alt}
            width={im.w}
            height={im.h}
            sizes="(max-width: 1180px) 100vw, 1100px"
          />
        ))}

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
      </main>
    </>
  );
}
