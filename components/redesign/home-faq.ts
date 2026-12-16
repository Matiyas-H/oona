import { faqData as liveFaqData } from "@/config/faq";

// The homepage questions, shown by the FAQ (sections.tsx) and listed in the
// page's FAQPage structured data, which must match what the page shows. A
// plain module rather than the client component, so the server page can
// read it.
export const faqData = [
  {
    id: "1",
    question: "homeFaq.canOmniaVoiceHandleBoth",
    answer:
      "homeFaq.yesAgentsAnswerCallsTo",
  },
  {
    id: "2",
    question: "homeFaq.canAnAgentTransferA",
    answer:
      "common.yesStraightThroughOrWarm",
  },
  {
    id: "3",
    question: "homeFaq.canItBookAppointmentsAnd",
    answer:
      "homeFaq.yesAgentsCallYourOwn",
  },
  {
    id: "4",
    question: "homeFaq.canTeamsChooseTheirOwn",
    answer:
      "homeFaq.yesPickTheSpeechRecognition",
  },
  {
    id: "5",
    question: "homeFaq.doIBuildTheAgent",
    answer:
      "homeFaq.yourTeamCanBuildIt",
  },
  {
    id: "6",
    question: "homeFaq.howMuchDoAiVoice",
    answer:
      "homeFaq.from008PerMinute",
  },
  {
    id: "7",
    question: "homeFaq.whichLanguagesDoTheAgents",
    answer:
      "homeFaq.moreThan50WithParticular",
  },
  {
    id: "8",
    question: "homeFaq.howIsOurDataProtected",
    answer:
      "homeFaq.everyAccountGetsAData",
  },
] satisfies typeof liveFaqData;
