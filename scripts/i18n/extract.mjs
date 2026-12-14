// Collects every English string the site translates and writes
//   messages/en.json      { "<English>": "<English>" }, the source catalogue
//   messages/client.json  the ones client components need (sent to the browser)
//
//   node scripts/i18n/extract.mjs           write both files
//   node scripts/i18n/extract.mjs --check   also list visible text that is
//                                           not marked for translation yet
//
// A string is collected when it is
//   - the first argument of t(), msg() or rich() (lib/i18n/core.ts), or
//   - a prose field in data: a property named in PROSE_KEYS whose value is a
//     string, or an array of strings. localize() translates these at render.
// Then run scripts/i18n/translate.mjs to fill in messages/fi.json.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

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

// Text that reads the same in every language, so --check does not list it.
const SAME_IN_EVERY_LANGUAGE = /^(Omnia( Voice( Oy)?)?|Luna|MCP|API|SIP|PBX|CRM|STT|LLM|TTS|EU|AI|Omnia Meet|[\W\d_]+)$/;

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

const strings = new Map(); // English → Set of files
const unmarked = [];

function add(s, file) {
  const text = clean(s);
  if (!/\p{L}/u.test(text)) return;
  if (!strings.has(text)) strings.set(text, new Set());
  strings.get(text).add(file);
}

for (const [file, { sf }] of parsed) {
  const visit = (n) => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && CALLS.has(n.expression.text)) {
      const s = literal(n.arguments[0]);
      if (s !== null) add(s, file);
    }
    if (ts.isPropertyAssignment(n) && PROSE_KEYS.has(propName(n))) {
      const v = n.initializer;
      const s = literal(v);
      if (s !== null) add(s, file);
      else if (ts.isArrayLiteralExpression(v)) v.elements.forEach((e) => literal(e) !== null && add(literal(e), file));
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

const sorted = [...strings.keys()].sort((a, b) => a.localeCompare(b, "en"));
const en = Object.fromEntries(sorted.map((s) => [s, s]));
const client = sorted.filter((s) => [...strings.get(s)].some((f) => clientFiles.has(f)));

fs.mkdirSync(path.join(root, "messages"), { recursive: true });
fs.writeFileSync(path.join(root, "messages/en.json"), JSON.stringify(en, null, 2) + "\n");
fs.writeFileSync(path.join(root, "messages/client.json"), JSON.stringify(client, null, 2) + "\n");
// Which files each string comes from, for the translator's context. Not
// committed (see .gitignore).
fs.writeFileSync(
  path.join(root, "messages/.sources.json"),
  JSON.stringify(Object.fromEntries(sorted.map((s) => [s, [...strings.get(s)]])), null, 2),
);
console.log(`${sorted.length} strings (${client.length} used in client components) → messages/en.json`);

if (process.argv.includes("--check")) {
  const byFile = new Map();
  for (const [file, n, s] of unmarked) {
    const { line } = parsed.get(file).sf.getLineAndCharacterOfPosition(n.getStart());
    if (!byFile.has(file)) byFile.set(file, []);
    byFile.get(file).push(`  ${line + 1}: ${s.slice(0, 90)}`);
  }
  for (const [file, lines] of byFile) console.log(`${file} (${lines.length})\n${lines.join("\n")}`);
  console.log(unmarked.length ? `${unmarked.length} visible strings not marked for translation` : "Every visible string is marked.");
  process.exitCode = unmarked.length ? 1 : 0;
}
