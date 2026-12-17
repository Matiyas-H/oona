import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { findUseCase, useCases } from "@/config/use-cases";
import { JsonLd } from "@/components/json-ld";
import { DetailArticle, UseCaseLinks } from "@/components/redesign/detail-page";
import { getI18n } from "@/lib/i18n/server";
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
  const found = findUseCase((await params).slug);
  if (!found) notFound();
  const { t, href, localize } = await getI18n();
  const u = localize(found);
  return (
    <>
      <JsonLd data={[faqPage(u.faq)]} />
      <DetailArticle
        page={u}
        section={{ href: href("/use-cases"), label: t("common.useCases") }}
        more={<UseCaseLinks current={found.slug} title={t("pages.useCases.detail.moreUseCases")} />}
      />
    </>
  );
}
