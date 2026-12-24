import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="wrap work">
        <h1>This page does not exist.</h1>
        <p className="links"><Link href="/projects">All projects</Link></p>
      </main>
    </>
  );
}
