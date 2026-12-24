import Image from "next/image";
import type { Work } from "@/data/work";
import Bars from "./Bars";
import Detection from "./Detection";
import Footer from "./Footer";
import FlightPath from "./FlightPath";
import Fleet from "./Fleet";
import Header from "./Header";
import Icon from "./Icon";
import Near from "./Near";

export default function WorkPage({ w }: { w: Work }) {
  const [first, ...rest] = w.images ?? [];

  return (
    <>
      <Header />
      <main className="wrap work">
        <div className="project-head">
          <Icon slug={w.slug} />
          <div>
            <h1>{w.name}</h1>
            <p className="work-line">{w.line}</p>
          </div>
        </div>
        {w.links.length > 0 && (
          <p className="buttons">
            {w.links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </p>
        )}

        {w.slug === "uav-oran" && <FlightPath />}
        {w.slug === "foa" && <Fleet />}
        {first && (
          <Image className="shot" src={first.src} alt={first.alt} width={first.w} height={first.h} sizes="(max-width: 1180px) 100vw, 1100px" priority />
        )}

        <div className="work-body" data-solo={!w.results || undefined}>
          <div className="prose">
            {w.body?.map((p) => (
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
            {w.status && (
              <div className="stack">
                <dt>Status</dt>
                <dd>{w.status}</dd>
              </div>
            )}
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

        {w.bars && <Bars bars={w.bars} />}

        {w.slug === "foa" && <Detection />}

        {w.journey && (
          <section className="journey">
            <h2>How we got here</h2>
            <ol>
              {w.journey.map((s, i, all) => (
                <li key={s.title}>
                  <p className="when">
                    <span className={s.when === all[i - 1]?.when ? "sr" : undefined}>{s.when}</span>
                  </p>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}
        {w.next && (
          <section className="next">
            <h2>What comes next</h2>
            {w.next.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </section>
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

        <Near w={w} />
      </main>
      <Footer />
    </>
  );
}
