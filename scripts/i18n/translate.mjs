// Fills in messages/fi.json: translates the strings in messages/en.json that
// have no Finnish yet, and drops translations whose English is gone.
//
//   node scripts/i18n/extract.mjs              first, to update en.json
//   OPENAI_API_KEY=… node scripts/i18n/translate.mjs
//   … translate.mjs --redo "English text"      translate one string again
//   … translate.mjs --all                      translate everything again
//
// To change a translation by hand, edit messages/fi.json: this script never
// touches a string that already has one, unless told to with --redo or --all.
// Terms the whole site must use are in messages/glossary.md.

import { VOICE, complete, glossary, pool, readJson, writeJson } from "./openai.mjs";

const en = readJson("messages/en.json", {});
const fi = readJson("messages/fi.json", {});
const sources = readJson("messages/.sources.json", {});

const args = process.argv.slice(2);
const redo = new Set(args.flatMap((a, i) => (args[i - 1] === "--redo" ? [a] : [])));
const all = args.includes("--all");

const todo = Object.keys(en).filter((s) => all || redo.has(s) || !(s in fi));
console.log(`${Object.keys(en).length} strings, ${todo.length} to translate`);

const system = `${VOICE}

You are translating the website's interface and page copy. Each input string is one piece of text as it appears on a page: a heading, a button, a menu label, a sentence, a FAQ answer… "where" says which file it comes from, for context.
- Keep {placeholders} exactly as they are (you may move them).
- Keep <tag>…</tag> markup exactly (same tag names, same count); translate the text inside.
- Headlines short and punchy; button and menu labels short imperatives or nouns, about as long as the English.
- A string that is only a name, acronym or code stays as it is.
- Sample dialogue on the page (what a caller or agent says) should sound like natural spoken Finnish. If a sample is deliberately in another language (Swedish, for example), leave it.

Glossary:
${glossary()}

Return JSON {"<id>": "<Finnish>", …} with exactly the ids you were given.`;

// Batches of about 6,000 characters of English.
const batches = [];
for (const s of todo) {
  const last = batches.at(-1);
  if (!last || last.size + s.length > 6000) batches.push({ size: 0, items: [] });
  batches.at(-1).items.push(s);
  batches.at(-1).size += s.length;
}

const tags = (s) => [...s.matchAll(/<\/?(\w+)>|\{(\w+)\}/g)].map((m) => m[0]).sort().join(" ");
const problems = [];

await pool(batches, 4, async ({ items }, b) => {
  const input = Object.fromEntries(items.map((s, i) => [i + 1, { en: s, where: (sources[s] ?? []).join(", ") }]));
  const out = await complete(system, JSON.stringify(input));
  items.forEach((s, i) => {
    const t = out[i + 1];
    if (typeof t !== "string" || !t.trim()) problems.push(`no translation: ${s}`);
    else if (tags(t) !== tags(s)) problems.push(`markup or placeholders changed: ${s}  →  ${t}`);
    else fi[s] = t.trim();
  });
  console.log(`batch ${b + 1}/${batches.length} done`);
});

// en.json's order, and nothing it no longer has.
writeJson("messages/fi.json", Object.fromEntries(Object.keys(en).filter((s) => s in fi).map((s) => [s, fi[s]])));
const missing = Object.keys(en).filter((s) => !(s in fi)).length;
console.log(`messages/fi.json: ${Object.keys(en).length - missing} translated, ${missing} missing`);
if (problems.length) {
  console.log(`Not saved, run again to retry:\n${problems.map((p) => `  ${p}`).join("\n")}`);
  process.exitCode = 1;
}
