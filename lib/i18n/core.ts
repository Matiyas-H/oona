import { Fragment, createElement, isValidElement, type ReactNode } from "react";

import { localizeHref, type Lang } from "./paths";

// Every piece of copy has an ID: t("hero.voiceAiForCustomerExperience").
// messages/en.json and messages/fi.json hold the text for each ID, in the same
// order, so the two files line up for comparing. A string that is not an ID
// (a slug, an icon name) comes back as it is.
//
// scripts/i18n/check.mjs checks that every ID the code uses exists, and lists
// visible text that is still written into the code instead of en.json.
// scripts/i18n/translate.mjs fills in fi.json from en.json.

export type Messages = Record<string, string>;
export type Vars = Record<string, string | number>;
export type Translate = (source: string, vars?: Vars) => string;

// The catalogues are nested ({ "hero": { "title": … } }); lookups use the
// dotted ID ("hero.title").
type Nested = { [key: string]: string | Nested };
export function flatten(tree: Nested, prefix = ""): Messages {
  const out: Messages = {};
  for (const [key, value] of Object.entries(tree)) {
    const id = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out[id] = value;
    else Object.assign(out, flatten(value, id));
  }
  return out;
}

// "{name}" placeholders are filled after the lookup, so each language can put
// them where it needs: t("common.logo", { name }) → "Logo: Nitor".
export function makeT(messages: Messages): Translate {
  return (source, vars) => {
    const text = messages[source] ?? source;
    return vars ? text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : text;
  };
}

// Marks an ID where it is defined, for data that t() reads later:
// const topics = [msg("pages.contact.volumePricing"), …] … t(topic).
export const msg = (source: string) => source;

// Puts the text into a piece of data and returns a copy: every string goes
// through t() (strings that are not IDs, such as slugs and icon names, come
// back unchanged) and every `href` is pointed at the same page in this language.
// React elements, functions and class instances are left as they are.
export function localize<T>(value: T, t: Translate, lang: Lang): T {
  const walk = (v: unknown, key?: string): unknown => {
    if (typeof v === "string") return key === "href" ? localizeHref(lang, v) : t(v);
    if (Array.isArray(v)) return v.map((item) => walk(item));
    if (v && typeof v === "object" && !isValidElement(v) && Object.getPrototypeOf(v) === Object.prototype) {
      return Object.fromEntries(Object.entries(v).map(([k, item]) => [k, walk(item, k)]));
    }
    return v;
  };
  return walk(value) as T;
}

// Text with markup in it, such as a link inside a sentence, kept whole so each
// language can move the link: rich(t("pages.contact.ratherBuildItYourselfStart"),
// { link: (text) => <Link href="/">{text}</Link> }).
export function rich(text: string, tags: Record<string, (chunk: ReactNode) => ReactNode>): ReactNode {
  const parts: ReactNode[] = [];
  const re = /<(\w+)>(.*?)<\/\1>/gs;
  let last = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const render = tags[m[1]];
    parts.push(createElement(Fragment, { key: parts.length }, render ? render(m[2]) : m[2]));
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

// "14 December 2026" / "14. joulukuuta 2026". In UTC, as the dates in content/
// are written: a server in another timezone would otherwise move them a day.
export function formatDate(date: string | Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "fi" ? "fi-FI" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
