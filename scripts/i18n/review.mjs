// Has the model (openai.mjs), as a Finnish editor, read the Finnish against the English and
// the glossary (messages/fi.json, and the long pages' pairs in messages/content/), and propose fixes. Nothing changes until you apply them:
//
//   OPENAI_API_KEY=… node scripts/i18n/review.mjs           writes messages/review.json
//   (read it; delete any fix you don't want, or edit its Finnish)
//   node scripts/i18n/review.mjs --apply                    applies what is left
//
// --verify, between the two, has a second call check every proposed fix
// against the English alone (meaning and claims, not style) and marks each
// with "check": "ok" or the problem, so you can read the flagged ones first.
//
// --strings or --content limits the review to one of the two.

import fs from "node:fs";
import path from "node:path";

import { englishPages, loadCatalog, loadPairs, readEnglishPage, saveCatalog, savePairs, tags, writeFinnishPage } from "./catalog.mjs";
import { VOICE, complete, glossary, pool, readJson, root, writeJson } from "./openai.mjs";

const args = process.argv.slice(2);
const OUT = "messages/review.json";

const EDITOR = `${VOICE}

Now you are the editor, not the translator. You get English source text and its Finnish translation. Find what a native Finnish copywriter would change before publishing:
1. the Finnish says something different from the English, or leaves something out;
2. word-for-word calques and anglicisms a Finn would not write;
3. a term that breaks the glossary, including every wording it says to avoid;
4. register: slang on legal or product pages, or stiff officialese in marketing copy;
5. grammar, inflection, compounding, hyphenation and punctuation errors;
6. the same thing named differently in different places;
7. Finnish that is correct but reads as translated: rewrite it the way a Finnish copywriter would have written it in the first place.
Keep the meaning and every claim exactly as strong as the English: never promise more (for example, "EU-hosted" does not mean "data never leaves the EU") or less.
Leave out text that already reads as if it were written in Finnish: no synonyms for their own sake.

Glossary:
${glossary()}`;

async function reviewStrings() {
  const en = loadCatalog("en");
  const fi = loadCatalog("fi");
  const pairs = Object.keys(en).filter((id) => fi[id] && fi[id] !== en[id]).map((id) => ({ id, en: en[id], fi: fi[id] }));
  const batches = [];
  for (let size = 0, batch = []; pairs.length; ) {
    const p = pairs.shift();
    batch.push(p);
    size += p.en.length + p.fi.length;
    if (size > 6000 || !pairs.length) batches.push(batch), (batch = []), (size = 0);
  }
  const found = await pool(batches, 4, async (batch, i) => {
    const res = await complete(
      EDITOR,
      `These are short texts from the site's interface and pages, as JSON; each id says where on the site it is. Return JSON: {"fixes": [{"id": the id, "fi": the whole corrected Finnish, "why": the problem in a few English words}]}. Keep every <tag>, </tag> and {placeholder} exactly.\n\n${JSON.stringify(batch, null, 1)}`,
    );
    process.stdout.write(`strings ${i + 1}/${batches.length}\n`);
    return (res.fixes || []).filter((f) => fi[f.id] && f.fi && f.fi !== fi[f.id]);
  });
  return found.flat().map((f) => ({ kind: "string", id: f.id, en: en[f.id], was: fi[f.id], fi: f.fi, why: f.why }));
}

async function reviewContent() {
  const found = await pool(englishPages(), 4, async (page) => {
    const { frontmatter, blocks } = loadPairs(page);
    const list = [...Object.entries(frontmatter).map(([k, p]) => ({ id: k, ...p })), ...blocks.map((p, i) => ({ id: `b${i}`, ...p }))];
    const res = await complete(
      EDITOR,
      `One page of the site, as English/Finnish pairs in page order (front matter fields first, then Markdown blocks). Return JSON: {"fixes": [{"id": the pair's id, "fi": the whole corrected Finnish of that pair, "why": the problem in a few English words}]}. Keep Markdown, links and components exactly; translate prose only.\n\n${JSON.stringify(list, null, 1)}`,
    );
    process.stdout.write(`content ${page}\n`);
    const byId = Object.fromEntries(list.map((p) => [p.id, p]));
    return (res.fixes || [])
      .filter((f) => byId[f.id] && f.fi && f.fi !== byId[f.id].fi)
      .map((f) => ({ kind: "content", page, id: f.id, en: byId[f.id].en, was: byId[f.id].fi, fi: f.fi, why: f.why }));
  });
  return found.flat();
}

