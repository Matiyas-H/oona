import type { Metadata } from "next";

import { canonicalUrl, ogImageUrl, siteConfig } from "@/config/site";
import { localizeHref, locales } from "@/lib/i18n/paths";
import { getI18n } from "@/lib/i18n/server";

// Per-page metadata for the public pages. Every indexable page states its own
// canonical, and its own og:url, which before this pointed at the homepage on
// every page that did not set one.
//
// A page's openGraph and twitter objects replace the root layout's rather than
// merging with them, so this rebuilds them whole: siteName, locale and image
// included.
//
// Pass the English text and the English path: this translates them for the
// page's language, and lists the page in every language (hreflang), with
// English as the default for everyone else.
export async function pageMetadata({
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
}): Promise<Metadata> {
  const { lang, t } = await getI18n();
  title = typeof title === "string" ? t(title) : { absolute: t(title.absolute) };
  description = t(description);
  ogHeading = ogHeading && t(ogHeading);

  const url = canonicalUrl(localizeHref(lang, path));
  const fullTitle = typeof title === "string" ? `${title} | ${siteConfig.name}` : title.absolute;
  const image = ogImageUrl(ogHeading ?? (typeof title === "string" ? title : title.absolute));
  const languages = {
    ...Object.fromEntries(locales.map((l) => [l, canonicalUrl(localizeHref(l, path))])),
    "x-default": canonicalUrl(path),
  };

  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type,
      locale: lang === "fi" ? "fi_FI" : "en_US",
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
