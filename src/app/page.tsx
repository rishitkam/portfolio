import Image from "next/image";
import Link from "next/link";
import Fleet from "@/components/Fleet";
import Dock from "@/components/Dock";
import Entries, { type Entry } from "@/components/Entries";
import Footer from "@/components/Footer";
import FlightPath from "@/components/FlightPath";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import { internship } from "@/data/experience";
import { bySlug, hrefFor, me, work } from "@/data/work";

const foa = bySlug("foa")!;
const uav = bySlug("uav-oran")!;
const recent = ["project-register", "linden", "graphite", "cyclops"].map((s) => bySlug(s)!);

const education: Entry[] = [
  {
    title: "B.Tech in Computer Science and Engineering, minor in Mathematics",
    meta: "Shiv Nadar University, 2024 to 2028",
    text: (
      <>
        CGPA 9.56 out of 10. Dean’s List three times and counting. More <Link href="/about">about me</Link>.
      </>
    ),
  },
];

export default function Home() {
  return (
    <>
      <div className="landing">
        <Header home />
        <div className="wrap intro">
          <h1>{me.name}</h1>
          <p>{me.title}</p>
        </div>
        <nav aria-label="Projects">
          <Dock axis="x" className="strip">
            {work.map((w) => (
              <Link key={w.slug} href={hrefFor(w)} data-dock>
                <Icon slug={w.slug} />
                <span>{w.name}</span>
              </Link>
            ))}
          </Dock>
        </nav>
      </div>

      <main className="wrap">
        <section id="research">
          <h2>Research</h2>
          <article className="study">
            <div className="study-fig"><Fleet /></div>
            <div>
              <h3><Link href={hrefFor(foa)}>{foa.name}</Link></h3>
              <p>{foa.line}</p>
              <p>
                Under strong traffic drift, attackers compromised FOA in 1.9% of runs, against 8.3% for the next best
                label-free method and 43.1% for the weakest. The method is in active development.
              </p>
              <p className="links">
                {foa.links.slice(0, 2).map((l) => (
                  <a key={l.href} href={l.href}>{l.label}</a>
                ))}
              </p>
            </div>
          </article>
          <article className="study">
            <div className="study-fig"><FlightPath /></div>
            <div>
              <h3><Link href={hrefFor(uav)}>{uav.name}</Link></h3>
              <p>{uav.line}</p>
              <p>
                The planned method is a reinforcement learning agent that reserves capacity in the next cell before the
                drone arrives. The project was approved in October 2026 and is under way.
              </p>
            </div>
          </article>
        </section>

        <div className="cvs">
          <Entries title="Experience" items={[internship, { title: "Secretary, Food Affairs Committee", meta: "Shiv Nadar University, February 2026 to now" }]} />
          <Entries title="Education" items={education} />
        </div>

        <section>
          <div className="row">
            <h2>Recent projects</h2>
            <Link href="/projects">All projects</Link>
          </div>
          <div className="grid">
            {recent.map((w) => (
              <Link key={w.slug} href={hrefFor(w)} className="card">
                <span className="card-fig">
                  <Image src={w.images![0].src} alt="" width={w.images![0].w} height={w.images![0].h} sizes="(max-width: 700px) 100vw, 540px" />
                </span>
                <h3>{w.name}</h3>
                <p>{w.line}</p>
                <p className="boast">{w.boast}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
