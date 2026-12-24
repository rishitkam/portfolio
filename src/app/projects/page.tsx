import type { Metadata } from "next";
import Header from "@/components/Header";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Research and projects by Rishit Kamboj.",
};

export default function Page() {
  return (
    <>
      <Header />
      <Projects />
    </>
  );
}
