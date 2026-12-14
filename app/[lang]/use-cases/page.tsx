import Link from "next/link";

import { btnPrimary, btnSecondary } from "@/components/redesign/buttons";
import { frame } from "@/components/redesign/frame";
import { UseCaseLinks } from "@/components/redesign/detail-page";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return pageMetadata({
    path: "/use-cases",
    title: { absolute: "AI Voice Agent Use Cases | Omnia Voice" },
    description:
      "What teams build with Omnia Voice: AI receptionists, appointment booking, outbound call campaigns, AI IVR, answering services and lead qualification.",
    ogHeading: "What teams build with Omnia Voice.",
  });
}

export default async function UseCasesPage() {
  const { t, href } = await getI18n();
  return (
    <>
      <header className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} px-5 py-16 md:px-10 md:py-24`}>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ov-muted)]">
            {t("Use cases")}
          </p>
          <h1 className="max-w-[20ch] font-heading text-[2.5rem] leading-[1.05] [text-wrap:balance] md:text-[4rem]">
            {t("What teams build with Omnia Voice.")}
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-[color:var(--ov-muted)] md:text-xl">
            {t("Each one is an agent on the same platform, set up for a different job. Pick the one closest to yours.")}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="https://dashboard.omnia-voice.com/register" className={btnPrimary}>
              {t("Get started for free")}
            </Link>
            <Link href={href("/contact")} className={btnSecondary}>
              {t("Talk to sales")}
            </Link>
          </div>
        </div>
      </header>
      <UseCaseLinks title={t("Use cases")} />
    </>
  );
}