const CHECKER = `You check translations for a Finnish website. For each proposed change you get the English source and the new Finnish (and the previous Finnish). Ignore style. Report only if the new Finnish: changes the meaning; adds, drops, strengthens or weakens a claim, number, condition or limit; names the wrong thing; or is wrong Finnish. Legal pages must stay legally equivalent.`;

async function verify() {
  const fixes = readJson(OUT, null);
  if (!fixes) throw new Error(`Nothing to verify: run the review first, which writes ${OUT}.`);
  const groups = [];
  const strings = fixes.map((f, i) => [f, i]).filter(([f]) => f.kind === "string");
  for (let i = 0; i < strings.length; i += 40) groups.push({ items: strings.slice(i, i + 40) });
  const byPage = {};
  for (const [f, i] of fixes.map((f, i) => [f, i])) if (f.kind === "content") (byPage[f.page] ??= []).push([f, i]);
  for (const [page, items] of Object.entries(byPage)) groups.push({ page, items });
  await pool(groups, 4, async (g, n) => {
    const list = g.items.map(([f, i]) => ({ id: i, english: f.en, previous: f.was, proposed: f.fi }));
    const context = g.page ? `The changes are parts of one page. Its English source:\n\n${readEnglishPage(g.page)}\n\n` : "";
    const res = await complete(
      CHECKER,
      `${context}Return JSON: {"problems": [{"id": the change's id, "problem": one sentence in English}]}, listing only changes with a problem.\n\n${JSON.stringify(list, null, 1)}`,
    );
    for (const { id } of list) fixes[id].check = "ok";
    for (const p of res.problems || []) if (fixes[p.id]) fixes[p.id].check = p.problem;
    process.stdout.write(`verified ${n + 1}/${groups.length}\n`);
  });
  writeJson(OUT, fixes);
  const flagged = fixes.filter((f) => f.check && f.check !== "ok").length;
  console.log(`${flagged} of ${fixes.length} fixes flagged; each has "check" in ${OUT}.`);
}

function apply() {
  const fixes = readJson(OUT, null);
  if (!fixes) throw new Error(`Nothing to apply: run the review first, which writes ${OUT}.`);
  const fi = loadCatalog("fi");
  const pages = {};
  const problems = [];
  for (const f of fixes) {
    if (tags(f.en) !== tags(f.fi)) problems.push(`tags or placeholders differ: ${f.page ?? ""} ${f.id}`);
    else if (f.kind === "string") {
      if (fi[f.id] !== f.was) problems.push(`changed since the review: ${f.id}`);
      else fi[f.id] = f.fi;
    } else {
      const pairs = (pages[f.page] ??= loadPairs(f.page));
      const pair = f.id.startsWith("b") ? pairs.blocks[Number(f.id.slice(1))] : pairs.frontmatter[f.id];
      if (!pair || pair.fi !== f.was) problems.push(`changed since the review: ${f.page} ${f.id}`);
      else pair.fi = f.fi;
    }
  }
  if (problems.length) {
    console.error(`Nothing applied:\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  saveCatalog("fi", fi);
  for (const [page, pairs] of Object.entries(pages)) savePairs(page, pairs), writeFinnishPage(page);
  fs.rmSync(path.join(root, OUT));
  console.log(`Applied ${fixes.length} fixes.`);
}

if (args.includes("--apply")) {
  apply();
} else if (args.includes("--verify")) {
  await verify();
} else {
  // Saved after each half, so a failure in the second keeps the first.
  const fixes = [];
  if (!args.includes("--content")) fixes.push(...(await reviewStrings())), writeJson(OUT, fixes);
  if (!args.includes("--strings")) fixes.push(...(await reviewContent())), writeJson(OUT, fixes);
  console.log(`${fixes.length} proposed fixes → ${OUT}. Read them, delete any you don't want, then run with --apply.`);
}
