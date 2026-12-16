// Checks the copy and writes the list of IDs client components need.
//
//   node scripts/i18n/check.mjs
//
// It fails (exit 1) when
//   - the code uses an ID that is not in messages/en.json,
//   - en.json has an ID the code never uses,
//   - fi.json has an ID that en.json does not,
//   - visible text is written into the code instead of en.json (JSX text,
//     aria-label/alt/title/placeholder, or a prose field in data such as
//     title or body), or
//   - a long page's Finnish (content/fi/…) is not up to date with its pairs.
// It lists, without failing, what still needs translating: IDs with no Finnish,
// IDs whose English changed since their Finnish was written (fi.lock.json), and
// paragraphs of the long pages with no Finnish. translate.mjs and
// translate-content.mjs do those.
//
// An ID is used when it is the first argument of t() or msg(), or the value of
// a prose field in data (PROSE_KEYS), which localize() looks up at render.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

import { englishPages, loadCatalog, loadLock, loadPairs, writeFinnishPage } from "./catalog.mjs";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");

// Where translatable text lives.
const SOURCES = [
  "app/[lang]",
  "components/redesign",
  "components/cookie-banner.tsx",
  "components/cookie-settings.tsx",
  "components/pricing-faq.ts",
  "components/pricing-faq.tsx",
  "components/voice/landing-voice-control.tsx",
  "config",
  "lib/structured-data.ts",
];
// Files to leave out. (The blog, comparison and legal pages' own text is
// in content/, translated by scripts/i18n/translate-content.mjs.)
const SKIP = [];

// Data fields that hold text for people to read. Anything else (slug, href,
// icon, id, code samples…) is left alone.
const PROSE_KEYS = new Set([
  "title", "body", "label", "question", "answer", "description", "tagline",
  "metaTitle", "intro", "group", "cta", "chips", "how", "rollover", "content",
  "footer", "size", "caseStudyText", "overview", "mode", "name", "ogHeading",
  "absolute", "eyebrow", "heading", "summary", "note", "detail", "caption",
  "monthly", "yearly", "credits", "voiceMinutes", "sttMinutes", "agents",
  "bullets", "points", "items", "features", "steps", "subtitle", "status",
  "outcome", "result", "meta", "sub", "hint", "placeholder", "action",
  "featureList",
]);
const CALLS = new Set(["t", "msg"]);

// Names that read the same in every language stay in the code instead of
// en.json: brands, plans, models, partners, tools. Add one here when the code
// shows a new name. (The language switch's labels are in this list on purpose:
// each one is in its own language.)
const NAMES = new Set([
  "25+ STT", "50+ LLM", "Business", "Business Plus", "CLI", "ChatGPT", "Claude", "Claude Code", "Creator",
  "Cursor", "Enterprise", "Free", "GPT Realtime", "GPT-Live", "Gemini Live", "Houston Inc.", "In English",
  "Nitor", "Pro", "REST API", "Scale", "Setera Communications", "Starter", "Suomeksi", "TypeScript",
  "VS Code", "Web SDK",
]);
// Values in data that the code checks for, not copy: plans.ts says
// agents: "unlimited", and the pricing table shows sections.unlimited for it.
const VALUES = new Set(["unlimited"]);
const SAME_IN_EVERY_LANGUAGE = {
  test: (s) => NAMES.has(s) || VALUES.has(s) || /^(Omnia( Voice( Oy)?)?|Luna|MCP|API|SIP|PBX|CRM|STT|LLM|TTS|EU|AI|Omnia Meet|[\W\d_]+)$/.test(s),
};

function walkFiles(rel) {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) return [];
  if (fs.statSync(abs).isFile()) return [rel];
  return fs.readdirSync(abs).flatMap((f) => walkFiles(path.join(rel, f)));
}

const files = SOURCES.flatMap(walkFiles)
  .filter((f) => /\.(ts|tsx)$/.test(f) && !SKIP.some((s) => f === s || f.startsWith(s + "/")));

