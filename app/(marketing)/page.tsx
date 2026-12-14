import { faqData } from "@/config/faq";
import { pageMetadata } from "@/lib/metadata";
import { faqPage, organization, softwareApplication, website } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";

// The title used to be just "Omnia Voice", which says nothing to a search for
// what we sell.
export const metadata = pageMetadata({
  path: "/",
  title: { absolute: "AI Voice Agents That Answer the Phone | Omnia Voice" },
  ogHeading: "Voice AI agents that answer the phone",
});

// New redesigned components
import { HeroNew } from "@/components/sections/hero-new";
import { Playground } from "@/components/sections/playground";
import { ProductSplit } from "@/components/sections/product-split";
import { IntroNew } from "@/components/sections/intro-new";
import { Capabilities } from "@/components/sections/capabilities";
import { CodeSection } from "@/components/sections/code-section";
import { DeploymentOptions } from "@/components/sections/deployment-options";
import { TrustSection } from "@/components/sections/trust-section";
import { PartnersSection } from "@/components/sections/partners-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { FAQNew } from "@/components/sections/faq-new";
import { CTASection } from "@/components/sections/cta-section";

export default async function IndexPage() {
  return (
    <>
      <JsonLd
        data={[
          organization(),
          website(),
          softwareApplication(),
          // The latency answer stays out until the site and the guide agree on
          // the number (the guide says around a second; this FAQ says ~250ms).
          faqPage(faqData.filter((item) => item.id !== "2")),
        ]}
      />
      <HeroNew />
      <Playground />
      <ProductSplit />
      <IntroNew />
      <Capabilities />
      <CodeSection />
      <DeploymentOptions />
      <TrustSection />
      <PricingSection />
      <FAQNew />
      <PartnersSection />
      <CTASection />
    </>
  );
}
