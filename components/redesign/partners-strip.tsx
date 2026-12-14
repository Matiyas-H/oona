import Image from "next/image";
import Link from "next/link";

import { partners } from "@/config/partners";
import { msg } from "@/lib/i18n/core";
import { getI18n } from "@/lib/i18n/server";

import { btnPrimary, btnSecondary, Head, Section } from "./home";
import { SwipeRow } from "./swipe-row";

// What each partner is for, condensed from config/partners.ts.
const role: Record<string, string> = {
  Nitor: msg("Integration into your systems, and long-term technical care."),
  "Houston Inc.": msg("Customer service projects, end to end."),
  "Setera Communications": msg("Phone numbers, SIP trunks and enterprise telephony."),
};

export async function PartnersStrip() {
  const { t, href } = await getI18n();
  return (
    <Section id="partners-home">
      <Head
        eyebrow={t("Partners")}
        title={t("Need a hand? Our partners build it with you.")}
        intro={t("Implementation and telecom partners who build on Omnia Voice and run it for their clients.")}
      />
      <SwipeRow label={t("Partners")} className="flex snap-x snap-mandatory gap-px overflow-x-auto bg-[color:var(--ov-line)] [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible">
        {partners.map((p) => (
          <li key={p.name} className="flex w-[78%] min-w-0 shrink-0 snap-start flex-col bg-[color:var(--ov-ground)] px-5 py-8 md:w-auto md:p-10">
            <div
              className="flex h-16 w-32 items-center justify-center rounded-md px-4 py-3"
              style={{ backgroundColor: p.logoBg }}
            >
              <Image src={p.logo} alt={t("{name} logo", { name: p.name })} width={120} height={64} className="h-full w-auto object-contain" />
            </div>
            <h3 className="mt-8 text-xl">{p.name}</h3>
            <p className="mt-3 text-[16px] leading-[1.65] text-[color:var(--ov-muted)]">{t(role[p.name] ?? p.description)}</p>
          </li>
        ))}
      </SwipeRow>
      <div className="flex flex-col gap-6 border-t border-[color:var(--ov-line)] px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="max-w-[60ch] text-[16px] text-[color:var(--ov-muted)]">
          {t("Building voice AI for your own clients? Become a partner.")}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={href("/contact")} className={btnPrimary}>
            {t("Become a partner")}
          </Link>
          <Link href={href("/partners")} className={btnSecondary}>
            {t("Meet our partners")}
          </Link>
        </div>
      </div>
    </Section>
  );
}
