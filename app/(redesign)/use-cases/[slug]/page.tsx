import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { findUseCase, useCases } from "@/config/use-cases";
import { JsonLd } from "@/components/json-ld";
import { DetailArticle, UseCaseLinks } from "@/components/redesign/detail-page";
import { pageMetadata } from "@/lib/metadata";
import { faqPage } from "@/lib/structured-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): Awaited<PageProps["params"]>[] {
  return useCases.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const u = findUseCase((await params).slug);
  if (!u) return {};
  return pageMetadata({
    path: `/use-cases/${u.slug}`,
    title: { absolute: u.metaTitle },
    description: u.description,
    ogHeading: u.title,
  });
}

export default async function UseCasePage({ params }: PageProps) {
  const u = findUseCase((await params).slug);
  if (!u) notFound();
  return (
    <>
      <JsonLd data={[faqPage(u.faq)]} />
      <DetailArticle
        page={u}
        section={{ href: "/use-cases", label: "Use cases" }}
        more={<UseCaseLinks current={u.slug} title="More use cases" />}
      />
    </>
  );
}
