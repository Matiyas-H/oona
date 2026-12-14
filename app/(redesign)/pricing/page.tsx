import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { pricingFaqData } from "@/components/pricing-faq";
import { frame } from "@/components/redesign/frame";
import { Faq, Pricing } from "@/components/redesign/sections";
import { pageMetadata } from "@/lib/metadata";
import { faqPage, softwareApplication } from "@/lib/structured-data";

// The per-minute rate stays out of the description, as it does out of the
// hero: the plans are what this page sells.
export const metadata = pageMetadata({
  path: "/pricing",
  title: "Voice AI Pricing: Plans from $0/month",
  description:
    "Start free, then from $9/month. Every plan includes the same API, EU data residency and documentation, with 17% off yearly billing. Enterprise on request.",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[softwareApplication(), faqPage(pricingFaqData)]} />
      <Pricing as="h1" />

      <section className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} grid md:grid-cols-[minmax(0,1fr)_auto]`}>
          <div className="px-5 py-12 md:px-12 md:py-16">
            <h2 className="font-heading text-[2rem] leading-[1.05] md:text-[2.75rem]">
              Need a custom solution?
            </h2>
            <p className="mt-4 max-w-[52ch] text-lg text-[color:var(--ov-muted)]">
              Get in touch for volume discounts, custom integrations, or
              enterprise requirements.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex items-center justify-center border-t border-[color:var(--ov-line)] px-12 py-6 font-medium text-[color:var(--ov-text)] transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[color:var(--ov-accent)] md:border-l md:border-t-0"
          >
            Contact sales
          </Link>
        </div>
      </section>

      <Faq items={pricingFaqData} title="Pricing questions." lunaControlled={false} />
    </>
  );
}
