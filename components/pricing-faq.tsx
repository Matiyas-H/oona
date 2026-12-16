import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getI18n } from "@/lib/i18n/server";

import { HeaderSection } from "./shared/header-section";

export const pricingFaqData = [
  {
    id: "item-1",
    question: "pricingFaq.whatDoIGetWith",
    answer:
      "pricingFaq.ourFreePlanIncludes120",
  },
  {
    id: "item-2",
    question: "pricingFaq.whatAreCreditsAndHow",
    answer:
      "pricingFaq.creditsAreOurUnifiedBilling",
  },
  {
    id: "item-3",
    question: "pricingFaq.doYouOfferAnnualBilling",
    answer:
      "pricingFaq.yesWeOfferAnnualBilling",
  },
  {
    id: "item-4",
    question: "pricingFaq.whatIsCreditRollover",
    answer:
      "pricingFaq.startingWithTheProPlan",
  },
  {
    id: "item-5",
    question: "pricingFaq.whatDoesConcurrencyMean",
    answer:
      "pricingFaq.concurrencyRefersToTheNumber",
  },
  {
    id: "item-6",
    question: "pricingFaq.canIUpgradeOrDowngrade",
    answer:
      "pricingFaq.yesYouCanChangeYour",
  },
];

export async function PricingFaq() {
  const { t, localize } = await getI18n();
  return (
    <section className="container max-w-4xl py-16">
      <HeaderSection
        label={t("common.faq")}
        title={t("pricingFaq.frequentlyAskedQuestions")}
        subtitle={t(
          "pricingFaq.exploreOurComprehensiveFaqTo",
        )}
      />

      <Accordion type="single" collapsible className="my-12 w-full">
        {localize(pricingFaqData).map((faqItem) => (
          <AccordionItem key={faqItem.id} value={faqItem.id}>
            <AccordionTrigger>{faqItem.question}</AccordionTrigger>
            {/* forceMount keeps closed answers in the HTML (hidden), so search
                engines read them and they match the FAQ structured data. */}
            <AccordionContent forceMount className="text-sm text-muted-foreground sm:text-[15px]">
              {faqItem.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