const parsed = new Map(
  files.map((f) => {
    const text = fs.readFileSync(path.join(root, f), "utf8");
    const sf = ts.createSourceFile(f, text, ts.ScriptTarget.Latest, true, f.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    return [f, { sf, client: /^\s*["']use client["']/.test(text) }];
  }),
);

const literal = (n) => (n && (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) ? n.text : null);
const clean = (s) => s.replace(/\s+/g, " ").trim();
const propName = (n) => (n.name && (ts.isIdentifier(n.name) || ts.isStringLiteral(n.name)) ? n.name.text : null);

const en = loadCatalog("en");
const fi = loadCatalog("fi");
const ID = /^[a-z][A-Za-z0-9]*(\.[A-Za-z0-9]+)+$/;
const used = new Map(); // ID → Set of files
const unknown = []; // IDs used in code but missing from en.json
const unmarked = [];

function add(s, file, node, { call }) {
  const text = clean(s);
  if (!/\p{L}/u.test(text)) return;
  if (ID.test(text) && (call || text in en)) {
    if (!used.has(text)) used.set(text, new Set());
    used.get(text).add(file);
    if (!(text in en)) unknown.push([file, node, text]);
  } else if (!SAME_IN_EVERY_LANGUAGE.test(text)) unmarked.push([file, node, text]);
}

for (const [file, { sf }] of parsed) {
  const visit = (n) => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && CALLS.has(n.expression.text)) {
      const s = literal(n.arguments[0]);
      if (s !== null) add(s, file, n, { call: true });
    }
    if (ts.isPropertyAssignment(n) && PROSE_KEYS.has(propName(n))) {
      const v = n.initializer;
      const s = literal(v);
      if (s !== null) add(s, file, v, { call: false });
      else if (ts.isArrayLiteralExpression(v)) v.elements.forEach((e) => literal(e) !== null && add(literal(e), file, e, { call: false }));
    }
    if (ts.isJsxText(n)) {
      const s = clean(n.text);
      if (/\p{L}/u.test(s) && !SAME_IN_EVERY_LANGUAGE.test(s)) unmarked.push([file, n, s]);
    }
    if (ts.isJsxAttribute(n) && ["aria-label", "alt", "title", "placeholder", "label"].includes(n.name.getText(sf))) {
      const s = n.initializer && literal(n.initializer);
      if (s && /\p{L}/u.test(s) && !SAME_IN_EVERY_LANGUAGE.test(s)) unmarked.push([file, n, s]);
    }
    if (ts.isJsxExpression(n) && n.expression && literal(n.expression) && /\p{L}/u.test(literal(n.expression))) {
      const s = clean(literal(n.expression));
      if (s && !SAME_IN_EVERY_LANGUAGE.test(s)) unmarked.push([file, n, s]);
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
}

// Client components need their own strings, and those of the data modules they
// import (followed through imports of other non-client modules).
function resolveImport(from, spec) {
  let base;
  if (spec.startsWith("@/")) base = spec.slice(2);
  else if (spec.startsWith(".")) base = path.join(path.dirname(from), spec);
  else return null;
  return [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`].find((c) => parsed.has(c)) ?? null;
}
const clientFiles = new Set([...parsed].filter(([, v]) => v.client).map(([f]) => f));
const queue = [...clientFiles];
while (queue.length) {
  const f = queue.pop();
  for (const st of parsed.get(f).sf.statements) {
    if (!ts.isImportDeclaration(st)) continue;
    const dep = resolveImport(f, st.moduleSpecifier.text);
    if (dep && !clientFiles.has(dep)) {
      clientFiles.add(dep);
      queue.push(dep);
    }
  }
}

const ids = [...used.keys()].sort();
const client = ids.filter((id) => [...used.get(id)].some((f) => clientFiles.has(f)));
fs.writeFileSync(path.join(root, "messages/client.json"), JSON.stringify(client, null, 2) + "\n");
// Which files each ID is used in, for the translator's context. Not committed
// (see .gitignore).
fs.writeFileSync(
  path.join(root, "messages/.sources.json"),
  JSON.stringify(Object.fromEntries(ids.map((id) => [id, [...used.get(id)]])), null, 2),
);

const errors = [];
const where = ([file, n, s]) => `${file}:${parsed.get(file).sf.getLineAndCharacterOfPosition(n.getStart()).line + 1}  ${s.slice(0, 90)}`;
for (const u of unknown) errors.push(`not in en.json: ${where(u)}`);
for (const id of Object.keys(en)) if (!used.has(id)) errors.push(`in en.json but never used: ${id}`);
for (const id of Object.keys(fi)) if (!(id in en)) errors.push(`in fi.json but not in en.json: ${id}`);
for (const u of unmarked) errors.push(`text written into the code, not in en.json: ${where(u)}`);

const lock = loadLock();
const untranslated = Object.keys(en).filter((id) => !(id in fi));
const changed = Object.keys(en).filter((id) => id in fi && lock[id] !== en[id]);
const pages = englishPages().map((page) => {
  const before = fs.existsSync(path.join(root, "content/fi", `${page}.mdx`)) ? fs.readFileSync(path.join(root, "content/fi", `${page}.mdx`), "utf8") : null;
  const missing = writeFinnishPage(page);
  const after = fs.existsSync(path.join(root, "content/fi", `${page}.mdx`)) ? fs.readFileSync(path.join(root, "content/fi", `${page}.mdx`), "utf8") : null;
  if (!missing.length && before !== after) errors.push(`content/fi/${page}.mdx was not up to date with messages/content/${page}.json (now rewritten)`);
  return [page, missing.length];
}).filter(([, n]) => n);

console.log(`${Object.keys(en).length} IDs (${client.length} used in client components), ${englishPages().length} long pages`);
if (untranslated.length) console.log(`No Finnish yet: ${untranslated.join(", ")}`);
if (changed.length) console.log(`English changed since the Finnish was written: ${changed.join(", ")}`);
for (const [page, n] of pages) console.log(`${page}: ${n} paragraphs with no Finnish yet`);
if (untranslated.length || changed.length || pages.length) console.log("Run translate.mjs / translate-content.mjs to translate them.");
console.log(errors.length ? `\n${errors.join("\n")}\n${errors.length} problems` : "No problems.");
process.exitCode = errors.length ? 1 : 0;
