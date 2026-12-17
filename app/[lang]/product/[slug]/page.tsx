import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { findProductPage, productPages } from "@/config/product";
import { JsonLd } from "@/components/json-ld";
import { DetailArticle, ProductLinks } from "@/components/redesign/detail-page";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";
import { faqPage } from "@/lib/structured-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): Awaited<PageProps["params"]>[] {
  return productPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const p = findProductPage((await params).slug);
  if (!p) return {};
  return pageMetadata({
    path: `/product/${p.slug}`,
    title: { absolute: p.metaTitle },
    description: p.description,
    ogHeading: p.title,
  });
}

export default async function ProductPage({ params }: PageProps) {
  const found = findProductPage((await params).slug);
  if (!found) notFound();
  const { t, href, localize } = await getI18n();
  const p = localize(found);
  return (
    <>
      <JsonLd data={[faqPage(p.faq)]} />
      <DetailArticle
        page={p}
        section={{ href: href("/product"), label: t("pages.product.detail.product", { group: p.group }) }}
        more={<ProductLinks current={`/product/${found.slug}`} title={t("pages.product.detail.moreOfThePlatform")} />}
      />
    </>
  );
}
