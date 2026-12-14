// Writes the Finnish versions of the blog posts and content pages (comparisons,
// legal): content/blog/x.mdx → content/fi/blog/x.mdx, content/pages/x.mdx →
// content/fi/pages/x.mdx.
//
//   OPENAI_API_KEY=… node scripts/i18n/translate-content.mjs
//   … translate-content.mjs content/blog/x.mdx    only these files
//   … translate-content.mjs --all                 every file again
//
// A file is translated again only when its English has changed since the last
// run (messages/content-sources.json keeps a fingerprint of each). So a
// Finnish file you correct by hand stays corrected until the English changes.

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

import { VOICE, complete, glossary, pool, readJson, root, writeJson } from "./openai.mjs";

const DIRS = ["content/blog", "content/pages"];
const args = process.argv.slice(2);
const all = args.includes("--all");
const only = args.filter((a) => a.endsWith(".mdx"));

const fingerprints = readJson("messages/content-sources.json", {});
const hash = (text) => crypto.createHash("sha256").update(text).digest("hex").slice(0, 16);

const files = DIRS.flatMap((dir) =>
  fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith(".mdx")).map((f) => `${dir}/${f}`),
).filter((f) => !only.length || only.includes(f));

const todo = files.filter((f) => {
  const target = f.replace(/^content\//, "content/fi/");
  const source = fs.readFileSync(path.join(root, f), "utf8");
  return all || only.length || !fs.existsSync(path.join(root, target)) || fingerprints[f] !== hash(source);
});
console.log(`${files.length} files, ${todo.length} to translate`);

const system = `${VOICE}

You are translating one MDX file of the website: a blog post, a comparison with a competitor, or a legal page (terms, privacy policy, cookie policy). Return the whole file, translated, and nothing else: no code fence around it, no comments.
- Frontmatter (between the --- lines): translate only the values of title, description, metaTitle and metaDescription. Every other key and value stays exactly as it is (dates, authors, published, image…).
- Keep all MDX and JSX exactly: components such as <Callout type="info"> and <CookieSettings />, their props, and their closing tags. Translate the text between them.
- Keep Markdown structure: headings, lists, tables, emphasis, links. Translate link text; keep every URL exactly.
- Code blocks and inline code stay as they are.
- Quotes from named people are translated, keeping who said them.
- Legal pages: precise, formal Finnish legal language. Do not add, drop or soften any obligation, right or condition. Keep company names, business IDs, addresses and email addresses exactly.
- Comparison pages: keep every competitor fact and number exactly; do not add claims.

Glossary:
${glossary()}`;

// Internal links point at the Finnish page: /pricing → /fi/pricing. Files
// (/llms.txt, /images/…) and API routes stay as they are.
const localize = (href) =>
  /^\/(?!\/|api\/|fi(\/|$))[^.\s]*$/.test(href.split(/[?#]/)[0]) ? `/fi${href === "/" ? "" : href}` : href;
const localizeLinks = (mdx) =>
  mdx
    .replace(/\]\((\/[^)\s]*)\)/g, (_, href) => `](${localize(href)})`)
    .replace(/href="(\/[^"]*)"/g, (_, href) => `href="${localize(href)}"`);

const count = (text, re) => (text.match(re) ?? []).length;
const shape = (text) =>
  [/^```/gm, /<[A-Z]\w*/g, /^#{1,6} /gm, /\]\(/g, /^---$/gm].map((re) => count(text, re)).join(",");

const failed = [];
await pool(todo, 4, async (file) => {
  const source = fs.readFileSync(path.join(root, file), "utf8");
  let fi = (await complete(system, source, { json: false })).trim();
  fi = fi.replace(/^```(?:mdx|md)?\n([\s\S]*)\n```$/, "$1");
  fi = localizeLinks(fi) + "\n";
  // The structure must survive translation: same code blocks, components,
  // headings, links and frontmatter.
  if (shape(fi) !== shape(source)) {
    failed.push(`${file}: structure changed (${shape(source)} → ${shape(fi)})`);
    return;
  }
  const target = file.replace(/^content\//, "content/fi/");
  fs.mkdirSync(path.dirname(path.join(root, target)), { recursive: true });
  fs.writeFileSync(path.join(root, target), fi);
  fingerprints[file] = hash(source);
  console.log(`${target} written`);
});

writeJson(
  "messages/content-sources.json",
  Object.fromEntries(Object.entries(fingerprints).sort(([a], [b]) => a.localeCompare(b))),
);
if (failed.length) {
  console.log(`Not written, run again to retry:\n${failed.map((f) => `  ${f}`).join("\n")}`);
  process.exitCode = 1;
}
