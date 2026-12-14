"use client";

import { createContext, useContext, useMemo } from "react";
import { usePathname } from "next/navigation";

import { localize, makeT, type Messages } from "./core";
import { localizeHref, splitLang, type Lang } from "./paths";

const I18nContext = createContext<{ lang: Lang; messages: Messages }>({ lang: "en", messages: {} });

// Set once in the root layout, with the strings client components use.
export function I18nProvider({
  lang,
  messages,
  children,
}: {
  lang: Lang;
  messages: Messages;
  children: React.ReactNode;
}) {
  const value = useMemo(() => ({ lang, messages }), [lang, messages]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const { lang, messages } = useContext(I18nContext);
  return useMemo(() => {
    const t = makeT(messages);
    return {
      lang,
      t,
      href: (href: string) => localizeHref(lang, href),
      localize: <T,>(value: T) => localize(value, t, lang),
    };
  }, [lang, messages]);
}

// The page's path without its language: "/pricing" on /pricing and on
// /fi/pricing. Use this instead of usePathname(): English pages are rendered
// at /en/… (proxy.ts rewrites to it) but shown at /…, and reading the raw
// pathname would differ between the server and the browser.
export function useSitePath(): string {
  return splitLang(usePathname() ?? "/").path;
}
