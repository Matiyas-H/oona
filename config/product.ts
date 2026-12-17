// The product pages (/product/[slug]), the overview (/product), the Product
// menu, the sitemap and llms.txt all read this file. Grouped as Build, Deploy
// and Monitor.
//
// Sources, per page:
// - the guide (guide.omnia-voice.com): models, tools, transfers, corpora,
//   voicemail, phone menus, keypad input, carriers, analysis, calls, webhooks,
//   recording;
// - the guide's open PRs, for features that are live but not yet documented
//   there: testing and simulated callers (documentation#12), the hosted MCP
//   server (documentation#15);
// - confirmed by Matt: realtime models, Amazon Connect and Genesys, simulated
//   calls with mocked tools.
// No response times, no customer numbers.

import type { DetailPage } from "./detail-page";

const GUIDE = "https://guide.omnia-voice.com";

// IDs in messages/en.json; localize() turns them into the group names.
export type ProductGroup = "common.build" | "common.deploy" | "common.monitor";

export type ProductPage = DetailPage & { group: ProductGroup };

/** Menu entries that are not product pages of their own. */
export type ProductLink = { group: ProductGroup; name: string; tagline: string; href: string };

export const productPages: ProductPage[] = [
  /* ------------------------------------------------------------- Build */
  {
    group: "common.build",
    slug: "voice-models",
    name: "product.voiceModels.voiceModels",
    tagline: "product.voiceModels.realtimeOrCascade100Models",
    metaTitle: "product.voiceModels.voiceAiModelsRealtimeStt",
    description:
      "product.voiceModels.runVoiceAgentsOnRealtime",
    title: "product.voiceModels.everyModelNeverLockedIn",
    intro:
      "product.voiceModels.runAnAgentOnA",
    does: [
      {
        icon: "cpu",
        title: "product.voiceModels.realtimeSpeechToSpeech",
        body: "product.voiceModels.omniasOwnRealtimeModelsGemini",
      },
      {
        icon: "layers",
        title: "product.voiceModels.orYourOwnCascade",
        body: "product.voiceModels.n26SpeechToText52",
      },
      {
        icon: "key",
        title: "common.bringYourOwnKey",
        body: "product.voiceModels.runAProviderOnYour",
      },
      {
        icon: "retry",
        title: "product.voiceModels.backupsThatTakeOver",
        body: "product.voiceModels.upToThreeBackupModels",
      },
    ],
    steps: [
      { title: "product.voiceModels.startFromTheLanguage", body: "product.voiceModels.findTheSpeechToText" },
      { title: "product.voiceModels.pickAVoice", body: "product.voiceModels.fromTheVoiceDirectoryBy" },
      { title: "product.voiceModels.addBackups", body: "product.voiceModels.upToThreePerModel" },
    ],
    docs: [
      { label: "product.voiceModels.supportedModels", href: `${GUIDE}/voice-api/supported-models` },
      { label: "product.voiceModels.modelsAndVoices", href: `${GUIDE}/voice-api/models-and-voices` },
      { label: "product.voiceModels.backupModels", href: `${GUIDE}/voice-api/agents#backup-models` },
    ],
    faq: [
      {
        question: "product.voiceModels.whichModelsCanIUse",
        answer:
          "product.voiceModels.realtimeSpeechToSpeechModels",
      },
      {
        question: "product.voiceModels.canIUseMyOwn",
        answer:
          "product.voiceModels.yesStoreTheKeyAs",
      },
      {
        question: "product.voiceModels.whatHappensWhenAModel",
        answer:
          "product.voiceModels.theCallSwitchesToThe",
      },
    ],
  },
  {
    group: "common.build",
    slug: "call-transfer",
    name: "product.callTransfer.callTransfer",
    tagline: "product.callTransfer.coldOrWarmWithA",
    metaTitle: "product.callTransfer.aiCallTransferWarmAnd",
    description:
      "product.callTransfer.letYourAiVoiceAgent",
    title: "product.callTransfer.handTheCallToA",
    intro:
      "product.callTransfer.whenACallerNeedsA",
    does: [
      {
        icon: "transfer",
        title: "product.callTransfer.coldTransfer",
        body: "product.callTransfer.aShortAnnouncementThenThe",
      },
      {
        icon: "users",
        title: "product.callTransfer.warmTransfer",
        body: "product.callTransfer.theCallerHearsHoldMusic",
      },
      {
        icon: "route",
        title: "product.callTransfer.upTo20Destinations",
        body: "product.callTransfer.phoneNumbersOrSipAddresses",
      },
      {
        icon: "alert",
        title: "product.callTransfer.whenNobodyAnswers",
        body: "product.callTransfer.theAgentSaysYourFallback",
      },
    ],
    steps: [
      { title: "product.callTransfer.listTheDestinations", body: "product.callTransfer.whoHandlesWhatAndThe" },
      {
        title: "product.callTransfer.sayWhenToTransfer",
        body: "product.callTransfer.inTheAgentsInstructionsAn",
      },
      {
        title: "product.callTransfer.chooseColdOrWarm",
        body: "product.callTransfer.andForWarmTransfersWhat",
      },
    ],
    docs: [
      { label: "common.callTransfers", href: `${GUIDE}/telephony/transfers` },
      { label: "product.callTransfer.theTransferTool", href: `${GUIDE}/voice-api/tools#transfer` },
      { label: "common.handOffsBetweenAgents", href: `${GUIDE}/voice-api/agents#hand-offs` },
    ],
    faq: [
      {
        question: "product.callTransfer.canTheAgentTellMy",
        answer:
          "product.callTransfer.yesWithAWarmTransfer",
      },
      {
        question: "product.callTransfer.whatCallerIdDoesMy",
        answer:
          "product.callTransfer.yourBusinessNumberByDefault",
      },
      {
        question: "product.callTransfer.canItPassTheCall",
        answer:
          "product.callTransfer.yesAHandOffPasses",
      },
    ],
  },
  {
    group: "common.build",
    slug: "tools",
    name: "product.tools.toolsAndActions",
    tagline: "product.tools.lookUpBookAndUpdate",
    metaTitle: "product.tools.aiVoiceAgentToolsYour",
    description:
      "product.tools.giveYourVoiceAgentTools",
    title: "product.tools.anAgentThatDoesThe",
    intro:
      "product.tools.toolsLetTheAgentAct",
    does: [
      {
        icon: "code",
        title: "product.tools.yourApis",
        body: "product.tools.httpToolsCallYourEndpoints",
      },
      {
        icon: "plug",
        title: "product.tools.mcpServers",
        body: "product.tools.connectAnMcpServerAnd",
      },
      {
        icon: "lock",
        title: "product.tools.secureCapture",
        body: "product.tools.emailAddressesDatesOfBirth",
      },
      {
        icon: "app",
        title: "product.tools.yourWebApp",
        body: "product.tools.onWebCallsTheAgent",
      },
    ],
    steps: [
      {
        title: "product.tools.describeTheTool",
        body: "product.tools.whatItDoesAndWhen",
      },
      {
        title: "product.tools.connectIt",
        body: "product.tools.yourEndpointAndItsParameters",
      },
      {
        title: "common.testIt",
        body: "product.tools.runTestsWithTheTool",
      },
    ],
    docs: [
      { label: "common.tools", href: `${GUIDE}/voice-api/tools` },
      { label: "product.tools.mcpServers", href: `${GUIDE}/voice-api/tools#mcp-servers` },
      { label: "product.tools.secureCapture", href: `${GUIDE}/voice-api/tools#collect` },
      { label: "product.tools.exampleOrderStatusLookup", href: `${GUIDE}/examples/order-status-tool` },
    ],
    faq: [
      { question: "product.tools.howManyToolsCanAn", answer: "product.tools.upTo128InOne" },
      {
        question: "product.tools.whatIfMyApiIs",
        answer:
          "product.tools.theAgentCanSayA",
      },
      {
        question: "product.tools.areCardNumbersKeptOut",
        answer:
          "product.tools.yesASecureCaptureStores",
      },
    ],
  },
  {
    group: "common.build",
    slug: "knowledge-base",
    name: "product.knowledgeBase.knowledgeBase",
    tagline: "common.answersFromYourDocuments",
    metaTitle: "product.knowledgeBase.voiceAiKnowledgeBaseAnswers",
    description:
      "product.knowledgeBase.uploadDocumentsPasteTextOr",
    title: "product.knowledgeBase.answersFromYourDocumentsNot",
    intro:
      "product.knowledgeBase.addDocumentsTextAndWeb",
    does: [
      {
        icon: "file",
        title: "product.knowledgeBase.filesTextAndWebPages",
        body: "product.knowledgeBase.uploadPdfsWordDocumentsAnd",
      },
      {
        icon: "search",
        title: "product.knowledgeBase.searchedMidCall",
        body: "product.knowledgeBase.theAgentGetsASearch",
      },
      {
        icon: "message",
        title: "product.knowledgeBase.coversThePause",
        body: "product.knowledgeBase.itCanSayALine",
      },
      {
        icon: "layers",
        title: "product.knowledgeBase.sharedBetweenAgents",
        body: "product.knowledgeBase.linkSeveralKnowledgeBasesTo",
      },
    ],
    steps: [
      { title: "product.knowledgeBase.createAKnowledgeBase", body: "product.knowledgeBase.inTheDashboardUnderCorpora" },
      { title: "product.knowledgeBase.addSources", body: "product.knowledgeBase.filesTextOrUrlsEach" },
      {
        title: "product.knowledgeBase.linkItToTheAgent",
        body: "product.knowledgeBase.onTheAgentsPageOr",
      },
    ],
    docs: [
      { label: "common.knowledgeFromYourDocuments", href: `${GUIDE}/concepts/corpora` },
      { label: "common.exampleAClinicReceptionist", href: `${GUIDE}/examples/clinic-agent` },
    ],
    faq: [
      {
        question: "product.knowledgeBase.whichFileTypesAreSupported",
        answer:
          "product.knowledgeBase.pdfWordDocxOpendocumentSpreadsheets",
      },
      {
        question: "product.knowledgeBase.howLongDoesIndexingTake",
        answer:
          "product.knowledgeBase.sourcesAreIndexedInThe",
      },
      {
        question: "product.knowledgeBase.howIsThisDifferentFrom",
        answer:
          "product.knowledgeBase.thePromptTellsTheAgent",
      },
    ],
  },
  {
    group: "common.build",
    slug: "ivr-and-voicemail",
    name: "product.ivrAndVoicemail.phoneMenusAndVoicemail",
    tagline: "product.ivrAndVoicemail.getThroughKeypadMenusDetect",
    metaTitle: "product.ivrAndVoicemail.aiIvrNavigationAndVoicemail",
    description:
      "product.ivrAndVoicemail.onTheCallsItPlaces",
    title: "product.ivrAndVoicemail.itKnowsWhoPickedUp",
    intro:
      "product.ivrAndVoicemail.onCallsYouPlaceThe",
    does: [
      {
        icon: "voicemail",
        title: "product.ivrAndVoicemail.voicemailDetection",
        body: "product.ivrAndVoicemail.tellsAPersonFromA",
      },
      {
        icon: "message",
        title: "product.ivrAndVoicemail.leavesYourMessage",
        body: "product.ivrAndVoicemail.wordForWordAfterThe",
      },
      {
        icon: "keypad",
        title: "product.ivrAndVoicemail.navigatesPhoneMenus",
        body: "product.ivrAndVoicemail.listensToTheOptionsAnd",
      },
      {
        icon: "incoming",
        title: "product.ivrAndVoicemail.keypadInputFromCallers",
        body: "product.ivrAndVoicemail.callersCanTypeAccountNumbers",
      },
    ],
    steps: [
      {
        title: "product.ivrAndVoicemail.setWhatHappens",
        body: "product.ivrAndVoicemail.detectionIsOnForThe",
      },
      { title: "product.ivrAndVoicemail.writeTheMessage", body: "product.ivrAndVoicemail.theVoicemailToLeaveWith" },
      { title: "product.ivrAndVoicemail.describeTheGoal", body: "product.ivrAndVoicemail.forPhoneMenusTellThe" },
    ],
    docs: [
      { label: "common.voicemail", href: `${GUIDE}/voice-api/agents#voicemail` },
      { label: "common.phoneMenus", href: `${GUIDE}/voice-api/agents#phone-menus-and-sip-headers` },
      { label: "common.keypadInput", href: `${GUIDE}/voice-api/agents#keypad-input` },
      { label: "product.ivrAndVoicemail.pressingKeys", href: `${GUIDE}/voice-api/tools#send-dtmf` },
    ],
    faq: [
      {
        question: "product.ivrAndVoicemail.doesVoicemailDetectionWorkOn",
        answer: "product.ivrAndVoicemail.noItRunsOnThe",
      },
      {
        question: "product.ivrAndVoicemail.canItLeaveADifferent",
        answer: "product.ivrAndVoicemail.yesVariablesSuchAsThe",
      },
      {
        question: "product.ivrAndVoicemail.whatIfItCannotTell",
        answer:
          "product.ivrAndVoicemail.youChooseCarryOnAs",
      },
    ],
  },
  {
    group: "common.build",
    slug: "mcp-server",
    name: "product.mcpServer.mcpServer",
    tagline: "product.mcpServer.yourCodingAgentBuildsIt",
    metaTitle: "product.mcpServer.voiceAiMcpServerFor",
    description:
      "product.mcpServer.buildTestAndRunVoice",
    title: "product.mcpServer.describeTheAgentYourCoding",
    intro:
      "product.mcpServer.connectOmniasHostedMcpServer",
    does: [
      {
        icon: "code",
        title: "product.mcpServer.buildsTheAgent",
        body: "product.mcpServer.modelsVoiceInstructionsAndTools",
      },
      { icon: "flask", title: "product.mcpServer.testsIt", body: "product.mcpServer.runsFreeTestConversationsAgainst" },
      {
        icon: "lock",
        title: "product.mcpServer.youSetThePermissions",
        body: "product.mcpServer.readChangeAgentsAndSettings",
      },
      {
        icon: "phone",
        title: "common.youMakeTheFinalCall",
        body: "product.mcpServer.talkToTheAgentYourself",
      },
    ],
    steps: [
      { title: "product.mcpServer.addOneUrl", body: "product.mcpServer.mcpOmniaVoiceComAs" },
      { title: "product.mcpServer.signIn", body: "product.mcpServer.pickTheWorkspaceAndWhat" },
      {
        title: "product.mcpServer.describeIt",
        body: "common.aReceptionistForOurDental",
      },
    ],
    docs: [
      { label: "common.buildAgentsInCode", href: `${GUIDE}/voice-api/build-in-code` },
      { label: "product.mcpServer.withAnAiAssistant", href: `${GUIDE}/voice-api/build-in-code#with-an-ai-assistant` },
    ],
    faq: [
      {
        question: "product.mcpServer.whichAssistantsWorkWithIt",
        answer:
          "product.mcpServer.claudeClaudeAiClaudeDesktop",
      },
      {
        question: "product.mcpServer.canTheAssistantSpendCredit",
        answer:
          "product.mcpServer.onlyIfYouAllowIt",
      },
      {
        question: "product.mcpServer.howDoIDisconnectIt",
        answer:
          "product.mcpServer.connectingCreatesAnApiKey",
      },
    ],
  },

  /* ------------------------------------------------------------ Deploy */
  {
    group: "common.deploy",
    slug: "phone-numbers",
    name: "common.phoneNumbersAndCarriers",
    tagline: "product.phoneNumbers.keepYourNumbersAndYour",
    metaTitle: "product.phoneNumbers.connectYourPhoneNumbersTo",
    description:
      "product.phoneNumbers.putAnAiVoiceAgent",
    title: "product.phoneNumbers.yourNumbersYourCarrierOur",
    intro:
      "product.phoneNumbers.keepYourNumbersAndYour2",
    does: [
      {
        icon: "phone",
        title: "product.phoneNumbers.twilioInOneStep",
        body: "product.phoneNumbers.giveOmniaYourTwilioKey",
      },
      {
        icon: "route",
        title: "product.phoneNumbers.anyCarrierOrPbx",
        body: "product.phoneNumbers.connectAnyOtherCarrierOr",
      },
      {
        icon: "incoming",
        title: "product.phoneNumbers.inboundAndOutbound",
        body: "product.phoneNumbers.theAgentAnswersEveryCall",
      },
      {
        icon: "users",
        title: "product.phoneNumbers.theRightAgentPerCaller",
        body: "product.phoneNumbers.aWebhookCanPickThe",
      },
    ],
    steps: [
      { title: "product.phoneNumbers.connectYourCarrier", body: "product.phoneNumbers.twilioWithAnApiKey" },
      { title: "product.phoneNumbers.addYourNumbers", body: "product.phoneNumbers.theNumbersYouAlreadyHave" },
      { title: "product.phoneNumbers.putAnAgentOnEach", body: "product.phoneNumbers.andChangeTheAgentOn" },
    ],
    docs: [
      { label: "common.phoneNumbersAndCarriers", href: `${GUIDE}/voice-api/phone-numbers` },
      { label: "product.phoneNumbers.bringYourOwnTelephony", href: `${GUIDE}/telephony/bring-your-own` },
      { label: "product.phoneNumbers.quickstartAnsweringThePhone", href: `${GUIDE}/quickstart/inbound-phone` },
    ],
    faq: [
      {
        question: "product.phoneNumbers.whichCarriersAndPhoneSystems",
        answer:
          "product.phoneNumbers.twilioConnectedAutomaticallyAndAny",
      },
      {
        question: "product.phoneNumbers.whatDoesACallerHear",
        answer:
          "product.phoneNumbers.aShortMessageSuchAs",
      },
      {
        question: "product.phoneNumbers.canTransfersGoBackInto",
        answer: "product.phoneNumbers.yesATransferCanGo",
      },
    ],
  },

  /* ----------------------------------------------------------- Monitor */
  {
    group: "common.monitor",
    slug: "call-analysis",
    name: "common.postCallAnalysis",
    tagline: "product.callAnalysis.summariesScoresAndStructuredData",
    metaTitle: "product.callAnalysis.aiPostCallAnalysisSummaries",
    description:
      "product.callAnalysis.afterEveryCallGetA",
    title: "product.callAnalysis.knowHowEveryCallWent",
    intro:
      "product.callAnalysis.whenACallEndsA",
    does: [
      { icon: "report", title: "product.callAnalysis.aSummaryOfEveryCall", body: "product.callAnalysis.shortAndFactualWithThe" },
      {
        icon: "gauge",
        title: "product.callAnalysis.scoredAgainstYourRubric",
        body: "product.callAnalysis.passOrFailAScore",
      },
      {
        icon: "database",
        title: "product.callAnalysis.structuredData",
        body: "product.callAnalysis.upToThreeObjectsFilled",
      },
      {
        icon: "webhook",
        title: "product.callAnalysis.sentWhereYouWork",
        body: "product.callAnalysis.theResultsComeWithThe",
      },
    ],
    steps: [
      { title: "product.callAnalysis.turnItOn", body: "product.callAnalysis.aSummaryAloneOrWith" },
      { title: "product.callAnalysis.writeTheRubric", body: "product.callAnalysis.whatASuccessfulCallLooks" },
      { title: "product.callAnalysis.useTheResults", body: "product.callAnalysis.findTheCallsThatFailed" },
    ],
    docs: [
      { label: "common.postCallAnalysis", href: `${GUIDE}/voice-api/agents#analysis` },
      { label: "product.callAnalysis.theCallReport", href: `${GUIDE}/voice-api/calls#the-report` },
      { label: "common.webhooks", href: `${GUIDE}/voice-api/webhooks` },
    ],
    faq: [
      {
        question: "product.callAnalysis.doesTheAnalysisSlowThe",
        answer:
          "product.callAnalysis.noItRunsOnceAfter",
      },
      {
        question: "product.callAnalysis.canTheAnalysisUseA",
        answer:
          "product.callAnalysis.yesUseAStrongerModel",
      },
      {
        question: "product.callAnalysis.doesItSeeSensitiveDetails",
        answer: "product.callAnalysis.itReadsTheMaskedTranscript",
      },
    ],
  },
  {
    group: "common.monitor",
    slug: "testing",
    name: "product.testing.testingAndSimulation",
    tagline: "product.testing.simulatedCallersMockedTools",
    metaTitle: "product.testing.voiceAgentTestingWithSimulated",
    description:
      "product.testing.testVoiceAgentsBeforeReal",
    title: "product.testing.findTheFailuresBeforeYour",
    intro:
      "product.testing.writeWhatCallersSayAnd",
    does: [
      {
        icon: "flask",
        title: "product.testing.scriptedTests",
        body: "product.testing.turnByTurnWhatThe",
      },
      {
        icon: "users",
        title: "product.testing.simulatedCallers",
        body: "product.testing.describeTheCallerAndWhat",
      },
      {
        icon: "shield",
        title: "product.testing.everyToolMocked",
        body: "product.testing.nothingReachesYourSystemsMake",
      },
      {
        icon: "retry",
        title: "product.testing.repeatRuns",
        body: "product.testing.runEachTestSeveralTimes",
      },
    ],
    steps: [
      {
        title: "product.testing.writeTheTests",
        body: "product.testing.inTheDashboardsTestsTab",
      },
      {
        title: "product.testing.runThem",
        body: "product.testing.freeUpTo200Test",
      },
      {
        title: "product.testing.fixAndRunAgain",
        body: "product.testing.aFailingTestShowsThe",
      },
    ],
    docs: [
      { label: "common.buildAgentsInCode", href: `${GUIDE}/voice-api/build-in-code` },
      { label: "common.tools", href: `${GUIDE}/voice-api/tools` },
    ],
    faq: [
      { question: "product.testing.doTestsCostCredit", answer: "product.testing.noUpTo200Test" },
      {
        question: "product.testing.doTestsCallMyReal",
        answer: "product.testing.noEveryToolIsMocked",
      },
      {
        question: "product.testing.whatCanATestNot",
        answer:
          "product.testing.testsAreTextConversationsSo",
      },
    ],
  },
  {
    group: "common.monitor",
    slug: "call-records",
    name: "product.callRecords.callRecordsAndWebhooks",
    tagline: "product.callRecords.transcriptsEventsAndRecordings",
    metaTitle: "product.callRecords.callTranscriptsWebhooksAndRecordings",
    description:
      "product.callRecords.everyCallLeavesATranscript",
    title: "product.callRecords.everyCallOnTheRecord",
    intro:
      "product.callRecords.eachCallLeavesAReport",
    does: [
      {
        icon: "report",
        title: "product.callRecords.transcriptsAndReports",
        body: "product.callRecords.theConversationAsTextOr",
      },
      {
        icon: "webhook",
        title: "product.callRecords.signedWebhooks",
        body: "product.callRecords.everyCallEventPushedTo",
      },
      {
        icon: "mic",
        title: "product.callRecords.recordingsInYourBucket",
        body: "product.callRecords.writtenToYourOwnCloud",
      },
      {
        icon: "eye",
        title: "product.callRecords.listenInAndSteer",
        body: "product.callRecords.joinALiveCallAs",
      },
    ],
    steps: [
      { title: "product.callRecords.addAWebhookEndpoint", body: "product.callRecords.eachEndpointReceivesTheEvents" },
      { title: "product.callRecords.turnOnRecording", body: "product.callRecords.pointItAtYourBucket" },
      { title: "product.callRecords.readTheReport", body: "product.callRecords.fromTheApiTheDashboard" },
    ],
    docs: [
      { label: "common.webhooks", href: `${GUIDE}/voice-api/webhooks` },
      { label: "product.callRecords.callEvents", href: `${GUIDE}/voice-api/calls#events` },
      { label: "product.callRecords.recording", href: `${GUIDE}/voice-api/agents#recording` },
    ],
    faq: [
      {
        question: "product.callRecords.doesOmniaKeepCallRecordings",
        answer: "product.callRecords.noRecordingsAreWrittenTo",
      },
      {
        question: "product.callRecords.howDoIKnowA",
        answer: "product.callRecords.eachOneIsSignedWith",
      },
      {
        question: "product.callRecords.canASupervisorListenTo",
        answer: "product.callRecords.yesAsAHiddenListener",
      },
    ],
  },
];

/** Entries in the Product menu that point elsewhere. */
export const productLinks: ProductLink[] = [
  {
    group: "common.deploy",
    name: "common.campaigns",
    tagline: "product.callAListWithRetries",
    href: "/use-cases/outbound-campaigns",
  },
  {
    group: "common.deploy",
    name: "product.webAndAppCalls",
    tagline: "product.voiceInYourWebsiteOr",
    href: `${GUIDE}/voice-sdk/overview`,
  },
];

export const productGroups: ProductGroup[] = ["common.build", "common.deploy", "common.monitor"];

export type ProductMenuItem = { name: string; tagline: string; href: string };

/** The Product menu, group by group: pages first, then the other entries. */
export function productMenu(): { group: ProductGroup; items: ProductMenuItem[] }[] {
  return productGroups.map((group) => ({
    group,
    items: [
      ...productPages
        .filter((p) => p.group === group)
        .map((p) => ({ name: p.name, tagline: p.tagline, href: `/product/${p.slug}` })),
      ...productLinks.filter((l) => l.group === group),
    ],
  }));
}

export const findProductPage = (slug: string) => productPages.find((p) => p.slug === slug) ?? null;
