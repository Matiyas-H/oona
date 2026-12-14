import Link from "next/link";
import { PricingSection } from "@/components/sections/pricing-section";
import { PricingFaq, pricingFaqData } from "@/components/pricing-faq";
import { JsonLd } from "@/components/json-ld";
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
    <div className="flex w-full flex-col">
      <JsonLd data={[softwareApplication(), faqPage(pricingFaqData)]} />
      <PricingSection headingAs="h1" />
      <section className="bg-[#1a1a1a] py-16">
        <div className="container max-w-3xl text-center">
          <h3 className="font-heading text-2xl text-white md:text-3xl">
            Need a custom solution?
          </h3>
          <p className="mt-3 text-white/60">
            Get in touch for volume discounts, custom integrations, or enterprise requirements.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-medium text-[#1a1a1a] transition-colors hover:bg-white/90"
          >
            Contact sales
          </Link>
        </div>
      </section>
      <PricingFaq />
    </div>
  );
}
