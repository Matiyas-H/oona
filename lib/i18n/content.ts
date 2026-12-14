import { allPages, allPosts, type Page, type Post } from "contentlayer/generated";

import type { Lang } from "./paths";

// The blog posts and the content pages (comparisons, legal) in a language:
// each English document, replaced by its translation from content/fi/ when
// there is one. A document without a translation yet stays in English rather
// than disappearing from the Finnish site.
function inLang<T extends Page | Post>(docs: T[], lang: Lang): T[] {
  const english = docs.filter((d) => d.lang === "en");
  if (lang === "en") return english;
  return english.map((doc) => docs.find((d) => d.lang === lang && d.slug === doc.slug) ?? doc);
}

export const postsIn = (lang: Lang) => inLang(allPosts, lang);
export const pagesIn = (lang: Lang) => inLang(allPages, lang);
