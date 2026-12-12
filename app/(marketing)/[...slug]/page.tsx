import Link from "next/link";
import { notFound } from "next/navigation";
import { allPages } from "contentlayer/generated";

import { Mdx } from "@/components/content/mdx-components";

import "@/styles/mdx.css";

import { Metadata } from "next";

import { comparisons } from "@/config/comparisons";
import { pageMetadata } from "@/lib/metadata";

interface PageProps {
  params: {
    slug: string[];
  };
}

async function getPageFromParams(params) {
  const slug = params?.slug?.join("/");
  const page = allPages.find((page) => page.slugAsParams === slug);

  if (!page) {
    return null;
  }

  return page;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const page = await getPageFromParams(params);

  if (!page) {
    return {};
  }

  // The path is slugAsParams ("vapi-alternative"), not slug: slug keeps the
  // content folder ("/pages/vapi-alternative"), which is not a URL we serve,
  // and was what og:url pointed at.
  return pageMetadata({
    path: `/${page.slugAsParams}`,
    title: page.metaTitle ? { absolute: page.metaTitle } : page.title,
    description: page.description,
    ogHeading: page.title,
    type: "article",
  });
}

export async function generateStaticParams(): Promise<PageProps["params"][]> {
  return allPages.map((page) => ({
    slug: page.slugAsParams.split("/"),
  }));
}

export default async function PagePage({ params }: PageProps) {
  const page = await getPageFromParams(params);

  if (!page) {
    notFound();
  }

  return (
    <section className="bg-[#FAFAF9] py-24 lg:py-32">
      <article className="container max-w-3xl">
        <div className="space-y-4">
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-[#1a1a1a] lg:text-5xl">
            {page.title}
          </h1>
          {page.description && (
            <p className="text-xl text-[#1a1a1a]/60">{page.description}</p>
          )}
        </div>
        <hr className="my-8 border-[#1a1a1a]/10" />
        <Mdx code={page.body.code} />
        {comparisons.some((c) => c.slug === page.slugAsParams) && (
          <OtherComparisons current={page.slugAsParams} />
        )}
      </article>
    </section>
  );
}

// Each comparison links to the other five, so a reader (and a crawler) who
// lands on one can reach the rest.
function OtherComparisons({ current }: { current: string }) {
  return (
    <nav aria-label="Other comparisons" className="mt-16 border-t border-[#1a1a1a]/10 pt-8">
      <p className="text-sm font-medium text-[#1a1a1a]">How Omnia Voice compares</p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
        {comparisons
          .filter((c) => c.slug !== current)
          .map((c) => (
            <li key={c.slug}>
              <Link
                href={`/${c.slug}`}
                className="text-sm text-[#1a1a1a]/60 underline-offset-4 hover:text-[#1a1a1a] hover:underline"
              >
                {c.label}
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
