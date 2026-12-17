// Which languages the site is in, and which of its pages exist in each.
//
// English is served without a prefix (/pricing), Finnish under /fi
// (/fi/pricing). Internally every page lives under app/[lang]/: proxy.ts
// rewrites /pricing to /en/pricing, so English URLs never change.
//
// No React here: proxy.ts imports this file.

export const locales = ["en", "fi"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

export function isLang(value: string): value is Lang {
  return (locales as readonly string[]).includes(value);
}

// Every page exists in every language. A link is a page link when it is a
// path on this site that is not an API route or a file (/llms.txt,
// /images/…): those are the same in every language.
export function isPageHref(path: string): boolean {
  return path.startsWith("/") && !path.startsWith("//") && !path.startsWith("/api/") && !/\.[a-z0-9]+$/i.test(path);
}

// "/fi/pricing" → { lang: "fi", path: "/pricing" }. "/en/pricing", the
// internal path proxy.ts rewrites English pages to, → { lang: "en", path:
// "/pricing" }. Anything else is English as it stands.
export function splitLang(pathname: string): { lang: Lang; path: string } {
  for (const lang of locales) {
    if (pathname === `/${lang}`) return { lang, path: "/" };
    if (pathname.startsWith(`/${lang}/`)) return { lang, path: pathname.slice(lang.length + 1) };
  }
  return { lang: defaultLang, path: pathname };
}

// The URL of `path` in `lang`: "/pricing" → "/fi/pricing" in Finnish.
// External URLs, mailto: links, API routes and files come back as they are.
// A #section or ?query is kept.
export function localizeHref(lang: Lang, href: string): string {
  if (lang === defaultLang) return href;
  const cut = href.search(/[?#]/);
  const path = cut === -1 ? href : href.slice(0, cut);
  const rest = cut === -1 ? "" : href.slice(cut);
  if (!isPageHref(path)) return href;
  return `/${lang}${path === "/" ? "" : path}${rest}`;
}
