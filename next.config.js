// Validates the environment (env.mjs) when the config loads.
import("./env.mjs");

// Content (content/blog, content/pages) is compiled by `contentlayer2 build`,
// which the dev and build scripts run before Next.js. Its Next.js plugin only
// hooks into webpack, and Next.js builds with Turbopack.

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Pages live under app/[lang]/, so there is no single root layout for a
    // URL that matches no page: app/global-not-found.tsx answers those.
    globalNotFound: true,
  },
  // The share-image route reads its fonts from disk (app/api/og/route.tsx).
  outputFileTracingIncludes: {
    "/api/og": ["./assets/fonts/Inter-Regular.ttf", "./assets/fonts/CalSans-SemiBold.ttf"],
  },
  async redirects() {
    // Documentation lives at guide.omnia-voice.com (Mintlify, repo
    // Matiyas-H/documentation). /docs and /guides on this domain previously
    // served the shadcn starter-kit boilerplate — "Welcome to the Next SaaS
    // Stripe Starter documentation" — which was publicly indexed under our
    // brand. Both are now permanently redirected to the real docs.
    //
    // A 301 rather than a proxy: one canonical hostname, no duplicate content
    // split across two domains, and no dependency on an upstream rewrite
    // target staying correct.
    return [
      { source: "/docs", destination: "https://guide.omnia-voice.com", permanent: true },
      { source: "/docs/:path*", destination: "https://guide.omnia-voice.com/:path*", permanent: true },
      { source: "/guides", destination: "https://guide.omnia-voice.com", permanent: true },
      { source: "/guides/:path*", destination: "https://guide.omnia-voice.com", permanent: true },
      // Was a word-for-word copy of the Jira post (93% the same text), so the
      // two competed for the same searches. Its one unique section, on the
      // Houston Inc. partnership, now lives in the post it points to.
      {
        source: "/blog/always-on-voice-ai-it-support",
        destination: "/blog/ai-voice-automation-it-support-jira-integration",
        permanent: true,
      },
      // The redesign was previewed under /redesign before it became the site.
      // Links to the preview land on the page it became.
      { source: "/redesign", destination: "/", permanent: true },
      { source: "/redesign/:path*", destination: "/:path*", permanent: true },
      // An identical copy of /llms-full.txt under an older name, which Google
      // was crawling from the sitemap as if it were a page.
      { source: "/llm.txt", destination: "/llms-full.txt", permanent: true },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/.well-known/agent-skills/index.json",
        destination: "/api/well-known/agent-skills",
      },
    ];
  },
  async headers() {
    const linkHeader = [
      '</sitemap.xml>; rel="sitemap"; type="application/xml"',
      '</.well-known/agent-skills/index.json>; rel="agent-skills"; type="application/json"',
      // Advertised the way documentation platforms do, so an agent fetching the
      // homepage discovers the index without having to guess the filename.
      '</llms.txt>; rel="llms-txt"; type="text/plain"',
      '</llms-full.txt>; rel="llms-full-txt"; type="text/plain"',
      '<https://guide.omnia-voice.com>; rel="service-doc"; type="text/html"',
    ].join(", ");

    return [
      {
        source: "/",
        headers: [
          { key: "Link", value: linkHeader },
          { key: "Vary", value: "Accept" },
        ],
      },
      // Previews (staging.omnia-voice.com among them) copy the live site, so
      // search engines are told to leave them out.
      ...(process.env.VERCEL_ENV === "preview"
        ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]
        : []),
    ];
  },
}

module.exports = nextConfig;
