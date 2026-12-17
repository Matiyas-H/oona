// The homepage FAQ. Luna opens these by id (app/api/voice/landing-demo), and
// the homepage's structured data reads them, so they live outside the
// "use client" component that renders them.
export const faqData = [
  {
    id: "1",
    question: "faq.whatMakesOmniaDifferentFrom",
    answer:
      "faq.weEncodeAudioDirectlyInto",
  },
  {
    id: "2",
    question: "faq.whatLatencyShouldWeExpect",
    answer:
      "faq.hostedOmniaVoiceDelivers250ms",
  },
  {
    id: "3",
    question: "faq.whichLanguagesDoYouSupport",
    answer:
      "faq.n50LanguagesWithParticularStrength",
  },
  {
    id: "4",
    question: "faq.canWeMoveBetweenDeployment",
    answer:
      "faq.yesTheApiSurfaceIs",
  },
  {
    id: "5",
    question: "faq.whatAboutComplianceAndData",
    answer:
      "faq.allDataIsHostedIn",
  },
  {
    id: "6",
    question: "faq.doYouSupportBatchProcessing",
    answer:
      "faq.yesBothStreamingRealTime",
  },
];
