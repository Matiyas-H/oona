import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { findProductPage, productPages } from "@/config/product";
import { JsonLd } from "@/components/json-ld";
import { DetailArticle, ProductLinks } from "@/components/redesign/detail-page";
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
  const p = findProductPage((await params).slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={[faqPage(p.faq)]} />
      <DetailArticle
        page={p}
        section={{ href: "/product", label: `Product / ${p.group}` }}
        more={<ProductLinks current={`/product/${p.slug}`} title="More of the platform" />}
      />
    </>
  );
}
