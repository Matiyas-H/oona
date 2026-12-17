#!/usr/bin/env node
// The suggestions Finnish reviewers sent from staging's review tool
// (components/review), newest first, written to messages/suggestions.json
// (ignored by git) and summarised here. Apply the ones you accept by editing
// messages/fi.json, or the long page's file in messages/content/ (its "ref" says
// which: an ID, or "content/pages/<slug>.json#<block>").
//
//   node scripts/i18n/suggestions.mjs [https://staging.omnia-voice.com]

import { writeFileSync } from "node:fs";

const site = process.argv[2] ?? "https://staging.omnia-voice.com";
const res = await fetch(`${site}/api/review`);
if (!res.ok) {
  console.error(`${site}/api/review answered ${res.status}`);
  process.exit(1);
}
const { suggestions } = await res.json();
writeFileSync(new URL("../../messages/suggestions.json", import.meta.url), JSON.stringify(suggestions, null, 2) + "\n");

for (const s of suggestions) {
  console.log(`\n${s.at.slice(0, 16).replace("T", " ")}  ${s.name || "(no name)"}  ${s.page}`);
  console.log(`  where:     ${s.ref ?? "(not matched)"}${s.part ? " (a piece of it)" : ""}`);
  if (s.en) console.log(`  English:   ${s.en.replace(/\s+/g, " ").slice(0, 300)}`);
  console.log(`  Finnish:   ${s.fi.replace(/\s+/g, " ").slice(0, 300)}`);
  if (s.suggestion) console.log(`  suggested: ${s.suggestion.replace(/\s+/g, " ")}`);
  if (s.comment) console.log(`  comment:   ${s.comment.replace(/\s+/g, " ")}`);
}
console.log(`\n${suggestions.length} suggestions, saved to messages/suggestions.json`);
