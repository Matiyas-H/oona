import Link from "next/link";
import { compareDesc } from "date-fns";

import { frame } from "@/components/redesign/frame";
import { pageMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/i18n/core";
import { postsIn } from "@/lib/i18n/content";
import { getI18n } from "@/lib/i18n/server";

export function generateMetadata() {
  return pageMetadata({
    path: "/blog",
    title: "Voice AI Blog: Case Studies and Guides",
    description:
      "Case studies and practical writing on voice AI for IT support, healthcare and customer service, from the Omnia Voice team in Helsinki.",
  });
}

export default async function BlogPage() {
  const { lang, t, href } = await getI18n();
  const posts = postsIn(lang)
    .filter((post) => post.published)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)));

  return (
    <>
      <section className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} px-5 py-16 md:px-10 md:py-24`}>
          <h1 className="font-heading text-[3rem] leading-[0.95] tracking-[-0.02em] md:text-[5rem]">
            {t("Blog.")}
          </h1>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-[color:var(--ov-muted)] md:text-xl">
            {t(
              "Notes on voice AI in production: what we build, what our customers run, and how our partners ship it.",
            )}
          </p>
        </div>
      </section>

      <section className="border-b border-[color:var(--ov-line)]">
        {/* One row per post, newest first. The whole row is the link. */}
        <ol className={`${frame} divide-y divide-[color:var(--ov-line)]`}>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={href(post.slug)}
                className="group grid gap-3 px-5 py-10 transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)] md:grid-cols-[11rem_minmax(0,1fr)_auto] md:gap-10 md:px-10"
              >
                <time
                  dateTime={post.date}
                  className="pt-1.5 text-sm tabular-nums text-[color:var(--ov-muted)]"
                >
                  {formatDate(post.date, lang)}
                </time>
                <div>
                  <h2 className="max-w-[30ch] font-heading text-2xl leading-[1.15] md:text-[1.875rem]">
                    {post.title}
                  </h2>
                  {post.description && (
                    <p className="mt-3 max-w-[64ch] leading-relaxed text-[color:var(--ov-muted)]">
                      {post.description}
                    </p>
                  )}
                </div>
                <span className="self-end text-[15px] text-[color:var(--ov-accent)] md:self-center">
                  <span className="border-b border-[color:var(--ov-accent-line)] pb-0.5 transition-colors group-hover:border-[color:var(--ov-accent)]">
                    {t("Read")}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
