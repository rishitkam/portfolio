import Link from "next/link";
import type { Entry } from "@/components/Entries";

export const internship: Entry = {
  title: "AI Engineering Intern",
  meta: "Shiv Nadar Foundation (HCL Group), May to July 2026",
  text: (
    <>
      Owned <Link href="/projects/invoice-ai">Invoice AI</Link> end to end, from requirements gathered across several
      teams to the deployed product. Also built the back end of an{" "}
      <Link href="/projects/enterprise-rag">access-controlled document search</Link>.
    </>
  ),
};
