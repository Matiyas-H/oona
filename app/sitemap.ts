import { MetadataRoute } from "next";
import { allPosts } from "contentlayer/generated";

import { comparisons as comparisonPages } from "@/config/comparisons";
import { productPages } from "@/config/product";
import { useCases } from "@/config/use-cases";
import { localizeHref, locales } from "@/lib/i18n/paths";

export default function sitemap(): MetadataRoute.Sitemap {
  // www, matching the canonical. The apex 301s here, so declaring the apex
  // pointed every sitemap entry at a redirect.
  const baseUrl = "https://www.omnia-voice.com";

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/partners`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookies`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];

  // Blog posts (each English post once; its translation is listed below with
  // the other Finnish pages)
  const blogPosts = allPosts.filter((post) => post.lang === "en").map((post) => ({
    url: `${baseUrl}${post.slug}`,
    lastModified: post.date ? new Date(post.date) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Comparison pages. Live but unlisted until now, which meant they could not
  // rank — and a comparison page that does not rank is a page nobody reads.
  const comparisons = comparisonPages.map(({ slug }) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // The use-case overview and one page per use case (config/use-cases.ts).
  // And the product overview and pages (config/product.ts).
  const useCasePages = [
    "/use-cases",
    ...useCases.map(({ slug }) => `/use-cases/${slug}`),
    "/product",
    ...productPages.map(({ slug }) => `/product/${slug}`),
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // /docs and /guides are deliberately absent. They mapped over the shadcn
  // starter-kit content that used to be served here, and every one of those
  // URLs now 301s to guide.omnia-voice.com — so listing them asked crawlers to
  // spend budget on ~15 redirects and kept the dead URLs alive in the index.
  //
  // The real documentation is a separate Mintlify site with its own sitemap at
  // https://guide.omnia-voice.com/sitemap.xml.

  // Every page is in English and Finnish: list both URLs, each naming the
  // other as its alternate (hreflang), with English as the default.
  const english = [...staticPages, ...useCasePages, ...comparisons, ...blogPosts];
  return english.flatMap((entry) => {
    const path = entry.url.slice(baseUrl.length) || "/";
    const urlIn = (lang: (typeof locales)[number]) => {
      const localized = localizeHref(lang, path);
      return localized === "/" ? `${baseUrl}/` : `${baseUrl}${localized}`;
    };
    const alternates = {
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, urlIn(l)])),
        "x-default": urlIn("en"),
      },
    };
    return locales.map((lang) => ({ ...entry, url: lang === "en" ? entry.url : urlIn(lang), alternates }));
  });
}
