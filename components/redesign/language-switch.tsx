"use client";

import Link from "next/link";

import { useI18n, useSitePath } from "@/lib/i18n/client";
import { localizeHref } from "@/lib/i18n/paths";

// The same page in the other language. Each link names its language in that
// language, so someone who cannot read the current page can still find theirs.
// `compact` shows just the language code (FI, EN), for the top bar.
const other = {
  en: { lang: "fi", label: "Suomeksi" },
  fi: { lang: "en", label: "In English" },
} as const;

export function LanguageSwitch({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const { lang } = useI18n();
  const path = useSitePath();
  const to = other[lang];
  return (
    <Link
      href={localizeHref(to.lang, path)}
      hrefLang={to.lang}
      lang={to.lang}
      aria-label={compact ? to.label : undefined}
      title={compact ? to.label : undefined}
      className={className}
    >
      {compact ? to.lang : to.label}
    </Link>
  );
}
