import Link from "next/link";

import { btnPrimary, btnSecondary } from "@/components/redesign/buttons";
import { ProductLinks } from "@/components/redesign/detail-page";
import { frame } from "@/components/redesign/frame";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return pageMetadata({
    path: "/product",
    title: { absolute: "The Voice AI Agent Platform: Build, Deploy, Monitor | Omnia Voice" },
    description:
      "Everything a voice agent needs on a real call: 100+ models, tools and MCP, call transfer, knowledge base, your own phone numbers, post-call analysis and testing with simulated callers.",
    ogHeading: "Everything an agent needs on a real call.",
  });
}

export default async function ProductOverviewPage() {
  const { t, href } = await getI18n();
  return (
    <>
      <header className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} px-5 py-16 md:px-10 md:py-24`}>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ov-muted)]">
            {t("Product")}
          </p>
          <h1 className="max-w-[20ch] font-heading text-[2.5rem] leading-[1.05] [text-wrap:balance] md:text-[4rem]">
            {t("Everything an agent needs on a real call.")}
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-[color:var(--ov-muted)] md:text-xl">
            {t(
              "Give your agents the intelligence, knowledge, connectivity and control to handle real customer interactions from start to finish.",
            )}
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
      <ProductLinks title={t("Build, deploy and monitor")} />
    </>
  );
}
