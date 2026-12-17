/**
 * The complete allowlist of publicly reachable paths.
 *
 * The proxy (proxy.ts) denies by default: a path is served only if it appears here
 * (exactly, or as a `/prefix/...` child). Anything else returns a hard 404.
 * Adding a marketing page therefore means adding it here too — that is
 * deliberate, so nothing reaches the public web by accident.
 *
 * Each path is also served in Finnish under /fi (/fi/pricing): list the
 * English path only. Pages live in app/[lang]/; see lib/i18n/paths.ts.
 *
 * Two entries were removed once we found them serving starter-kit boilerplate
 * to crawlers under our own brand:
 *
 *   /docs    Was rendering the shadcn "Taxonomy" template docs ("Welcome to the
 *            Next SaaS Stripe Starter documentation").
 *
 *   /guides  Was rendering the template's own tutorials ("using-next-auth-next-13",
 *            "build-blog-using-contentlayer-mdx"). Nothing of ours lives there.
 *
 * Both are now 301'd to guide.omnia-voice.com in next.config.js, and both are
 * excluded from the proxy matcher so the redirect fires before the
 * deny-by-default 404 below can shadow it. They must NOT be listed here.
 *
 * app/(docs)/ and content/docs|guides are now unreachable and can be deleted.
 *
 * @type {string[]}
 */
export const publicRoutes = [
  "/",
  "/blog",
  "/contact",
  "/partners",
  "/pricing",
  "/privacy",
  "/terms",
  "/cookies",
  // The use-case overview and its pages, /use-cases/<slug> from
  // config/use-cases.ts (generateStaticParams with dynamicParams false, so an
  // unknown slug is a 404).
  "/use-cases",
  // The product overview and its pages, /product/<slug> from config/product.ts.
  "/product",

  // Comparison pages. Served by app/(marketing)/[...slug] from
  // content/pages/*.mdx. Listed individually rather than behind a prefix
  // because the slugs are the search terms people actually type
  // ("vapi alternative"), and a /compare/ prefix would bury that.
  //
  // Deny-by-default means a new comparison page is invisible until it is added
  // here. That is deliberate: a page reaches the public web because someone
  // decided it should, not because a file appeared in a directory.
  "/vapi-alternative",
  "/retell-alternative",
  "/bland-alternative",
  "/elevenlabs-alternative",
  "/deepgram-alternative",
  "/openai-realtime-alternative",
];

/**
 * The API routes the site serves. Deny-by-default, like the pages: every other
 * path under /api is a 404 in proxy.ts, whether or not a route file
 * exists for it.
 */
export const publicApiRoutes = [
  "/api/contact", // the contact form (components/redesign/contact-form.tsx)
  "/api/voice/landing-demo", // Luna (components/voice/landing-voice-control.tsx)
  "/api/markdown", // the homepage as markdown, for Accept: text/markdown
  "/api/og", // share images
  "/api/well-known", // /.well-known/agent-skills, rewritten here in next.config.js
  "/api/review", // the translation review tool; 404 on the live site (lib/review/enabled.ts)
];
