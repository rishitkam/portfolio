import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorkPage from "@/components/WorkPage";
import { bySlug, work } from "@/data/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  work.filter((w) => w.kind === "research").map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = bySlug((await params).slug);
  return { title: w?.name, description: w?.line };
}

export default async function Page({ params }: Props) {
  const w = bySlug((await params).slug);
  if (!w) notFound();
  return <WorkPage w={w} />;
}
