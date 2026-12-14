import { Fragment, createElement, isValidElement, type ReactNode } from "react";

import { localizeHref, type Lang } from "./paths";

// Translations are keyed by the English text itself: t("Talk to sales") is
// "Talk to sales" on English pages and its entry in messages/fi.json on
// Finnish ones. The English stays readable in the code, and a string with no
// translation yet falls back to English instead of breaking the page.
//
// scripts/i18n/extract.mjs collects every string to translate:
//   - the first argument of t(), msg() and rich() calls, and
//   - prose fields (title, body, question, answer…) in data, which localize()
//     translates (see PROSE_KEYS there).
// scripts/i18n/translate.mjs then fills in messages/fi.json.

export type Messages = Record<string, string>;
export type Vars = Record<string, string | number>;
export type Translate = (source: string, vars?: Vars) => string;

// "{name}" placeholders are filled after translating, so the translation can
// move them: t("{name} logo", { name }) → "{name}-logo" → "Nitor-logo".
export function makeT(messages: Messages): Translate {
  return (source, vars) => {
    const text = messages[source] ?? source;
    return vars ? text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : text;
  };
}

// Marks a string for translation where it is defined, for data that t() reads
// later: const topics = [msg("Volume pricing"), …] … t(topic).
export const msg = (source: string) => source;

// Translates the text in a piece of data and returns a copy: every string goes
// through t() (strings with no entry, such as slugs and icon names, come back
// unchanged) and every `href` is pointed at the same page in this language.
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
  return lang === "en" ? value : (walk(value) as T);
}

// Text with markup in it, such as a link inside a sentence, translated whole so
// the translation can move the link: rich(t("Or <link>start free</link>"),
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
