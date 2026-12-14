import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { comparisons } from "@/config/comparisons";
import { btnPrimary, btnSecondary } from "@/components/redesign/buttons";
import { frame } from "@/components/redesign/frame";
import { RedesignMdx } from "@/components/redesign/mdx";
import { rich } from "@/lib/i18n/core";
import { pagesIn } from "@/lib/i18n/content";
import { isLang, type Lang } from "@/lib/i18n/paths";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";

// The comparison pages (vapi-alternative and the rest) and the legal pages
// (terms, privacy, cookies), from content/pages/*.mdx. Which paths are served
// is decided in routes.ts, not here.

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

function getPage(params: Awaited<PageProps["params"]>, lang: Lang) {
  const slug = params?.slug?.join("/");
  return pagesIn(lang).find((page) => page.slugAsParams === slug) ?? null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await getI18n();
  const page = getPage(await params, lang);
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

// Only the pages generated below exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams({
  params,
}: {
  params: { lang: string };
}): Awaited<PageProps["params"]>[] {
  return pagesIn(isLang(params.lang) ? params.lang : "en").map((page) => ({
    slug: page.slugAsParams.split("/"),
  }));
}

export default async function ContentPage({ params }: PageProps) {
  const { lang, t, href } = await getI18n();
  const page = getPage(await params, lang);
  if (!page) notFound();

  const isComparison = comparisons.some((c) => c.slug === page.slugAsParams);

  return (
    <article>
      <header className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} px-5 py-16 md:px-10 md:py-24`}>
          <p className="mb-5 hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ov-muted)] md:block">
            {isComparison ? t("Compare") : t("Legal")}
          </p>
          <h1 className="max-w-[22ch] font-heading text-[2.5rem] leading-[1.05] [text-wrap:balance] md:text-[4rem]">
            {page.title}
          </h1>
          {page.description && (
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-[color:var(--ov-muted)] md:text-xl">
              {page.description}
            </p>
          )}
          {!isComparison && page.lang !== "en" && (
            // A translation of terms, privacy or cookie policy is for reading;
            // the English text is the one that applies.
            <p className="mt-6 max-w-[60ch] text-[15px] text-[color:var(--ov-muted)]">
              {rich(
                t(
                  "This is a translation for your convenience. If it differs from the <link>English version</link>, the English version applies.",
                ),
                {
                  link: (chunk) => (
                    <Link href={`/${page.slugAsParams}`} hrefLang="en" className="underline underline-offset-4">
                      {chunk}
                    </Link>
                  ),
                },
              )}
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
                  {t("Try it on your own calls.")}
                </h2>
                <p className="mt-2 text-[color:var(--ov-muted)]">
                  {t("Start free with 15 minutes, or talk to us about your setup.")}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="https://dashboard.omnia-voice.com/register" className={btnPrimary}>
                  {t("Get started for free")}
                </Link>
                <Link href={href("/contact")} className={btnSecondary}>
                  {t("Talk to sales")}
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
async function OtherComparisons({ current }: { current: string }) {
  const { t, href, localize } = await getI18n();
  const others = localize(comparisons.filter((c) => c.slug !== current));
  return (
    <nav aria-label={t("Other comparisons")} className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <p className="px-5 pb-6 pt-12 text-[17px] font-medium md:px-10">{t("How Omnia Voice compares")}</p>
        <ul className="grid gap-px border-t border-[color:var(--ov-line)] bg-[color:var(--ov-line)] sm:grid-cols-2 lg:grid-cols-5">
          {others.map((c) => (
            <li key={c.slug} className="bg-[color:var(--ov-ground)]">
              <Link
                href={href(`/${c.slug}`)}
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
