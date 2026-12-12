export const dynamic = "force-static";

// www, matching the canonical the apex redirects to. Declaring the apex here
// pointed Host: and Sitemap: at a URL that 301s.
const BASE_URL = "https://www.omnia-voice.com";

const BLOCKED_PATHS = [
  "/dashboard",
  "/dashboard/",
  "/api/",
  "/login",
  "/register",
  "/auth/",
];

function buildRobotsTxt(): string {
  const lines: string[] = [];

  // Content Signals (contentsignals.org) — declares AI usage preferences.
  // Public content is open to search, AI retrieval, and AI training.
  lines.push("# Content Signals — https://contentsignals.org");
  lines.push("Content-Signal: search=yes, ai-input=yes, ai-train=yes");
  lines.push("");

  // Single rule set for all crawlers (search, AI retrieval, AI training).
  // Only private/auth paths are off-limits.
  lines.push("User-agent: *");
  // The share image every page names in og:image sits under /api/, which is
  // otherwise off-limits. Link-preview crawlers that honour robots.txt (X's,
  // LinkedIn's) would skip it and show a card with no image. Listed first for
  // parsers that take the first match; Google takes the longest.
  lines.push("Allow: /api/og");
  for (const path of BLOCKED_PATHS) {
    lines.push(`Disallow: ${path}`);
  }
  lines.push("Allow: /");
  lines.push("");

  lines.push(`Sitemap: ${BASE_URL}/sitemap.xml`);
  lines.push(`Host: ${BASE_URL}`);
  lines.push("");

  // Point language models at the structured description of this site and at
  // the developer documentation. Assistants increasingly read robots.txt to
  // find these, and the docs live on a separate host they would not otherwise
  // discover from here.
  lines.push("# For language models");
  lines.push(`# Index:         ${BASE_URL}/llms.txt`);
  lines.push(`# Full text:     ${BASE_URL}/llms-full.txt`);
  lines.push("# Documentation: https://guide.omnia-voice.com");
  lines.push("");

  return lines.join("\n");
}

export async function GET() {
  return new Response(buildRobotsTxt(), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
