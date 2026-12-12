import type { Metadata } from "next";

import { canonicalUrl, ogImageUrl, siteConfig } from "@/config/site";

// Per-page metadata for the public pages. Every indexable page states its own
// canonical, and its own og:url, which before this pointed at the homepage on
// every page that did not set one.
//
// A page's openGraph and twitter objects replace the root layout's rather than
// merging with them, so this rebuilds them whole: siteName, locale and image
// included.
export function pageMetadata({
  path,
  title,
  description = siteConfig.description,
  ogHeading,
  type = "website",
}: {
  path: string;
  // A plain string is completed by the root template ("%s | Omnia Voice").
  // Use { absolute } for a title that already names the brand.
  title: string | { absolute: string };
  description?: string;
  // The heading drawn on the share image. Defaults to the title.
  ogHeading?: string;
  type?: "website" | "article";
}): Metadata {
  const url = canonicalUrl(path);
  const fullTitle = typeof title === "string" ? `${title} | ${siteConfig.name}` : title.absolute;
  const image = ogImageUrl(ogHeading ?? (typeof title === "string" ? title : title.absolute));

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: "en_US",
      siteName: siteConfig.name,
      url,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
