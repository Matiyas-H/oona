// Reading and writing the translation files, shared by the i18n scripts.
//
// Short copy (headings, buttons, cards, FAQs, product pages…):
//   messages/en.json        { "hero": { "voiceAiForCustomerExperience": "Voice AI for…" } }
//   messages/fi.json        the same IDs, in the same order, with the Finnish
//   messages/fi.lock.json   for each ID, the English its Finnish was written
//                           from, so a change to the English shows up
//
// Long pages (blog posts, comparisons, legal) are written in MDX under
// content/blog and content/pages. Their Finnish is kept paragraph by paragraph:
//   messages/content/<blog|pages>/<slug>.json
//     { "frontmatter": { "title": { "en": …, "fi": … }, … },
//       "blocks": [ { "en": …, "fi": … }, … ] }
// and content/fi/<blog|pages>/<slug>.mdx is generated from it (writeFinnishPage):
// don't edit those files, edit the JSON.

import fs from "node:fs";
import path from "node:path";

import { root } from "./openai.mjs";

// { a: { b: "x" } } ⇄ { "a.b": "x" }
export function flatten(tree, prefix = "") {
  const out = {};
  for (const [key, value] of Object.entries(tree)) {
    const id = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out[id] = value;
    else Object.assign(out, flatten(value, id));
  }
  return out;
}
export function nest(flat) {
  const out = {};
  for (const id of Object.keys(flat).sort()) {
    const parts = id.split(".");
    let node = out;
    for (const part of parts.slice(0, -1)) node = node[part] ??= {};
    node[parts.at(-1)] = flat[id];
  }
  return out;
}

const read = (rel, fallback) =>
  fs.existsSync(path.join(root, rel)) ? JSON.parse(fs.readFileSync(path.join(root, rel), "utf8")) : fallback;
const write = (rel, data) => {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), JSON.stringify(data, null, 2) + "\n");
};

// The catalogues, flat ({ "hero.title": "…" }). Saved nested and sorted, so
// en.json and fi.json list the same IDs on the same lines.
export const loadCatalog = (lang) => flatten(read(`messages/${lang}.json`, {}));
export const saveCatalog = (lang, flat) => write(`messages/${lang}.json`, nest(flat));
export const loadLock = () => read("messages/fi.lock.json", {});
export const saveLock = (lock) =>
  write("messages/fi.lock.json", Object.fromEntries(Object.keys(lock).sort().map((id) => [id, lock[id]])));

// Placeholders and markup a translation must keep: {name}, <link>…</link>.
export const tags = (s) => [...s.matchAll(/<\/?(\w+)>|\{(\w+)\}/g)].map((m) => m[0]).sort().join(" ");

// ── Long pages ──────────────────────────────────────────────────────────────

export const CONTENT_DIRS = ["blog", "pages"];
// Front matter fields with text to translate. Everything else (date, image,
// authors…) is copied from the English.
export const PROSE_FRONTMATTER = ["title", "description", "metaTitle", "metaDescription"];

export const englishPages = () =>
  CONTENT_DIRS.flatMap((dir) =>
    fs
      .readdirSync(path.join(root, "content", dir))
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => `${dir}/${f.replace(/\.mdx$/, "")}`),
  );
export const readEnglishPage = (page) => fs.readFileSync(path.join(root, "content", `${page}.mdx`), "utf8");
export const loadPairs = (page) => read(`messages/content/${page}.json`, { frontmatter: {}, blocks: [] });
export const savePairs = (page, pairs) => write(`messages/content/${page}.json`, pairs);

// An MDX file → its front matter lines, and its body as blocks (paragraphs,
// headings, list items, tables, components) with the blank lines between them.
// A code fence stays one block even when it has blank lines inside.
export function splitPage(mdx) {
  const m = mdx.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error("no front matter");
  const body = mdx.slice(m[0].length);
  const parts = []; // alternating separator, block, separator, block, …, separator
  let sep = "";
  let block = [];
  let inFence = false;
  for (const line of body.split("\n")) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (!inFence && line.trim() === "") {
      if (block.length) parts.push(sep, block.join("\n")), (sep = ""), (block = []);
      sep += "\n";
    } else block.push(line);
  }
  if (block.length) parts.push(sep, block.join("\n")), (sep = "");
  parts.push(sep);
  return { frontmatter: m[1].split("\n"), parts };
}
export const blocksOf = ({ parts }) => parts.filter((_, i) => i % 2 === 1);
// splitPage's parts back into the body: each separator is one "\n" per blank line.
export const joinParts = (parts) =>
  parts.flatMap((part, i) => (i % 2 === 0 ? Array(part.length).fill("") : [part])).join("\n");
export const frontmatterValue = (lines, key) => {
  const line = lines.find((l) => l.startsWith(`${key}:`));
  if (!line) return undefined;
  const raw = line.slice(key.length + 1).trim();
  return raw.startsWith('"') ? JSON.parse(raw) : raw;
};

// A block with nothing to translate: a code fence, an image, a component tag
// alone, a table rule, a horizontal rule.
export const isProse = (block) =>
  !/^\s*```/.test(block) && /\p{L}/u.test(block.replace(/<\/?[A-Z]\w*[^>]*>|\]\([^)]*\)|`[^`]*`|https?:\/\/\S+/gu, ""));

// Links to pages point at the Finnish page: /pricing → /fi/pricing. Files
// (/llms.txt, /images/…) and API routes stay as they are.
const localizeHref = (href) =>
  /^\/(?!\/|api\/|fi(\/|$))[^.\s]*$/.test(href.split(/[?#]/)[0]) ? `/fi${href === "/" ? "" : href}` : href;
export const localizeLinks = (mdx) =>
  mdx
    .replace(/\]\((\/[^)\s]*)\)/g, (_, href) => `](${localizeHref(href)})`)
    .replace(/href="(\/[^"]*)"/g, (_, href) => `href="${localizeHref(href)}"`);

// The English page with each block and front matter field replaced by its
// Finnish, matched on the English text. Returns the blocks that have no Finnish
// yet; the page is written only when there are none.
export function writeFinnishPage(page) {
  const source = splitPage(readEnglishPage(page));
  const pairs = loadPairs(page);
  const fiOf = new Map(pairs.blocks.map((b) => [b.en, b.fi]));
  const missing = [];
  const parts = source.parts.map((part, i) => {
    if (i % 2 === 0 || !isProse(part)) return part;
    if (!fiOf.has(part)) missing.push(part);
    return fiOf.get(part) ?? part;
  });
  const frontmatter = source.frontmatter.map((line) => {
    const key = PROSE_FRONTMATTER.find((k) => line.startsWith(`${k}:`));
    if (!key) return line;
    const pair = pairs.frontmatter[key];
    if (!pair || pair.en !== frontmatterValue(source.frontmatter, key)) {
      missing.push(`${key}: ${frontmatterValue(source.frontmatter, key)}`);
      return line;
    }
    return `${key}: ${JSON.stringify(pair.fi)}`;
  });
  if (!missing.length) {
    const target = path.join(root, "content/fi", `${page}.mdx`);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(
      target,
      `---\n# Generated from messages/content/${page}.json by scripts/i18n/translate-content.mjs.\n# Edit the JSON, not this file.\n${frontmatter.join("\n")}\n---\n` +
        localizeLinks(joinParts(parts)),
    );
  }
  return missing;
}
