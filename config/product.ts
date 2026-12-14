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

export type ProductGroup = "Build" | "Deploy" | "Monitor";

export type ProductPage = DetailPage & { group: ProductGroup };

/** Menu entries that are not product pages of their own. */
export type ProductLink = { group: ProductGroup; name: string; tagline: string; href: string };

export const productPages: ProductPage[] = [
  /* ------------------------------------------------------------- Build */
  {
    group: "Build",
    slug: "voice-models",
    name: "Voice models",
    tagline: "Realtime or cascade, 100+ models",
    metaTitle: "Voice AI Models: Realtime, STT, LLM and TTS | Omnia Voice",
    description:
      "Run voice agents on realtime speech-to-speech models, or your own mix of 100+ speech-to-text, language and voice models from 15 providers, with up to three backups each.",
    title: "Every model, never locked in.",
    intro:
      "Run an agent on a realtime speech-to-speech model, or choose the speech-to-text, the language model and the voice yourself. Change any of them per agent, whenever a better one ships.",
    does: [
      {
        icon: "cpu",
        title: "Realtime speech-to-speech",
        body: "Omnia's own realtime models, Gemini Live, GPT-Live and GPT Realtime, with EU-hosted options.",
      },
      {
        icon: "layers",
        title: "Or your own cascade",
        body: "26 speech-to-text, 52 language and 27 text-to-speech models included in the price, from 15 providers.",
      },
      {
        icon: "key",
        title: "Bring your own key",
        body: "Run a provider on your own account instead, with the key kept as a secret: 63 providers across the three.",
      },
      {
        icon: "retry",
        title: "Backups that take over",
        body: "Up to three backup models per slot. If a provider fails mid-call, the call switches to the next and carries on.",
      },
    ],
    steps: [
      { title: "Start from the language", body: "Find the speech-to-text, language and voice models that support it." },
      { title: "Pick a voice", body: "From the voice directory, by language and gender." },
      { title: "Add backups", body: "Up to three per model, in order of preference. The switch is automatic." },
    ],
    docs: [
      { label: "Supported models", href: `${GUIDE}/voice-api/supported-models` },
      { label: "Models and voices", href: `${GUIDE}/voice-api/models-and-voices` },
      { label: "Backup models", href: `${GUIDE}/voice-api/agents#backup-models` },
    ],
    faq: [
      {
        question: "Which models can I use?",
        answer:
          "Realtime speech-to-speech models from Omnia, Google and OpenAI, or any mix of 26 speech-to-text, 52 language and 27 text-to-speech models from 15 providers. The guide lists every one.",
      },
      {
        question: "Can I use my own API key for a provider?",
        answer:
          "Yes. Store the key as a secret and reference it in the agent; the call then runs on your account with that provider.",
      },
      {
        question: "What happens when a model provider has an outage?",
        answer:
          "The call switches to the next backup model and carries on. The caller hears, at most, a slightly longer pause.",
      },
    ],
  },
  {
    group: "Build",
    slug: "call-transfer",
    name: "Call transfer",
    tagline: "Cold or warm, with a briefing",
    metaTitle: "AI Call Transfer: Warm and Cold Transfers | Omnia Voice",
    description:
      "Let your AI voice agent transfer callers to a person: straight through, or warm, with a private briefing first. Up to 20 destinations, phone numbers or SIP addresses.",
    title: "Hand the call to a person, without starting over.",
    intro:
      "When a caller needs a person, the agent puts them through: straight away, or after briefing your colleague privately so the caller does not repeat themselves.",
    does: [
      {
        icon: "transfer",
        title: "Cold transfer",
        body: "A short announcement, then the call is handed straight over, with ringing or a dial tone while it connects.",
      },
      {
        icon: "users",
        title: "Warm transfer",
        body: "The caller hears hold music while the agent rings your colleague and briefs them on the conversation, then connects the two.",
      },
      {
        icon: "route",
        title: "Up to 20 destinations",
        body: "Phone numbers or SIP addresses, each with a description of when to choose it, so billing calls reach billing.",
      },
      {
        icon: "alert",
        title: "When nobody answers",
        body: "The agent says your fallback message and keeps helping, for example by taking a message. Every outcome is reported.",
      },
    ],
    steps: [
      { title: "List the destinations", body: "Who handles what, and the number or SIP address for each." },
      {
        title: "Say when to transfer",
        body: "In the agent's instructions: an emergency, a second request for a person, a question it cannot answer.",
      },
      {
        title: "Choose cold or warm",
        body: "And for warm transfers, what the briefing covers: who is calling and what they need.",
      },
    ],
    docs: [
      { label: "Call transfers", href: `${GUIDE}/telephony/transfers` },
      { label: "The transfer tool", href: `${GUIDE}/voice-api/tools#transfer` },
      { label: "Hand-offs between agents", href: `${GUIDE}/voice-api/agents#hand-offs` },
    ],
    faq: [
      {
        question: "Can the agent tell my colleague what the call is about?",
        answer:
          "Yes, with a warm transfer. The agent briefs them privately with the conversation so far and your briefing instructions, then connects the caller.",
      },
      {
        question: "What caller ID does my colleague see?",
        answer:
          "Your business number by default: the number that was called on inbound calls, and the number the call came from on outbound calls.",
      },
      {
        question: "Can it pass the call to another AI agent?",
        answer:
          "Yes. A hand-off passes the conversation to another agent, such as a billing or a Finnish-speaking one, with the full history or a summary.",
      },
    ],
  },
  {
    group: "Build",
    slug: "tools",
    name: "Tools and actions",
    tagline: "Look up, book and update in your systems",
    metaTitle: "AI Voice Agent Tools: Your APIs and MCP, Mid-Call | Omnia Voice",
    description:
      "Give your voice agent tools: call your APIs, connect MCP servers, capture card numbers and dates of birth securely, and act in your web app, during the call.",
    title: "An agent that does the work, not just the talking.",
    intro:
      "Tools let the agent act during the call: look up an order, check availability, book, update a record. It decides from the conversation when to use one.",
    does: [
      {
        icon: "code",
        title: "Your APIs",
        body: "HTTP tools call your endpoints with the values the agent collects. Credentials stay in secrets, never in the agent.",
      },
      {
        icon: "plug",
        title: "MCP servers",
        body: "Connect an MCP server and the agent gets every tool on it.",
      },
      {
        icon: "lock",
        title: "Secure capture",
        body: "Email addresses, dates of birth, card numbers: confirmed with the caller, stored encrypted and masked everywhere the call is reported.",
      },
      {
        icon: "app",
        title: "Your web app",
        body: "On web calls, the agent can ask your app to do something and wait for its answer.",
      },
    ],
    steps: [
      {
        title: "Describe the tool",
        body: "What it does and when to use it. The agent reads the description to decide.",
      },
      {
        title: "Connect it",
        body: "Your endpoint and its parameters, an MCP server, or a workspace tool shared by several agents.",
      },
      {
        title: "Test it",
        body: "Run tests with the tool mocked, working and failing, before a real caller reaches it.",
      },
    ],
    docs: [
      { label: "Tools", href: `${GUIDE}/voice-api/tools` },
      { label: "MCP servers", href: `${GUIDE}/voice-api/tools#mcp-servers` },
      { label: "Secure capture", href: `${GUIDE}/voice-api/tools#collect` },
      { label: "Example: order status lookup", href: `${GUIDE}/examples/order-status-tool` },
    ],
    faq: [
      { question: "How many tools can an agent have?", answer: "Up to 128 in one agent definition." },
      {
        question: "What if my API is slow?",
        answer:
          "The agent can say a filler while it waits, and work that cannot finish inside the timeout can run as a long-running tool, without dead air.",
      },
      {
        question: "Are card numbers kept out of transcripts?",
        answer:
          "Yes. A secure capture stores the value encrypted and shows only a masked preview wherever the call is reported. The model can be given the masked preview only.",
      },
    ],
  },
  {
    group: "Build",
    slug: "knowledge-base",
    name: "Knowledge base",
    tagline: "Answers from your documents",
    metaTitle: "Voice AI Knowledge Base: Answers from Your Documents | Omnia Voice",
    description:
      "Upload documents, paste text or add web pages, and your voice agent answers from them mid-call: PDFs, Word documents, spreadsheets, web pages and more.",
    title: "Answers from your documents, not from guesswork.",
    intro:
      "Add documents, text and web pages to a knowledge base and link it to the agent. It searches them during the call when a caller asks something they cover.",
    does: [
      {
        icon: "file",
        title: "Files, text and web pages",
        body: "Upload PDFs, Word documents and spreadsheets up to 4 MB each, paste text, or give a page address to fetch.",
      },
      {
        icon: "search",
        title: "Searched mid-call",
        body: "The agent gets a search tool for each knowledge base, and uses it when a question needs it.",
      },
      {
        icon: "message",
        title: "Covers the pause",
        body: "It can say a line such as “Let me look that up for you” while it searches.",
      },
      {
        icon: "layers",
        title: "Shared between agents",
        body: "Link several knowledge bases to one agent, or one knowledge base to several agents.",
      },
    ],
    steps: [
      { title: "Create a knowledge base", body: "In the dashboard, under Corpora." },
      { title: "Add sources", body: "Files, text or URLs. Each shows its status while it is indexed." },
      {
        title: "Link it to the agent",
        body: "On the agent's page or in its definition. Test once every source is processed.",
      },
    ],
    docs: [
      { label: "Knowledge from your documents", href: `${GUIDE}/concepts/corpora` },
      { label: "Example: a clinic receptionist", href: `${GUIDE}/examples/clinic-agent` },
    ],
    faq: [
      {
        question: "Which file types are supported?",
        answer:
          "PDF, Word (.docx), OpenDocument, spreadsheets (.xlsx, .csv, .ods), HTML, Markdown and text, JSON and YAML, images and code. Export PowerPoint slides to PDF first.",
      },
      {
        question: "How long does indexing take?",
        answer:
          "Sources are indexed in the background, and large PDFs take longest. Each one shows its status and is searchable once it is processed.",
      },
      {
        question: "How is this different from the agent's prompt?",
        answer:
          "The prompt tells the agent how to behave. The knowledge base holds documents it searches only when a question needs them.",
      },
    ],
  },
  {
    group: "Build",
    slug: "ivr-and-voicemail",
    name: "Phone menus and voicemail",
    tagline: "Get through keypad menus, detect voicemail",
    metaTitle: "AI IVR Navigation and Voicemail Detection | Omnia Voice",
    description:
      "On the calls it places, your AI agent tells a person from a voicemail or a phone menu, leaves your message word for word, and presses keys to get through automated menus.",
    title: "It knows who picked up, and gets through the menu.",
    intro:
      "On calls you place, the agent listens before it speaks: a person, a voicemail greeting, a full mailbox or an automated phone menu. Then it does what you set for each.",
    does: [
      {
        icon: "voicemail",
        title: "Voicemail detection",
        body: "Tells a person from a machine in the first seconds of the call.",
      },
      {
        icon: "message",
        title: "Leaves your message",
        body: "Word for word, after the beep, with details such as the customer's name filled in. Or hang up instead.",
      },
      {
        icon: "keypad",
        title: "Navigates phone menus",
        body: "Listens to the options and presses keys to reach the line you described, such as a pharmacy's refill line.",
      },
      {
        icon: "incoming",
        title: "Keypad input from callers",
        body: "Callers can type account numbers or choices on the keypad, with the end key and timeout you choose.",
      },
    ],
    steps: [
      {
        title: "Set what happens",
        body: "Detection is on for the calls you place. Choose what to do on voicemail, a full mailbox, or when it cannot tell.",
      },
      { title: "Write the message", body: "The voicemail to leave, with variables such as the customer's name." },
      { title: "Describe the goal", body: "For phone menus, tell the agent which line it is trying to reach." },
    ],
    docs: [
      { label: "Voicemail", href: `${GUIDE}/voice-api/agents#voicemail` },
      { label: "Phone menus", href: `${GUIDE}/voice-api/agents#phone-menus-and-sip-headers` },
      { label: "Keypad input", href: `${GUIDE}/voice-api/agents#keypad-input` },
      { label: "Pressing keys", href: `${GUIDE}/voice-api/tools#send-dtmf` },
    ],
    faq: [
      {
        question: "Does voicemail detection work on incoming calls?",
        answer: "No. It runs on the calls you place, outbound calls and campaigns. Inbound and web calls skip it.",
      },
      {
        question: "Can it leave a different message for each person?",
        answer: "Yes. Variables such as the customer's name and appointment time are filled in for each call.",
      },
      {
        question: "What if it cannot tell a person from a machine?",
        answer:
          "You choose: carry on as if a person answered, or hang up. Detection takes up to 20 seconds by default, and you can set 5 to 60.",
      },
    ],
  },
  {
    group: "Build",
    slug: "mcp-server",
    name: "MCP server",
    tagline: "Your coding agent builds it",
    metaTitle: "Voice AI MCP Server for Claude, ChatGPT and Cursor | Omnia Voice",
    description:
      "Build, test and run voice agents from Claude, ChatGPT, Cursor or VS Code with Omnia Voice's hosted MCP server. Sign in, pick a workspace and describe the agent.",
    title: "Describe the agent. Your coding agent builds it.",
    intro:
      "Connect Omnia's hosted MCP server to Claude, ChatGPT, Cursor or VS Code. Describe the agent you want, and the assistant picks the models and voice, writes the agent, tests it and saves it in your workspace.",
    does: [
      {
        icon: "code",
        title: "Builds the agent",
        body: "Models, voice, instructions and tools, written as an agent definition you can read and keep.",
      },
      { icon: "flask", title: "Tests it", body: "Runs free test conversations against it and fixes what fails." },
      {
        icon: "lock",
        title: "You set the permissions",
        body: "Read, change agents and settings, or place calls. Placing calls uses credit and is off by default.",
      },
      {
        icon: "phone",
        title: "You make the final call",
        body: "Talk to the agent yourself before it goes live on your number.",
      },
    ],
    steps: [
      { title: "Add one URL", body: "mcp.omnia-voice.com, as a remote MCP server in your assistant." },
      { title: "Sign in", body: "Pick the workspace and what the assistant may do. No key to copy." },
      {
        title: "Describe it",
        body: "“A receptionist for our dental clinic that books appointments in Finnish and English.”",
      },
    ],
    docs: [
      { label: "Build agents in code", href: `${GUIDE}/voice-api/build-in-code` },
      { label: "With an AI assistant", href: `${GUIDE}/voice-api/build-in-code#with-an-ai-assistant` },
    ],
    faq: [
      {
        question: "Which assistants work with it?",
        answer:
          "Claude (claude.ai, Claude Desktop and Claude Code), ChatGPT, Cursor and VS Code, and any MCP client that supports remote servers. It also runs locally with npx.",
      },
      {
        question: "Can the assistant spend credit?",
        answer:
          "Only if you allow it. Placing calls and starting campaigns is a separate permission, off by default. Test conversations are free.",
      },
      {
        question: "How do I disconnect it?",
        answer:
          "Connecting creates an API key named after the app in each workspace you chose. Delete that key and the connection stops.",
      },
    ],
  },

  /* ------------------------------------------------------------ Deploy */
  {
    group: "Deploy",
    slug: "phone-numbers",
    name: "Phone numbers and carriers",
    tagline: "Keep your numbers and your carrier",
    metaTitle: "Connect Your Phone Numbers to AI Voice Agents | Omnia Voice",
    description:
      "Put an AI voice agent on the numbers you already have: connect Twilio in one step, or any carrier or PBX over SIP, including Telnyx, Plivo, Amazon Connect and Genesys.",
    title: "Your numbers, your carrier, our agents.",
    intro:
      "Keep your numbers and your carrier contract. Connect the carrier once, put an agent on a number, and it answers the calls to it and places calls from it.",
    does: [
      {
        icon: "phone",
        title: "Twilio in one step",
        body: "Give Omnia your Twilio key and it sets up the routing in your account. Nothing to configure on the Twilio side.",
      },
      {
        icon: "route",
        title: "Any carrier or PBX",
        body: "Connect any other carrier or phone system over SIP. Telnyx, Plivo, Amazon Connect and Genesys work too.",
      },
      {
        icon: "incoming",
        title: "Inbound and outbound",
        body: "The agent answers every call to its number and places calls from it, one at a time or as a campaign.",
      },
      {
        icon: "users",
        title: "The right agent per caller",
        body: "A webhook can pick the agent for each incoming call, such as a VIP desk for known customers, and pass in their details.",
      },
    ],
    steps: [
      { title: "Connect your carrier", body: "Twilio with an API key, or a SIP connection for any other carrier or PBX." },
      { title: "Add your numbers", body: "The numbers you already have with that carrier." },
      { title: "Put an agent on each", body: "And change the agent on a number whenever you like." },
    ],
    docs: [
      { label: "Phone numbers and carriers", href: `${GUIDE}/voice-api/phone-numbers` },
      { label: "Bring your own telephony", href: `${GUIDE}/telephony/bring-your-own` },
      { label: "Quickstart: answering the phone", href: `${GUIDE}/quickstart/inbound-phone` },
    ],
    faq: [
      {
        question: "Which carriers and phone systems work?",
        answer:
          "Twilio, connected automatically, and any carrier or PBX over SIP, including Telnyx and Plivo. Amazon Connect and Genesys work too.",
      },
      {
        question: "What does a caller hear if the agent cannot take the call?",
        answer:
          "A short message such as “Sorry, this number is not available right now”, and the call is recorded as failed with the reason, so nothing fails silently.",
      },
      {
        question: "Can transfers go back into my phone system?",
        answer: "Yes. A transfer can go to any phone number or SIP address, such as a queue on your PBX.",
      },
    ],
  },

  /* ----------------------------------------------------------- Monitor */
  {
    group: "Monitor",
    slug: "call-analysis",
    name: "Post-call analysis",
    tagline: "Summaries, scores and structured data",
    metaTitle: "AI Post-Call Analysis: Summaries and Call Scoring | Omnia Voice",
    description:
      "After every call, get a summary, a verdict or score against your rubric, and the details you need as structured data, sent to your systems by webhook.",
    title: "Know how every call went, without listening to it.",
    intro:
      "When a call ends, a model reads the transcript and writes what you asked for: a short summary, a verdict against your rubric, and the details as structured data.",
    does: [
      { icon: "report", title: "A summary of every call", body: "Short and factual, with the length and instructions you set." },
      {
        icon: "gauge",
        title: "Scored against your rubric",
        body: "Pass or fail, a score on the scale you choose, or a checklist of up to 20 items.",
      },
      {
        icon: "database",
        title: "Structured data",
        body: "Up to three objects filled from the conversation with the schema you define, such as a lead's budget and timing.",
      },
      {
        icon: "webhook",
        title: "Sent where you work",
        body: "The results come with the call's report and by webhook, ready for your CRM or helpdesk.",
      },
    ],
    steps: [
      { title: "Turn it on", body: "A summary alone, or with a rubric and the fields you need." },
      { title: "Write the rubric", body: "What a successful call looks like, in plain language." },
      { title: "Use the results", body: "Find the calls that failed, see why, and improve the agent." },
    ],
    docs: [
      { label: "Post-call analysis", href: `${GUIDE}/voice-api/agents#analysis` },
      { label: "The call report", href: `${GUIDE}/voice-api/calls#the-report` },
      { label: "Webhooks", href: `${GUIDE}/voice-api/webhooks` },
    ],
    faq: [
      {
        question: "Does the analysis slow the call down?",
        answer:
          "No. It runs once, after the call, so the caller hears nothing of it. The call's final event arrives a little later, up to 20 seconds by default.",
      },
      {
        question: "Can the analysis use a different model?",
        answer:
          "Yes. Use a stronger model than the conversation's if your verdicts need judgement: it is one request per call, so it adds little cost.",
      },
      {
        question: "Does it see sensitive details?",
        answer: "It reads the masked transcript, so values captured securely stay masked.",
      },
    ],
  },
  {
    group: "Monitor",
    slug: "testing",
    name: "Testing and simulation",
    tagline: "Simulated callers, mocked tools",
    metaTitle: "Voice Agent Testing with Simulated Callers | Omnia Voice",
    description:
      "Test voice agents before real callers do: scripted conversations and AI-simulated callers, with every tool mocked, repeat runs and checks in plain language. Free in your workspace.",
    title: "Find the failures before your callers do.",
    intro:
      "Write what callers say and what each answer must show, or describe a caller and let an AI play them. Tests run on the same engine as calls, with every tool mocked.",
    does: [
      {
        icon: "flask",
        title: "Scripted tests",
        body: "Turn by turn: what the caller says, and what the agent must say, do or avoid. Checks in plain language, exact words, tool calls or hand-offs.",
      },
      {
        icon: "users",
        title: "Simulated callers",
        body: "Describe the caller and what success looks like. An AI plays them until the goal is reached, in a new conversation every run.",
      },
      {
        icon: "shield",
        title: "Every tool mocked",
        body: "Nothing reaches your systems. Make a tool fail on purpose to see how the agent copes.",
      },
      {
        icon: "retry",
        title: "Repeat runs",
        body: "Run each test several times. It passes only when every run passes, so instructions that are not firm enough show up.",
      },
    ],
    steps: [
      {
        title: "Write the tests",
        body: "In the dashboard's Tests tab, in a file next to your code, or have your coding agent write them.",
      },
      {
        title: "Run them",
        body: "Free, up to 200 test conversations a day per workspace, from the dashboard, the command line or CI.",
      },
      {
        title: "Fix and run again",
        body: "A failing test shows the conversation, the tools used and why each check failed.",
      },
    ],
    docs: [
      { label: "Build agents in code", href: `${GUIDE}/voice-api/build-in-code` },
      { label: "Tools", href: `${GUIDE}/voice-api/tools` },
    ],
    faq: [
      { question: "Do tests cost credit?", answer: "No. Up to 200 test conversations a day per workspace are free." },
      {
        question: "Do tests call my real APIs?",
        answer: "No. Every tool is mocked with the answer you give it, or a stand-in answer if you give none.",
      },
      {
        question: "What can a test not cover?",
        answer:
          "Tests are text conversations, so phone-only tools such as transfers and keypad input, and MCP servers, are left out. Try those with a test call.",
      },
    ],
  },
  {
    group: "Monitor",
    slug: "call-records",
    name: "Call records and webhooks",
    tagline: "Transcripts, events and recordings",
    metaTitle: "Call Transcripts, Webhooks and Recordings | Omnia Voice",
    description:
      "Every call leaves a transcript, a report and a stream of events, pushed to your server by signed webhooks. Record calls to your own storage, listen in live and steer the agent.",
    title: "Every call on the record, in your systems.",
    intro:
      "Each call leaves a report with its transcript and outcome. Events reach your server as they happen, and recordings go to your own storage, never ours.",
    does: [
      {
        icon: "report",
        title: "Transcripts and reports",
        body: "The conversation as text, or as chat messages with the tool calls included, ready to pass to a model.",
      },
      {
        icon: "webhook",
        title: "Signed webhooks",
        body: "Every call event pushed to your server, signed, retried and safe to deduplicate.",
      },
      {
        icon: "mic",
        title: "Recordings in your bucket",
        body: "Written to your own cloud storage with each side on its own channel, after a consent message if you set one.",
      },
      {
        icon: "eye",
        title: "Listen in and steer",
        body: "Join a live call as a hidden listener, or give the agent new instructions while the call runs.",
      },
    ],
    steps: [
      { title: "Add a webhook endpoint", body: "Each endpoint receives the events of every call in the workspace." },
      { title: "Turn on recording", body: "Point it at your bucket and choose the format." },
      { title: "Read the report", body: "From the API, the dashboard, or the webhook when the call ends." },
    ],
    docs: [
      { label: "Webhooks", href: `${GUIDE}/voice-api/webhooks` },
      { label: "Call events", href: `${GUIDE}/voice-api/calls#events` },
      { label: "Recording", href: `${GUIDE}/voice-api/agents#recording` },
    ],
    faq: [
      {
        question: "Does Omnia keep call recordings?",
        answer: "No. Recordings are written to your own cloud storage bucket and never kept by Omnia.",
      },
      {
        question: "How do I know a webhook came from Omnia?",
        answer: "Each one is signed with HMAC-SHA256, using your endpoint's secret.",
      },
      {
        question: "Can a supervisor listen to live calls?",
        answer: "Yes, as a hidden listener that neither the caller nor the agent can see, and that cannot speak.",
      },
    ],
  },
];

/** Entries in the Product menu that point elsewhere. */
export const productLinks: ProductLink[] = [
  {
    group: "Deploy",
    name: "Campaigns",
    tagline: "Call a list, with retries and voicemail",
    href: "/use-cases/outbound-campaigns",
  },
  {
    group: "Deploy",
    name: "Web and app calls",
    tagline: "Voice in your website or app",
    href: `${GUIDE}/voice-sdk/overview`,
  },
];

export const productGroups: ProductGroup[] = ["Build", "Deploy", "Monitor"];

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
