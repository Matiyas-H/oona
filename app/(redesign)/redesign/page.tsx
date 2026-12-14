import { PartnersStrip } from "@/components/redesign/partners-strip";
import { Platform } from "@/components/redesign/platform";
import { Hero } from "@/components/redesign/hero";
import { Faq } from "@/components/redesign/sections";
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
// pages (see preview-links.ts).

export default function RedesignPreviewPage() {
  return (
    <>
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
