import Image from "next/image";
import Link from "next/link";
import Fleet from "@/components/Fleet";
import FlightPath from "@/components/FlightPath";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import { bySlug, hrefFor, me, work } from "@/data/work";

const foa = bySlug("foa")!;
const uav = bySlug("uav-oran")!;
const recent = ["project-register", "linden", "orderknot", "graphite"].map((s) => bySlug(s)!);

export default function Home() {
  return (
    <>
      <div className="landing">
        <Header home />
        <div className="wrap intro">
          <h1>{me.name}</h1>
          <p>{me.title}</p>
        </div>
        <nav className="strip" aria-label="Projects">
          {work.map((w) => (
            <Link key={w.slug} href={hrefFor(w)}>
              <Icon slug={w.slug} />
              <span>{w.name}</span>
            </Link>
          ))}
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
                In our hardest test, attackers beat the usual self-learning detector in 43% of runs. They beat FOA in
                1.9%, the lowest of any method we tested that needs no labels. We are still developing it.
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
                We plan to train a reinforcement learning agent that prepares the next cell before the drone reaches
                it. The project was approved in October 2026 and is under way.
              </p>
            </div>
          </article>
        </section>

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
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2>Experience</h2>
          <div className="entries">
            <div>
              <p className="when">May to July 2026</p>
              <div>
                <h3>AI Engineering Intern, Shiv Nadar Foundation</h3>
                <p>
                  Built <Link href="/projects/invoice-ai">Invoice AI</Link>, which reads confidential invoices on local
                  models and went from 27.7% to 95.0% accuracy, and the back end of an{" "}
                  <Link href="/projects/enterprise-rag">access-controlled document search</Link>.
                </p>
              </div>
            </div>
            <div>
              <p className="when">February 2026 to now</p>
              <div>
                <h3>Secretary, Food Affairs Committee, Shiv Nadar University</h3>
                <p>Led reforms to campus dining.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2>Education</h2>
          <div className="entries">
            <div>
              <p className="when">2024 to 2028</p>
              <div>
                <h3>B.Tech in Computer Science and Engineering, Shiv Nadar University</h3>
                <p>CGPA 9.56 out of 10. Dean’s List three times.</p>
              </div>
            </div>
            <div>
              <p className="when">2024</p>
              <div>
                <h3>ISI Admission Test, all-India rank under 700</h3>
                <p>Admitted to the Indian Statistical Institute, Kolkata for Statistical Data Science.</p>
              </div>
            </div>
            <div>
              <p className="when">2024</p>
              <div>
                <h3>Maharaja Sawai Man Singh Vidyalaya, Jaipur</h3>
                <p>School topper in Class XII with 97.4%, and in Class X in 2022 with 98.6%.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <a href={`mailto:${me.email}`} className="mail">{me.email}</a>
        <p className="links">
          <a href={me.github}>GitHub</a>
          <a href={me.linkedin}>LinkedIn</a>
        </p>
      </footer>
    </>
  );
}
