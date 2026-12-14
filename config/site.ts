import { SidebarNavItem, SiteConfig } from "types";

import { comparisons } from "./comparisons";

// NEXT_PUBLIC_APP_URL is set with a trailing slash in production, so joining
// it to a path gave "https://www.omnia-voice.com//og.jpg". Strip it once, here.
// Read straight from process.env, not env.mjs: client components import this
// file, and env.mjs would bring zod with it. next.config.js still validates
// the environment at build time.
const site_url = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/+$/, "");

// The one address search engines should index, whatever deployment is serving
// the page. Hard-coded for the same reason as in app/sitemap.ts and
// robots.txt: the apex 301s to www, and a preview URL is never canonical.
export const canonicalOrigin = "https://www.omnia-voice.com";

export function canonicalUrl(path: string) {
  return path === "/" ? `${canonicalOrigin}/` : `${canonicalOrigin}${path}`;
}

// Share image drawn by app/api/og. /og.jpg, which every page used to name, was
// never committed, so every shared link had a broken image.
export function ogImageUrl(heading: string, mode: "light" | "dark" = "light") {
  const url = new URL(`${site_url}/api/og`);
  url.searchParams.set("heading", heading);
  url.searchParams.set("type", "Omnia Voice");
  url.searchParams.set("mode", mode);
  return url.toString();
}

export const siteConfig: SiteConfig = {
  name: "Omnia Voice",
  // Feeds <meta name="description">, og:description and twitter:description
  // via app/layout.tsx. It was an empty string, so Next omitted the tags
  // entirely — every page shipped with no description and every shared link
  // rendered a blank card.
  //
  // Search engines show this as the homepage's summary, so it says only what
  // the guide (guide.omnia-voice.com) says. "~250ms response" came out: the
  // guide puts a typical answer at around a second after the caller stops.
  description:
    "Build voice AI agents that answer the phone, use your tools, and speak 50+ languages. Audio-native, EU-hosted or self-hosted.",
  url: site_url,
  ogImage: ogImageUrl("Voice AI agents that answer the phone"),
  links: {
    twitter: "/",
    github: "/",
  },
  mailSupport: "support@omnia-voice.com",
};

export const footerLinks: SidebarNavItem[] = [
  {
    title: "Company",
    items: [
      { title: "Partners", href: "/partners" },
      { title: "Pricing", href: "/pricing" },
      { title: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Content",
    items: [
      { title: "Docs", href: "https://guide.omnia-voice.com" },
      { title: "Blog", href: "/blog" },
      { title: "Healthcare AI", href: "/blog/ai-voice-automation-healthcare-transformation" },
      { title: "IT Support AI", href: "/blog/ai-voice-automation-it-support-jira-integration" },
    ],
  },
  {
    title: "Compare",
    items: comparisons.map(({ slug, label }) => ({ title: label, href: `/${slug}` })),
  },
  {
    title: "Legal",
    items: [
      { title: "Privacy Policy", href: "/privacy" },
      { title: "Terms & Conditions", href: "/terms" },
    ],
  },
];
