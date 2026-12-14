import Link from "next/link";
import { notFound } from "next/navigation";
import { allPosts } from "contentlayer/generated";
import { format } from "date-fns";

import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { btnPrimary } from "@/components/redesign/buttons";
import { frame } from "@/components/redesign/frame";
import { RedesignMdx } from "@/components/redesign/mdx";
import { pageMetadata } from "@/lib/metadata";
import { blogPosting } from "@/lib/structured-data";

interface PostPageProps {
  params: Promise<{ slug: string[] }>;
}

function getPost(params: Awaited<PostPageProps["params"]>) {
  const slug = params?.slug?.join("/");
  return allPosts.find((post) => post.slugAsParams === slug) ?? null;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const post = getPost(await params);
  if (!post) return {};
  return {
    ...pageMetadata({
      path: post.slug,
      title: post.metaTitle ? { absolute: post.metaTitle } : post.title,
      description: post.metaDescription ?? post.description,
      ogHeading: post.title,
      type: "article",
    }),
    authors: post.authors.map((author) => ({ name: author })),
  };
}

export function generateStaticParams(): Awaited<PostPageProps["params"]>[] {
  return allPosts.map((post) => ({ slug: post.slugAsParams.split("/") }));
}

const textLink =
  "border-b border-[color:var(--ov-accent-line)] pb-0.5 text-[15px] text-[color:var(--ov-accent)] transition-colors hover:border-[color:var(--ov-accent)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--ov-accent)]";

export default async function PostPage({ params }: PostPageProps) {
  const post = getPost(await params);
  if (!post) notFound();

  const author = post.authors?.[0] === "omnia-voice" ? "Omnia Voice" : post.authors?.[0];

  return (
    <article>
      <JsonLd data={blogPosting(post)} />
      <header className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} px-5 pb-14 pt-10 md:px-10 md:pb-20 md:pt-14`}>
          <Link href="/blog" className={textLink}>
            All posts
          </Link>
          <h1 className="mt-10 max-w-[22ch] font-heading text-[2.5rem] leading-[1.02] tracking-[-0.02em] md:text-[4rem]">
            {post.title}
          </h1>
          {post.description && (
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-[color:var(--ov-muted)] md:text-xl">
              {post.description}
            </p>
          )}
          <p className="mt-8 text-sm text-[color:var(--ov-muted)]">
            {author && <span className="text-[color:var(--ov-text)]">{author}</span>}
            {author && post.date && ", "}
            {post.date && (
              <time dateTime={post.date}>{format(new Date(post.date), "d MMMM yyyy")}</time>
            )}
          </p>
        </div>
      </header>

      {/* The text column sits left-aligned on the frame's grid, at a reading
          measure, rather than centred in empty space. */}
      <div className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} px-5 py-14 md:px-10 md:py-20`}>
          <div className="max-w-[68ch]">
            <RedesignMdx code={post.body.code} />
          </div>
        </div>
      </div>

      <div className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} flex flex-wrap items-center justify-between gap-6 px-5 py-10 md:px-10`}>
          <Link href="/blog" className={textLink}>
            All posts
          </Link>
          <Link
            href="https://dashboard.omnia-voice.com/register"
            className={btnPrimary}
          >
            Start building
          </Link>
        </div>
      </div>
    </article>
  );
}
