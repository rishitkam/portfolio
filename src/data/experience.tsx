import Link from "next/link";
import type { Entry } from "@/components/Entries";

export const internship: Entry = {
  title: "AI Engineering Intern",
  meta: "Shiv Nadar Foundation, May to July 2026",
  text: (
    <>
      Built <Link href="/projects/invoice-ai">Invoice AI</Link>, which reads confidential invoices on local models and
      went from 27.7% to 95.0% accuracy on a 20-invoice benchmark, and the back end of an{" "}
      <Link href="/projects/enterprise-rag">access-controlled document search</Link>.
    </>
  ),
};
