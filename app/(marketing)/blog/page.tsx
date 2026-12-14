import { allPosts } from "contentlayer/generated";
import { compareDesc } from "date-fns";

import { BlogPosts } from "@/components/blog-posts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Voice AI Blog: Case Studies and Guides",
  description:
    "Case studies and practical writing on voice AI for IT support, healthcare and customer service, from the Omnia Voice team in Helsinki.",
});

export default async function BlogPage() {
  const posts = allPosts
    .filter((post) => post.published)
    .sort((a, b) => {
      return compareDesc(new Date(a.date), new Date(b.date));
    });

  return (
    <main>
      <BlogPosts posts={posts} />
    </main>
  );
}
