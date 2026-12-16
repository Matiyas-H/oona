// Translates the long pages (blog posts, comparisons, legal) paragraph by
// paragraph. Each English page in content/blog and content/pages has its
// Finnish in messages/content/<blog|pages>/<slug>.json, as English/Finnish
// pairs, and content/fi/… is generated from it.
//
//   OPENAI_API_KEY=… node scripts/i18n/translate-content.mjs
//   … translate-content.mjs blog/my-post        only these pages
//
// Only paragraphs (and title/description fields) whose English has no Finnish
// yet are translated: a new paragraph, or one whose English was edited. For an
// edited one, the model gets the Finnish of the paragraphs that were removed,
// and keeps that wording where it still fits. Everything else on the page keeps
// its Finnish. To correct the Finnish by hand, edit the "fi" of a pair in the
// JSON and run node scripts/i18n/check.mjs, which regenerates content/fi.

import {
  PROSE_FRONTMATTER,
  blocksOf,
  englishPages,
  frontmatterValue,
  isProse,
  loadPairs,
  readEnglishPage,
  savePairs,
  splitPage,
  writeFinnishPage,
} from "./catalog.mjs";
import { VOICE, complete, glossary, pool } from "./openai.mjs";

const only = process.argv.slice(2);
const pages = englishPages().filter((p) => !only.length || only.includes(p));

const system = `${VOICE}

You are translating parts of one page of the website: a blog post, a comparison with a competitor, or a legal page (terms, privacy policy, cookie policy). You get the whole English page for context, the parts to translate (each a Markdown block: a paragraph, heading, list item, table row or a front matter field's text), and the Finnish of parts that were removed from the page since it was last translated.
- If a part is an edited version of a removed part, start from that Finnish and change only what the edit requires.
- Keep Markdown exactly: heading and list markers, table pipes, emphasis, links. Translate link text; keep every URL exactly.
- Keep MDX components such as <Callout type="info"> and their props exactly; translate the text inside.
- Inline code stays as it is.
- Legal pages: precise, formal Finnish legal language. Do not add, drop or soften any obligation, right or condition. Keep company names, business IDs, addresses and email addresses exactly.
- Comparison pages: keep every competitor fact and number exactly; do not add claims.

Glossary:
${glossary()}

Return JSON {"<id>": "<Finnish>", …} with exactly the ids you were given.`;

// What a translation must keep: block type, links, components, table cells.
const shape = (s) =>
  [
    (s.match(/^(#{1,6} |[-*] |\d+\. |\| |> )/) ?? [""])[0].trim(),
    (s.match(/\]\(/g) ?? []).length,
    (s.match(/<\/?[A-Z]\w*/g) ?? []).length,
    (s.match(/\|/g) ?? []).length,
  ].join(",");

const failed = [];
await pool(pages, 4, async (page) => {
  const source = splitPage(readEnglishPage(page));
  const pairs = loadPairs(page);
  const known = new Map(pairs.blocks.map((b) => [b.en, b.fi]));
  const blocks = blocksOf(source).filter(isProse);
  const fields = PROSE_FRONTMATTER.map((k) => [k, frontmatterValue(source.frontmatter, k)]).filter(([, v]) => v !== undefined);

  const todo = {};
  blocks.forEach((b, i) => !known.has(b) && (todo[`b${i}`] = b));
  for (const [k, v] of fields) if (pairs.frontmatter[k]?.en !== v) todo[k] = v;
  if (Object.keys(todo).length) {
    const current = new Set(blocks);
    const removed = pairs.blocks.filter((b) => !current.has(b.en));
    for (const [k, v] of fields) if (pairs.frontmatter[k] && pairs.frontmatter[k].en !== v) removed.push(pairs.frontmatter[k]);
    const out = await complete(
      system,
      `ENGLISH PAGE:\n${readEnglishPage(page)}\n\nREMOVED PARTS (English and their Finnish):\n${JSON.stringify(removed, null, 1)}\n\nTRANSLATE:\n${JSON.stringify(todo, null, 1)}`,
    );
    for (const [id, en] of Object.entries(todo)) {
      const fi = typeof out[id] === "string" ? out[id].trim() : "";
      if (!fi) failed.push(`${page} ${id}: no translation`);
      else if (id.startsWith("b") && shape(fi) !== shape(en)) failed.push(`${page} ${id}: structure changed: ${fi.slice(0, 80)}`);
      else if (id.startsWith("b")) known.set(en, fi);
      else pairs.frontmatter[id] = { en, fi };
    }
  }

  // The page's order, and nothing it no longer has.
  const seen = new Set();
  pairs.blocks = blocks.filter((b) => known.has(b) && !seen.has(b) && seen.add(b)).map((en) => ({ en, fi: known.get(en) }));
  for (const k of Object.keys(pairs.frontmatter)) if (!fields.some(([f]) => f === k)) delete pairs.frontmatter[k];
  savePairs(page, pairs);
  const missing = writeFinnishPage(page);
  console.log(`${page}: ${Object.keys(todo).length} translated${missing.length ? `, ${missing.length} still missing` : ""}`);
});

if (failed.length) {
  console.log(`Not saved, run again to retry:\n${failed.map((f) => `  ${f}`).join("\n")}`);
  process.exitCode = 1;
}
