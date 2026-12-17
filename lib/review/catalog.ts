import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import en from "@/messages/en.json";
import fi from "@/messages/fi.json";
import { flatten } from "@/lib/i18n/core";

// Every piece of Finnish on the site next to the English it was translated
// from, for the review tool to find what a reviewer clicked on. Read at build
// time (app/api/review/catalog is static).

export type CatalogEntry = {
  // Where the text lives: an ID in messages/en.json and fi.json, or a block of
  // a long page ("content/pages/vapi-alternative.json#3", "…#title").
  ref: string;
  en: string;
  fi: string;
};

export function buildCatalog(): CatalogEntry[] {
  const enFlat = flatten(en);
  const fiFlat = flatten(fi);
  const entries: CatalogEntry[] = Object.keys(fiFlat)
    .filter((id) => enFlat[id] !== undefined)
    .map((id) => ({ ref: id, en: enFlat[id], fi: fiFlat[id] }));

  const root = path.join(process.cwd(), "messages", "content");
  for (const kind of readdirSync(root)) {
    for (const file of readdirSync(path.join(root, kind)).filter((f) => f.endsWith(".json"))) {
      const ref = `content/${kind}/${file}`;
      const doc = JSON.parse(readFileSync(path.join(root, kind, file), "utf8")) as {
        frontmatter?: Record<string, { en?: unknown; fi?: unknown }>;
        blocks?: { en: string; fi: string }[];
      };
      for (const [field, pair] of Object.entries(doc.frontmatter ?? {})) {
        if (typeof pair?.en === "string" && typeof pair?.fi === "string") {
          entries.push({ ref: `${ref}#${field}`, en: pair.en, fi: pair.fi });
        }
      }
      (doc.blocks ?? []).forEach((block, i) => {
        if (block.fi && block.fi !== block.en) entries.push({ ref: `${ref}#${i}`, en: block.en, fi: block.fi });
      });
    }
  }
  return entries;
}
