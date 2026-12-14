// Structured data (schema.org JSON-LD) for the public pages, rendered by
// components/json-ld.tsx. Search engines read it as a statement of fact, so
// every claim here is one the guide (guide.omnia-voice.com) makes, or a value
// shown on the page itself. Response time is deliberately absent: the site
// and the guide disagree on it, and that is not for markup to settle.
import { plans } from "@/config/plans";
import { canonicalOrigin, canonicalUrl, ogImageUrl, siteConfig } from "@/config/site";
import { isLang, localizeHref } from "@/lib/i18n/paths";


type Thing = Record<string, unknown>;

const organizationId = `${canonicalOrigin}/#organization`;
const websiteId = `${canonicalOrigin}/#website`;

export function organization(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    legalName: "Omnia Voice Oy",
    url: canonicalUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: `${canonicalOrigin}/omnia-logo.png`,
      width: 500,
      height: 500,
    },
    // Finnish Business ID, as printed in the site footer.
    taxID: "3468022-7",
    email: siteConfig.mailSupport,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Helsinki",
      addressCountry: "FI",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: canonicalUrl("/contact"),
    },
  };
}

export function website(): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: canonicalUrl("/"),
    publisher: { "@id": organizationId },
  };
}

// Every number here comes from config/plans.ts, the same list /pricing shows.
export function softwareApplication(): Thing {
  const prices = plans
    .map((plan) => plan.monthly)
    .filter((price): price is number => typeof price === "number");

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    url: canonicalUrl("/"),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "A platform for building voice AI agents that answer and make phone calls, call your own systems during the conversation, and speak 50+ languages.",
    featureList: [
      "Voice agents for inbound and outbound phone calls and the web",
      "Calls your APIs and MCP servers during a call",
      "50+ languages, detected automatically during a call",
      "Transfers to a person when needed",
      "Outbound campaigns of up to 1,000 people",
      "Speech-to-text on its own, streaming or batch",
    ],
    publisher: { "@id": organizationId },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: String(Math.min(...prices)),
      highPrice: String(Math.max(...prices)),
      // Every plan, Enterprise included; its price is agreed with sales, so it
      // is outside the range above.
      offerCount: String(plans.length),
      url: canonicalUrl("/pricing"),
    },
  };
}

// Mirrors an FAQ shown on the page, answer for answer. Google shows FAQ rich
// results only for government and health sites, but other search engines and
// AI assistants read the markup.
export function faqPage(items: { question: string; answer: string }[]): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function blogPosting(post: {
  title: string;
  description?: string;
  metaDescription?: string;
  date: string;
  slug: string;
  image?: string;
  // "fi" for the translation in content/fi/ (contentlayer's computed field).
  lang: string;
}): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription ?? post.description,
    image: post.image ? `${canonicalOrigin}${post.image}` : ogImageUrl(post.title),
    datePublished: post.date.slice(0, 10),
    inLanguage: post.lang,
    mainEntityOfPage: canonicalUrl(isLang(post.lang) ? localizeHref(post.lang, post.slug) : post.slug),
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
  };
}
