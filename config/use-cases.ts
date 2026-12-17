// The use-case pages (/use-cases/[slug]), the overview (/use-cases), the nav
// menu and the sitemap all read this file. Every capability claimed here is in
// the guide (guide.omnia-voice.com): tools, transfers, hand-offs, corpora,
// campaigns, voicemail detection, phone menus, keypad input and post-call
// analysis. Keep it that way: no response times, no customer numbers.

const GUIDE = "https://guide.omnia-voice.com";

export type { DetailPage as UseCase, DetailIcon as UseCaseIcon } from "./detail-page";
import type { DetailPage } from "./detail-page";

const phoneSystems =
  "Yes. Keep the numbers you have, on Twilio, Telnyx, Plivo, any SIP trunk or PBX, Amazon Connect or Genesys. Omnia does not sell numbers: if you need one, get it from your carrier or from our telephony partner Setera.";

export const useCases: DetailPage[] = [
  {
    slug: "ai-receptionist",
    name: "useCases.aiReceptionist.aiReceptionist",
    tagline: "useCases.aiReceptionist.answerEveryCallDayOr",
    metaTitle: "useCases.aiReceptionist.aiReceptionistForPhoneCalls",
    description:
      "useCases.aiReceptionist.anAiReceptionistThatAnswers",
    title: "useCases.aiReceptionist.anAiReceptionistThatAnswers2",
    intro:
      "useCases.aiReceptionist.itPicksUpStraightAway",
    does: [
      {
        icon: "book",
        title: "common.answersFromYourDocuments",
        body: "useCases.aiReceptionist.indexYourFaqsPriceLists",
      },
      {
        icon: "calendar",
        title: "useCases.aiReceptionist.booksAndLooksThingsUp",
        body: "useCases.aiReceptionist.checksAvailabilityBooksAndFinds",
      },
      {
        icon: "transfer",
        title: "useCases.aiReceptionist.putsCallersThrough",
        body: "useCases.aiReceptionist.transfersStraightThroughOrWarm",
      },
      {
        icon: "languages",
        title: "useCases.aiReceptionist.speaksTheCallersLanguage",
        body: "useCases.aiReceptionist.over50LanguagesAndIt",
      },
    ],
    steps: [
      {
        title: "common.describeTheJob",
        body: "useCases.aiReceptionist.whatYourBusinessDoesWhat",
      },
      {
        title: "useCases.aiReceptionist.connectWhatItNeeds",
        body: "useCases.aiReceptionist.yourDocumentsYourBookingOr",
      },
      {
        title: "useCases.aiReceptionist.putItOnYourNumber",
        body: "useCases.aiReceptionist.yourOwnNumberOnThe",
      },
    ],
    docs: [
      { label: "common.knowledgeFromYourDocuments", href: `${GUIDE}/concepts/corpora` },
      { label: "common.callTransfers", href: `${GUIDE}/telephony/transfers` },
      { label: "common.tools", href: `${GUIDE}/voice-api/tools` },
      { label: "common.exampleAClinicReceptionist", href: `${GUIDE}/examples/clinic-agent` },
    ],
    faq: [
      {
        question: "useCases.aiReceptionist.canAnAiReceptionistTransfer",
        answer:
          "common.yesStraightThroughOrWarm",
      },
      {
        question: "useCases.aiReceptionist.canItTakeAMessage",
        answer:
          "useCases.aiReceptionist.yesItAsksForThe",
      },
      { question: "useCases.aiReceptionist.willItWorkWithOur", answer: phoneSystems },
    ],
  },
  {
    slug: "appointment-booking",
    name: "useCases.appointmentBooking.appointmentBooking",
    tagline: "useCases.appointmentBooking.checkAvailabilityAndBookOn",
    metaTitle: "useCases.appointmentBooking.aiAppointmentBookingByPhone",
    description:
      "useCases.appointmentBooking.anAiAgentThatChecks",
    title: "useCases.appointmentBooking.appointmentsBookedOnThePhone",
    intro:
      "useCases.appointmentBooking.theAgentChecksAvailabilityIn",
    does: [
      {
        icon: "calendar",
        title: "useCases.appointmentBooking.checksRealAvailability",
        body: "useCases.appointmentBooking.itAsksYourBookingSystem",
      },
      {
        icon: "retry",
        title: "useCases.appointmentBooking.booksMovesAndCancels",
        body: "useCases.appointmentBooking.theSameToolsLetIt",
      },
      {
        icon: "clipboard",
        title: "useCases.appointmentBooking.getsTheDetailsRight",
        body: "useCases.appointmentBooking.itCapturesNamesDatesOf",
      },
      {
        icon: "bell",
        title: "useCases.appointmentBooking.remindsPeopleBeforeTheDay",
        body: "useCases.appointmentBooking.runACampaignOfReminder",
      },
    ],
    steps: [
      {
        title: "useCases.appointmentBooking.connectYourBookingSystem",
        body: "useCases.appointmentBooking.giveTheAgentToolsFor",
      },
      {
        title: "useCases.appointmentBooking.writeTheRules",
        body: "useCases.appointmentBooking.whichServicesHowLongThey",
      },
      {
        title: "useCases.appointmentBooking.testItBeforeItGoes",
        body: "useCases.appointmentBooking.runSimulatedCallsWithThe",
      },
    ],
    docs: [
      { label: "common.tools", href: `${GUIDE}/voice-api/tools` },
      { label: "common.exampleAClinicReceptionist", href: `${GUIDE}/examples/clinic-agent` },
      { label: "common.campaigns", href: `${GUIDE}/voice-api/campaigns` },
      { label: "common.voicemail", href: `${GUIDE}/voice-api/agents#voicemail` },
    ],
    faq: [
      {
        question: "useCases.appointmentBooking.whichCalendarsAndBookingSystems",
        answer:
          "useCases.appointmentBooking.anyBookingSystemOrCalendar",
      },
      {
        question: "useCases.appointmentBooking.canItCallPeopleTo",
        answer:
          "useCases.appointmentBooking.yesACampaignCallsA",
      },
      {
        question: "useCases.appointmentBooking.whatIfTheCallerAsks",
        answer: "useCases.appointmentBooking.itTransfersThemToYour",
      },
    ],
  },
  {
    slug: "outbound-campaigns",
    name: "common.outboundCampaigns",
    tagline: "useCases.outboundCampaigns.anAiAutoDialerWith",
    metaTitle: "useCases.outboundCampaigns.aiAutoDialerForOutbound",
    description:
      "useCases.outboundCampaigns.callAListOfUp",
    title: "useCases.outboundCampaigns.anAiDialerThatHolds",
    intro:
      "useCases.outboundCampaigns.giveItAListAnd",
    does: [
      {
        icon: "list",
        title: "useCases.outboundCampaigns.callsAList",
        body: "useCases.outboundCampaigns.upTo1000People",
      },
      {
        icon: "retry",
        title: "useCases.outboundCampaigns.retries",
        body: "useCases.outboundCampaigns.callsAgainAfterNoAnswer",
      },
      {
        icon: "voicemail",
        title: "useCases.outboundCampaigns.knowsWhoAnswered",
        body: "useCases.outboundCampaigns.voicemailDetectionTellsAPerson",
      },
      {
        icon: "report",
        title: "useCases.outboundCampaigns.reportsEveryCall",
        body: "useCases.outboundCampaigns.eachCallEndsWithAn",
      },
    ],
    steps: [
      {
        title: "useCases.outboundCampaigns.uploadTheList",
        body: "useCases.outboundCampaigns.eachContactWithAPhone",
      },
      {
        title: "useCases.outboundCampaigns.setTheWindowAndRetries",
        body: "useCases.outboundCampaigns.whenCallingMayStartAnd",
      },
      {
        title: "useCases.outboundCampaigns.startPauseOrCancel",
        body: "useCases.outboundCampaigns.pausingStopsNewCallsWhile",
      },
    ],
    docs: [
      { label: "common.campaigns", href: `${GUIDE}/voice-api/campaigns` },
      { label: "common.voicemail", href: `${GUIDE}/voice-api/agents#voicemail` },
      { label: "common.phoneMenus", href: `${GUIDE}/voice-api/agents#phone-menus-and-sip-headers` },
      { label: "common.webhooks", href: `${GUIDE}/voice-api/webhooks` },
    ],
    faq: [
      {
        question: "useCases.outboundCampaigns.howManyPeopleCanOne",
        answer: "useCases.outboundCampaigns.upTo1000Each",
      },
      {
        question: "useCases.outboundCampaigns.canItCallOnlyDuring",
        answer:
          "useCases.outboundCampaigns.aCampaignHasOneCalling",
      },
      {
        question: "useCases.outboundCampaigns.whatHappensWhenACall",
        answer:
          "useCases.outboundCampaigns.itHangsUpOrLeaves",
      },
    ],
  },
  {
    slug: "ai-ivr",
    name: "useCases.aiIvr.aiIvr",
    tagline: "useCases.aiIvr.replacePress1MenusWith",
    metaTitle: "useCases.aiIvr.aiIvrReplacePhoneMenus",
    description:
      "useCases.aiIvr.replacePress1PhoneMenus",
    title: "useCases.aiIvr.replacePress1WithA",
    intro:
      "useCases.aiIvr.callersSayWhatTheyNeed",
    does: [
      {
        icon: "message",
        title: "useCases.aiIvr.understandsTheRequest",
        body: "useCases.aiIvr.noMenuTreeToLearn",
      },
      {
        icon: "route",
        title: "useCases.aiIvr.routesToTheRightPlace",
        body: "useCases.aiIvr.handsTheCallToAn",
      },
      {
        icon: "keypad",
        title: "useCases.aiIvr.theKeypadStillWorks",
        body: "useCases.aiIvr.turnOnKeypadInputFor",
      },
      {
        icon: "outbound",
        title: "useCases.aiIvr.getsThroughOtherMenusToo",
        body: "useCases.aiIvr.onCallsYouPlaceThe",
      },
    ],
    steps: [
      {
        title: "useCases.aiIvr.mapYourLines",
        body: "useCases.aiIvr.whichTeamsAndAgentsExist",
      },
      {
        title: "useCases.aiIvr.sayWhenToHandOver",
        body: "useCases.aiIvr.describeTheSituationsThatSend",
      },
      {
        title: "useCases.aiIvr.pointYourNumberAtIt",
        body: "useCases.aiIvr.keepYourNumberAndYour",
      },
    ],
    docs: [
      { label: "common.handOffsBetweenAgents", href: `${GUIDE}/voice-api/agents#hand-offs` },
      { label: "common.keypadInput", href: `${GUIDE}/voice-api/agents#keypad-input` },
      { label: "common.callTransfers", href: `${GUIDE}/telephony/transfers` },
      { label: "common.phoneNumbersAndCarriers", href: `${GUIDE}/voice-api/phone-numbers` },
    ],
    faq: [
      { question: "useCases.aiIvr.doesAnAiIvrWork", answer: phoneSystems },
      {
        question: "useCases.aiIvr.canCallersStillUseThe",
        answer: "useCases.aiIvr.yesTurnOnKeypadInput",
      },
      {
        question: "useCases.aiIvr.howAreCardNumbersAnd",
        answer:
          "useCases.aiIvr.throughASecureCaptureThat",
      },
    ],
  },
  {
    slug: "answering-service",
    name: "useCases.answeringService.answeringService",
    tagline: "useCases.answeringService.overflowAndAfterHoursCalls",
    metaTitle: "useCases.answeringService.aiAnsweringServiceForOverflow",
    description:
      "useCases.answeringService.anAiAnsweringServiceFor",
    title: "useCases.answeringService.anAnsweringServiceThatNever",
    intro:
      "useCases.answeringService.pointYourOverflowOrAfter",
    does: [
      {
        icon: "incoming",
        title: "useCases.answeringService.answersAtOnce",
        body: "useCases.answeringService.asManyCallsAtThe",
      },
      {
        icon: "book",
        title: "useCases.answeringService.handlesTheSimpleOnes",
        body: "useCases.answeringService.openingHoursOrderStatusBookings",
      },
      {
        icon: "clipboard",
        title: "useCases.answeringService.takesAStructuredMessage",
        body: "useCases.answeringService.nameNumberReasonAndUrgency",
      },
      {
        icon: "alert",
        title: "useCases.answeringService.escalatesWhatCannotWait",
        body: "useCases.answeringService.whenACallIsUrgent",
      },
    ],
    steps: [
      {
        title: "useCases.answeringService.decideWhatItHandles",
        body: "useCases.answeringService.whichQuestionsItAnswersItself",
      },
      {
        title: "useCases.answeringService.defineTheMessage",
        body: "useCases.answeringService.theFieldsYourTeamNeeds",
      },
      {
        title: "useCases.answeringService.routeTheLine",
        body: "useCases.answeringService.forwardOverflowOrAfterHours",
      },
    ],
    docs: [
      { label: "common.postCallAnalysis", href: `${GUIDE}/voice-api/agents#analysis` },
      { label: "common.webhooks", href: `${GUIDE}/voice-api/webhooks` },
      { label: "common.callTransfers", href: `${GUIDE}/telephony/transfers` },
      { label: "common.knowledgeFromYourDocuments", href: `${GUIDE}/concepts/corpora` },
    ],
    faq: [
      {
        question: "useCases.answeringService.doesItReplaceOurReceptionist",
        answer:
          "useCases.answeringService.itTakesTheCallsYour",
      },
      {
        question: "useCases.answeringService.howDoWeReceiveThe",
        answer:
          "useCases.answeringService.eachCallsReportWithThe",
      },
      {
        question: "useCases.answeringService.howManyCallsCanIt",
        answer: "useCases.answeringService.asManyAsYourPlans",
      },
    ],
  },
  {
    slug: "lead-qualification",
    name: "useCases.leadQualification.leadQualification",
    tagline: "useCases.leadQualification.qualifyLeadsAndRouteThe",
    metaTitle: "useCases.leadQualification.aiLeadQualificationByPhone",
    description:
      "useCases.leadQualification.anAiAgentThatCalls",
    title: "useCases.leadQualification.qualifyEveryLeadWhileIts",
    intro:
      "useCases.leadQualification.theAgentCallsNewLeads",
    does: [
      {
        icon: "checks",
        title: "useCases.leadQualification.asksYourQuestions",
        body: "useCases.leadQualification.budgetTimingTeamSizeWhatever",
      },
      {
        icon: "gauge",
        title: "useCases.leadQualification.scoresEveryCall",
        body: "useCases.leadQualification.thePostCallAnalysisGrades",
      },
      {
        icon: "database",
        title: "useCases.leadQualification.updatesYourCrm",
        body: "useCases.leadQualification.answersComeBackAsStructured",
      },
      {
        icon: "transfer",
        title: "useCases.leadQualification.handsReadyLeadsToSales",
        body: "useCases.leadQualification.aWarmTransferPutsA",
      },
    ],
    steps: [
      {
        title: "useCases.leadQualification.writeTheQuestions",
        body: "useCases.leadQualification.whatMakesALeadReady",
      },
      {
        title: "useCases.leadQualification.connectYourCrm",
        body: "useCases.leadQualification.throughItsApiOrAn",
      },
      {
        title: "useCases.leadQualification.callNewLeads",
        body: "useCases.leadQualification.asACampaignOverA",
      },
    ],
    docs: [
      { label: "common.postCallAnalysis", href: `${GUIDE}/voice-api/agents#analysis` },
      { label: "common.tools", href: `${GUIDE}/voice-api/tools` },
      { label: "useCases.leadQualification.calls", href: `${GUIDE}/voice-api/calls` },
      { label: "common.callTransfers", href: `${GUIDE}/telephony/transfers` },
    ],
    faq: [
      {
        question: "useCases.leadQualification.canItCallALead",
        answer:
          "useCases.leadQualification.yesYourCodeStartsAn",
      },
      {
        question: "useCases.leadQualification.howIsALeadScored",
        answer:
          "useCases.leadQualification.againstARubricYouWrite",
      },
      {
        question: "useCases.leadQualification.whichCrmsDoesItWork",
        answer: "useCases.leadQualification.anyCrmWithAnApi",
      },
    ],
  },
];

export const findUseCase = (slug: string) => useCases.find((u) => u.slug === slug) ?? null;
