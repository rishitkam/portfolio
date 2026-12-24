import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Entries, { type Entry } from "@/components/Entries";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { internship } from "@/data/experience";
import { me } from "@/data/work";

export const metadata: Metadata = {
  title: "About",
  description: "Rishit Kamboj applies machine learning to security and operations. Computer science, Shiv Nadar University.",
};

/** Save a photo as public/me.png and it replaces the placeholder on the next build. */
const hasPhoto = existsSync(join(process.cwd(), "public", "me.png"));

const experience: Entry[] = [
  internship,
  {
    title: "Secretary, Food Affairs Committee",
    meta: "Shiv Nadar University, February 2026 to now",
    text: "Led reforms to campus dining.",
  },
];

const education: Entry[] = [
  {
    title: "B.Tech in Computer Science and Engineering, minor in Mathematics",
    meta: "Shiv Nadar University, Delhi NCR, 2024 to 2028",
    text: "CGPA 9.56 out of 10.",
  },
  {
    title: "Class XII, CBSE, 97.4%",
    meta: "Maharaja Sawai Man Singh Vidyalaya, Jaipur, 2024",
    text: "School topper.",
  },
  {
    title: "Class X, CBSE, 98.6%",
    meta: "Maharaja Sawai Man Singh Vidyalaya, Jaipur, 2022",
    text: "School topper.",
  },
];

const recognition: Entry[] = [
  { title: "Dean’s List, three times and counting", meta: "Shiv Nadar University, 2024 to now" },
  { title: "6th of more than 250 applicants, Hackdata", meta: "Shiv Nadar University’s hackathon, March 2026" },
  {
    title: "All-India rank under 700, ISI Admission Test",
    meta: "Indian Statistical Institute, Kolkata, 2024",
    text: "Admitted to study Statistical Data Science at ISI, an Institute of National Importance (INI).",
  },
];

const skills: Entry[] = [
  {
    title: "Mathematics",
    text: "Linear algebra, probability and statistics, numerical analysis, differential equations, discrete mathematics",
  },
  { title: "AI and ML", text: "PyTorch, scikit-learn, LangGraph, retrieval, small language models, OR-Tools" },
  { title: "Languages", text: "Python, C, C++, Java, JavaScript, TypeScript, SQL, Bash" },
  { title: "Back end and web", text: "FastAPI, Node.js, React, WebRTC, MongoDB, PostgreSQL, MySQL, Docker, Linux" },
];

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
                I apply machine learning to problems that organisations face in security and operations. My research
                covers <Link href="/research/foa">intrusion detection that resists poisoning by attackers</Link> and{" "}
                <Link href="/research/uav-oran">radio resource allocation for drones on mobile networks</Link>.
              </p>
              <p>
                My <Link href="/projects">projects</Link> carry the same work into complete systems: fraud
                investigation, network threat detection, invoice processing and access-controlled document search. Where
                the data is confidential, I use small, open-source language models that run on the company’s own
                machines.
              </p>
              <p>
                I study computer science at Shiv Nadar University, Delhi NCR, with a minor in mathematics. My CGPA is
                9.56 out of 10, and I graduate in 2028.
              </p>
            </div>
          </div>
        </div>

        <div className="cvs">
          <Entries title="Experience" items={experience} />
          <Entries title="Education" items={education} />
          <Entries title="Recognition" items={recognition} />
          <Entries title="Skills" items={skills} />
        </div>
      </main>
      <Footer />
    </>
  );
}
