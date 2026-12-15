// Has gpt-5.5, as a Finnish editor, read the Finnish against the English and
// the glossary, and propose fixes. Nothing changes until you apply them:
//
//   OPENAI_API_KEY=… node scripts/i18n/review.mjs           writes messages/review.json
//   (read it; delete any fix you don't want, or edit its Finnish)
//   node scripts/i18n/review.mjs --apply                    applies what is left
//
// --strings or --content limits the review to one of the two.

import fs from "node:fs";
import path from "node:path";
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
6. the same thing named differently in different places.
Do not touch Finnish that is correct and natural: no changes of taste, no synonyms for their own sake. If a text is fine, leave it out.

Glossary:
${glossary()}`;

const tags = (s) => (s.match(/<\/?[a-z]+>|\{[a-zA-Z]+\}/g) || []).sort().join(" ");

async function reviewStrings() {
  const en = Object.keys(readJson("messages/en.json", {}));
  const fi = readJson("messages/fi.json", {});
  const pairs = en.filter((k) => fi[k] && fi[k] !== k).map((k) => ({ en: k, fi: fi[k] }));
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
      `These are short texts from the site's interface and pages, as JSON. Return JSON: {"fixes": [{"en": the English exactly as given, "fi": the whole corrected Finnish, "why": the problem in a few English words}]}. Keep every <tag>, </tag> and {placeholder} exactly.\n\n${JSON.stringify(batch, null, 1)}`,
    );
    process.stdout.write(`strings ${i + 1}/${batches.length}\n`);
    return (res.fixes || []).filter((f) => fi[f.en] && f.fi && f.fi !== fi[f.en]);
  });
  return found.flat().map((f) => ({ kind: "string", en: f.en, was: fi[f.en], fi: f.fi, why: f.why }));
}

async function reviewContent() {
  const files = ["blog", "pages"].flatMap((dir) =>
    fs
      .readdirSync(path.join(root, "content/fi", dir))
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => `${dir}/${f}`),
  );
  const found = await pool(files, 4, async (file) => {
    const en = fs.readFileSync(path.join(root, "content", file), "utf8");
    const fi = fs.readFileSync(path.join(root, "content/fi", file), "utf8");
    const res = await complete(
      EDITOR,
      `An MDX page and its Finnish translation. Return JSON: {"fixes": [{"find": a passage copied exactly from the Finnish, long enough to occur only once and no longer than one paragraph or table row, "replace": the corrected passage, "why": the problem in a few English words}]}. Keep Markdown, links, components and front matter keys exactly; translate prose only.\n\nENGLISH:\n${en}\n\nFINNISH:\n${fi}`,
    );
    process.stdout.write(`content ${file}\n`);
    return (res.fixes || [])
      .filter((f) => f.find && f.replace !== undefined && f.find !== f.replace)
      .map((f) => ({ kind: "content", file, find: f.find, replace: f.replace, why: f.why }));
  });
  return found.flat();
}

function apply() {
  const fixes = readJson(OUT, null);
  if (!fixes) throw new Error(`Nothing to apply: run the review first, which writes ${OUT}.`);
  const fi = readJson("messages/fi.json", {});
  const problems = [];
  const pages = {};
  for (const f of fixes) {
    if (f.kind === "string") {
      if (!(f.en in fi)) problems.push(`no longer translated: ${f.en}`);
      else if (tags(f.en) !== tags(f.fi)) problems.push(`tags or placeholders differ: ${f.en}`);
      else fi[f.en] = f.fi;
    } else {
      const rel = path.join("content/fi", f.file);
      pages[rel] ??= fs.readFileSync(path.join(root, rel), "utf8");
      const count = pages[rel].split(f.find).length - 1;
      if (count !== 1) problems.push(`${f.file}: passage found ${count} times: ${f.find.slice(0, 60)}`);
      else pages[rel] = pages[rel].replace(f.find, () => f.replace);
    }
  }
  if (problems.length) {
    console.error(`Nothing applied:\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  writeJson("messages/fi.json", fi);
  for (const [rel, text] of Object.entries(pages)) fs.writeFileSync(path.join(root, rel), text);
  fs.rmSync(path.join(root, OUT));
  console.log(`Applied ${fixes.length} fixes.`);
}

if (args.includes("--apply")) {
  apply();
} else {
  // Saved after each half, so a failure in the second keeps the first.
  const fixes = [];
  if (!args.includes("--content")) fixes.push(...(await reviewStrings())), writeJson(OUT, fixes);
  if (!args.includes("--strings")) fixes.push(...(await reviewContent())), writeJson(OUT, fixes);
  console.log(`${fixes.length} proposed fixes → ${OUT}. Read them, delete any you don't want, then run with --apply.`);
}
