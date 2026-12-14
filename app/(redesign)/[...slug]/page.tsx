import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allPages } from "contentlayer/generated";
import { ArrowUpRight } from "lucide-react";

import { comparisons } from "@/config/comparisons";
import { btnPrimary, btnSecondary } from "@/components/redesign/buttons";
import { frame } from "@/components/redesign/frame";
import { RedesignMdx } from "@/components/redesign/mdx";
import { pageMetadata } from "@/lib/metadata";

// The comparison pages (vapi-alternative and the rest) and the legal pages
// (terms, privacy, cookies), from content/pages/*.mdx. Which paths are served
// is decided in routes.ts, not here.

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

function getPage(params: Awaited<PageProps["params"]>) {
  const slug = params?.slug?.join("/");
  return allPages.find((page) => page.slugAsParams === slug) ?? null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = getPage(await params);
  if (!page) return {};
  // The path is slugAsParams ("vapi-alternative"), not slug: slug keeps the
  // content folder ("/pages/vapi-alternative"), which is not a URL we serve.
  return pageMetadata({
    path: `/${page.slugAsParams}`,
    title: page.metaTitle ? { absolute: page.metaTitle } : page.title,
    description: page.description,
    ogHeading: page.title,
    type: "article",
  });
}

export function generateStaticParams(): Awaited<PageProps["params"]>[] {
  return allPages.map((page) => ({ slug: page.slugAsParams.split("/") }));
}

export default async function ContentPage({ params }: PageProps) {
  const page = getPage(await params);
  if (!page) notFound();

  const isComparison = comparisons.some((c) => c.slug === page.slugAsParams);

  return (
    <article>
      <header className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} px-5 py-16 md:px-10 md:py-24`}>
          <p className="mb-5 hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ov-muted)] md:block">
            {isComparison ? "Compare" : "Legal"}
          </p>
          <h1 className="max-w-[22ch] font-heading text-[2.5rem] leading-[1.05] [text-wrap:balance] md:text-[4rem]">
            {page.title}
          </h1>
          {page.description && (
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-[color:var(--ov-muted)] md:text-xl">
              {page.description}
            </p>
          )}
        </div>
      </header>

      <div className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} px-5 py-14 md:px-10 md:py-20`}>
          <div className="max-w-[68ch]">
            <RedesignMdx code={page.body.code} />
          </div>
        </div>
      </div>

      {isComparison && (
        <>
          <div className="border-b border-[color:var(--ov-line)]">
            <div
              className={`${frame} flex flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-10`}
            >
              <div>
                <h2 className="font-heading text-[1.75rem] leading-[1.15] md:text-[2.25rem]">
                  Try it on your own calls.
                </h2>
                <p className="mt-2 text-[color:var(--ov-muted)]">
                  Start free with 15 minutes, or talk to us about your setup.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="https://dashboard.omnia-voice.com/register" className={btnPrimary}>
                  Get started for free
                </Link>
                <Link href="/contact" className={btnSecondary}>
                  Talk to sales
                </Link>
              </div>
            </div>
          </div>
          <OtherComparisons current={page.slugAsParams} />
        </>
      )}
    </article>
  );
}

// Each comparison links to the other five, so a reader (and a crawler) who
// lands on one can reach the rest.
function OtherComparisons({ current }: { current: string }) {
  const others = comparisons.filter((c) => c.slug !== current);
  return (
    <nav aria-label="Other comparisons" className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <p className="px-5 pb-6 pt-12 text-[17px] font-medium md:px-10">How Omnia Voice compares</p>
        <ul className="grid gap-px border-t border-[color:var(--ov-line)] bg-[color:var(--ov-line)] sm:grid-cols-2 lg:grid-cols-5">
          {others.map((c) => (
            <li key={c.slug} className="bg-[color:var(--ov-ground)]">
              <Link
                href={`/${c.slug}`}
                className="group flex items-center justify-between gap-3 px-5 py-6 text-[15px] transition-colors hover:bg-[color:var(--ov-hover)] md:px-10 lg:px-6"
              >
                {c.label}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 text-[color:var(--ov-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
