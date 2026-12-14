import Link from "next/link";

import { footerLinks } from "@/config/site";
import { getI18n } from "@/lib/i18n/server";

import { LanguageSwitch } from "./language-switch";
import { ThemeSwitcher } from "./theme-switcher";

// Omnia Meet, our meeting assistant, joins the company links. footerLinks
// carries the Compare column (config/comparisons.ts).
const meet = { title: "Omnia Meet", href: "https://meet.omnia-voice.com" };

const columns = [
  ...footerLinks.map((s) => ({
    title: s.title,
    items: s.title === "Company" ? [...(s.items ?? []), meet] : (s.items ?? []),
  })),
];

// Link columns, the company details and the closing line. No wordmark.
const linkClass =
  "text-[15px] text-[color:var(--ov-muted)] transition-colors hover:text-[color:var(--ov-text)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--ov-accent)]";

export async function WordmarkFooter() {
  const { t, href, localize } = await getI18n();
  return (
    <footer className="mx-auto max-w-screen-xl border-x border-[color:var(--ov-line)]">
      <div className="grid grid-cols-2 gap-px bg-[color:var(--ov-line)] md:grid-cols-4">
        {localize(columns).map((col) => (
          <div key={col.title} className="bg-[color:var(--ov-ground)] px-5 py-10 md:px-10">
            <h2 className="text-[15px] text-[color:var(--ov-text)]">{col.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {col.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-6 border-y border-[color:var(--ov-line)] px-5 py-10 md:flex-row md:items-end md:justify-between md:px-10">
        <p className="font-heading text-3xl md:text-4xl">
          {t("Where silence meets speech.")}
        </p>
        <div className="text-sm leading-relaxed text-[color:var(--ov-muted)] md:text-right">
          <p className="text-[color:var(--ov-text)]">Omnia Voice Oy</p>
          <p>{t("Business ID 3468022-7")}</p>
          <p>{t("Helsinki, Finland")}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 p-5 text-[13px] text-[color:var(--ov-muted)] md:px-10">
        <span>© {new Date().getFullYear()} Omnia Voice Oy</span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <ThemeSwitcher />
          <LanguageSwitch className={linkClass} />
          <Link href={href("/cookies")} className={linkClass}>
            {t("Cookie settings")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
