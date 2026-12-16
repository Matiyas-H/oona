// Fills in messages/fi.json from messages/en.json:
//   - an ID with no Finnish yet is translated;
//   - an ID whose English changed since its Finnish was written (fi.lock.json
//     says what it was written from) gets the smallest edit that makes the
//     Finnish say what the new English says, keeping the rest of its wording;
//   - an ID that is gone from en.json is dropped.
//
//   node scripts/i18n/check.mjs                  first: lists what is to do
//   OPENAI_API_KEY=… node scripts/i18n/translate.mjs
//   … translate.mjs --redo hero.title           translate one ID again from scratch
//
// To change a translation by hand, edit messages/fi.json: this script leaves
// every ID alone until its English changes. Terms the whole site must use are
// in messages/glossary.md.

import { loadCatalog, loadLock, saveCatalog, saveLock, tags } from "./catalog.mjs";
import { VOICE, complete, glossary, pool, readJson } from "./openai.mjs";

const en = loadCatalog("en");
const fi = loadCatalog("fi");
const lock = loadLock();
const sources = readJson("messages/.sources.json", {});

const args = process.argv.slice(2);
const redo = new Set(args.flatMap((a, i) => (args[i - 1] === "--redo" ? [a] : [])));

const fresh = Object.keys(en).filter((id) => redo.has(id) || !(id in fi));
const changed = Object.keys(en).filter((id) => !fresh.includes(id) && lock[id] !== en[id]);
console.log(`${Object.keys(en).length} IDs: ${fresh.length} to translate, ${changed.length} whose English changed`);

const RULES = `- Keep {placeholders} exactly as they are (you may move them).
- Keep <tag>…</tag> markup exactly (same tag names, same count); translate the text inside.
- Headlines short and punchy; button and menu labels short imperatives or nouns, about as long as the English.
- A string that is only a name, acronym or code stays as it is.
- Sample dialogue on the page (what a caller or agent says) should sound like natural spoken Finnish. If a sample is deliberately in another language (Swedish, for example), leave it.
- Keep every claim exactly as strong as the English.

Glossary:
${glossary()}`;

const TRANSLATE = `${VOICE}

You are translating the website's interface and page copy. Each input is one piece of text as it appears on a page: a heading, a button, a menu label, a sentence, a FAQ answer… Its id says where it is on the site (for example product.callTransfer… is on the call transfer page), and "where" the file it comes from.
${RULES}

Return JSON {"<id>": "<Finnish>", …} with exactly the ids you were given.`;

const UPDATE = `${VOICE}

The English of some texts on the website has been edited. For each you get the previous English, the Finnish that was written for it (reviewed by people, keep its wording), and the new English. Change the Finnish as little as needed so it says what the new English says: keep every word that still fits, and don't restyle the rest.
${RULES}

Return JSON {"<id>": "<updated Finnish>", …} with exactly the ids you were given.`;

// Batches of about 6,000 characters of English.
function batch(ids) {
  const out = [];
  for (const id of ids) {
    if (!out.length || out.at(-1).size + en[id].length > 6000) out.push({ size: 0, ids: [] });
    out.at(-1).ids.push(id);
    out.at(-1).size += en[id].length;
  }
  return out;
}
const jobs = [
  ...batch(fresh).map((b) => ({ ...b, system: TRANSLATE, input: (id) => ({ en: en[id], where: (sources[id] ?? []).join(", ") }) })),
  ...batch(changed).map((b) => ({ ...b, system: UPDATE, input: (id) => ({ previousEnglish: lock[id], previousFinnish: fi[id], newEnglish: en[id] }) })),
];

const problems = [];
await pool(jobs, 4, async (job, n) => {
  const out = await complete(job.system, JSON.stringify(Object.fromEntries(job.ids.map((id) => [id, job.input(id)]))));
  for (const id of job.ids) {
    const t = out[id];
    if (typeof t !== "string" || !t.trim()) problems.push(`no translation: ${id}`);
    else if (tags(t) !== tags(en[id])) problems.push(`markup or placeholders changed: ${id}  →  ${t}`);
    else (fi[id] = t.trim()), (lock[id] = en[id]);
  }
  console.log(`batch ${n + 1}/${jobs.length} done`);
});

// Nothing en.json no longer has.
const keep = (o) => Object.fromEntries(Object.keys(en).filter((id) => id in o).map((id) => [id, o[id]]));
saveCatalog("fi", keep(fi));
saveLock(keep(lock));
const missing = Object.keys(en).filter((id) => !(id in fi)).length;
console.log(`messages/fi.json: ${Object.keys(en).length - missing} translated, ${missing} missing`);
if (problems.length) {
  console.log(`Not saved, run again to retry:\n${problems.map((p) => `  ${p}`).join("\n")}`);
  process.exitCode = 1;
}
