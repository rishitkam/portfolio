import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { me } from "@/data/work";

export const metadata: Metadata = {
  title: "About",
  description: "Rishit Kamboj studies computer science and mathematics at Shiv Nadar University.",
};

/** Save a photo as public/me.png and it replaces the placeholder on the next build. */
const hasPhoto = existsSync(join(process.cwd(), "public", "me.png"));

type Entry = { when: string; title: string; text: string };

const education: Entry[] = [
  {
    when: "2024 to 2028",
    title: "B.Tech in Computer Science and Engineering, minor in Mathematics",
    text: "Shiv Nadar University, Delhi NCR. CGPA 9.56 out of 10.",
  },
  {
    when: "2024",
    title: "Class XII, CBSE, 97.4%",
    text: "Maharaja Sawai Man Singh Vidyalaya, Jaipur. School topper.",
  },
  {
    when: "2022",
    title: "Class X, CBSE, 98.6%",
    text: "Maharaja Sawai Man Singh Vidyalaya, Jaipur. School topper.",
  },
];

const recognition: Entry[] = [
  { when: "2024 to now", title: "Dean’s List, three times and counting", text: "Shiv Nadar University." },
  {
    when: "2026",
    title: "6th of more than 250 applicants, Hackdata",
    text: "Shiv Nadar University’s hackathon, March 2026.",
  },
  {
    when: "2024",
    title: "All-India rank under 700, ISI Admission Test",
    text: "Admitted to study Statistical Data Science at the Indian Statistical Institute, Kolkata, an Institute of National Importance (INI).",
  },
];

const experience: Entry[] = [
  {
    when: "May to July 2026",
    title: "AI Engineering Intern, Shiv Nadar Foundation",
    text: "Built two AI systems for reading invoices and searching internal documents.",
  },
  {
    when: "February 2026 to now",
    title: "Secretary, Food Affairs Committee, Shiv Nadar University",
    text: "Led reforms to campus dining.",
  },
];

const skills: [string, string][] = [
  ["Mathematics", "Linear algebra, probability and statistics, numerical analysis, differential equations, discrete mathematics"],
  ["AI and ML", "PyTorch, scikit-learn, LangGraph, retrieval, small language models, OR-Tools"],
  ["Languages", "Python, C, C++, Java, JavaScript, TypeScript, SQL, Bash"],
  ["Back end and web", "FastAPI, Node.js, React, WebRTC, MongoDB, PostgreSQL, MySQL, Docker, Linux"],
];

function Entries({ title, items }: { title: string; items: Entry[] }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="entries">
        {items.map((e) => (
          <div key={e.title}>
            <p className="when">{e.when}</p>
            <div>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <Header />
      <main className="wrap work about">
        <div className="about-head">
          <div className="portrait">
            {hasPhoto ? (
              <Image src="/me.png" alt={me.name} fill sizes="(max-width: 800px) 100vw, 420px" priority />
            ) : (
              <span aria-hidden="true">RK</span>
            )}
          </div>
          <div>
            <h1>About me</h1>
            <div className="prose">
              <p>
                I study computer science at Shiv Nadar University, with a minor in mathematics. I like problems where
                the maths decides something, and I like building the thing afterwards to see if it holds up.
              </p>
              <p>
                My research is on <Link href="/research/foa">detectors that can keep learning without being fooled</Link>{" "}
                and on <Link href="/research/uav-oran">keeping drones connected</Link>. I also spend a lot of time on
                small language models and open-source AI, and on <Link href="/projects">projects</Link> that put them to
                use.
              </p>
            </div>
            <dl className="facts">
              <div><dt>CGPA</dt><dd>9.56 / 10</dd></div>
              <div><dt>Degree</dt><dd>B.Tech, Computer Science</dd></div>
              <div><dt>Minor</dt><dd>Mathematics</dd></div>
              <div><dt>Graduating</dt><dd>2028</dd></div>
              <div><dt>Based in</dt><dd>Delhi NCR, India</dd></div>
            </dl>
            <p className="links">
              <a href={`mailto:${me.email}`}>Email</a>
              <a href={me.github}>GitHub</a>
              <a href={me.linkedin}>LinkedIn</a>
            </p>
          </div>
        </div>

        <Entries title="Experience" items={experience} />
        <Entries title="Education" items={education} />
        <Entries title="Recognition" items={recognition} />

        <section>
          <h2>Skills</h2>
          <div className="entries">
            {skills.map(([k, v]) => (
              <div key={k}>
                <p className="when">{k}</p>
                <p>{v}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
