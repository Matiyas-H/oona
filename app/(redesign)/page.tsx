import { JsonLd } from "@/components/json-ld";
import { PartnersStrip } from "@/components/redesign/partners-strip";
import { Platform } from "@/components/redesign/platform";
import { Hero } from "@/components/redesign/hero";
import { faqData } from "@/components/redesign/home-faq";
import { Faq } from "@/components/redesign/sections";
import { pageMetadata } from "@/lib/metadata";
import { faqPage, organization, softwareApplication, website } from "@/lib/structured-data";
import {
  BuildInYourEditor,
  Evidence,
  Trust,
  UseCases,
} from "@/components/redesign/home";

// Section for section in the order of the messaging brief: hero (the live
// demo is off for now; see git history to restore it), use cases, the platform (with customer operations and freedom
// folded in), conversation intelligence, trust,
// customer evidence with the final call to action, then the FAQ.
// Section ids hero, playground, features, deployment, faq and contact are
// load-bearing: Luna navigates by them. Pricing and partners have their own
// pages (see components/redesign/luna-pages.ts).

export const metadata = pageMetadata({
  path: "/",
  title: { absolute: "AI Voice Agents That Answer the Phone | Omnia Voice" },
  ogHeading: "Voice AI agents that answer the phone",
});

export default function HomePage() {
  return (
    <>
        <JsonLd data={[organization(), website(), softwareApplication(), faqPage(faqData)]} />
        <Hero />

        <Platform />
        <UseCases />
        <BuildInYourEditor />
        <Trust />
        <PartnersStrip />
        <Faq stack />
        <Evidence />
    </>
  );
}
