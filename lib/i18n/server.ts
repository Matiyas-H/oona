import { lang as langParam } from "next/root-params";

import clientKeys from "@/messages/client.json";
import en from "@/messages/en.json";
import fi from "@/messages/fi.json";

import { flatten, localize, makeT, type Messages } from "./core";
import { isLang, localizeHref, type Lang } from "./paths";

const catalogs: Record<Lang, Messages> = { en: flatten(en), fi: flatten(fi) };

// The page's language, from the [lang] segment the root layout sits in. Any
// server component or generateMetadata can call this; no props needed.
export async function getLang(): Promise<Lang> {
  const value = await langParam();
  return isLang(value) ? value : "en";
}

export async function getI18n() {
  const lang = await getLang();
  const t = makeT(catalogs[lang]);
  return {
    lang,
    t,
    href: (href: string) => localizeHref(lang, href),
    localize: <T,>(value: T) => localize(value, t, lang),
  };
}

// The translations client components need, and only those: the browser gets
// the strings used in "use client" files and the data they import, not the
// whole catalogue. scripts/i18n/check.mjs writes the list.
export function clientMessages(lang: Lang): Messages {
  const all = catalogs[lang];
  return Object.fromEntries((clientKeys as string[]).filter((k) => k in all).map((k) => [k, all[k]]));
}
