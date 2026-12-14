// The use-case pages (/use-cases/[slug]), the overview (/use-cases), the nav
// menu and the sitemap all read this file. Every capability claimed here is in
// the guide (guide.omnia-voice.com): tools, transfers, hand-offs, corpora,
// campaigns, voicemail detection, phone menus, keypad input and post-call
// analysis. Keep it that way: no response times, no customer numbers.

const GUIDE = "https://guide.omnia-voice.com";

export type UseCaseIcon =
  | "book"
  | "calendar"
  | "transfer"
  | "languages"
  | "clipboard"
  | "bell"
  | "list"
  | "retry"
  | "voicemail"
  | "report"
  | "message"
  | "route"
  | "keypad"
  | "outbound"
  | "incoming"
  | "alert"
  | "checks"
  | "gauge"
  | "database";

export type UseCase = {
  slug: string;
  /** Short name, for the nav and links. */
  name: string;
  /** One line under the name in the nav and the overview. */
  tagline: string;
  metaTitle: string;
  description: string;
  title: string;
  intro: string;
  does: { icon: UseCaseIcon; title: string; body: string }[];
  steps: { title: string; body: string }[];
  docs: { label: string; href: string }[];
  faq: { question: string; answer: string }[];
};

const phoneSystems =
  "Yes. Use one of our numbers, or bring your own: Twilio, Telnyx, Plivo, any SIP trunk or PBX, Amazon Connect or Genesys.";

export const useCases: UseCase[] = [
  {
    slug: "ai-receptionist",
    name: "AI receptionist",
    tagline: "Answer every call, day or night",
    metaTitle: "AI Receptionist for Phone Calls | Omnia Voice",
    description:
      "An AI receptionist that answers every call, answers from your documents, books in your systems and puts callers through to the right person. 50+ languages.",
    title: "An AI receptionist that answers every call.",
    intro:
      "It picks up straight away, day or night, answers from your own documents, books and looks things up in your systems, and puts the caller through to the right person when they need one.",
    does: [
      {
        icon: "book",
        title: "Answers from your documents",
        body: "Index your FAQs, price lists and policies, and it answers from them mid-call instead of guessing.",
      },
      {
        icon: "calendar",
        title: "Books and looks things up",
        body: "Checks availability, books, and finds orders or accounts in your own systems through your APIs or MCP servers.",
      },
      {
        icon: "transfer",
        title: "Puts callers through",
        body: "Transfers straight through, or warm: it briefs your colleague first, so the caller does not repeat themselves.",
      },
      {
        icon: "languages",
        title: "Speaks the caller's language",
        body: "Over 50 languages, and it can pass a caller to an agent set up for their language or department.",
      },
    ],
    steps: [
      {
        title: "Describe the job",
        body: "What your business does, what callers usually ask, and who handles what. In the dashboard, through the API, or with your coding agent.",
      },
      {
        title: "Connect what it needs",
        body: "Your documents, your booking or order system, and the numbers to transfer to.",
      },
      {
        title: "Put it on your number",
        body: "One of our numbers, or your own line. Every call leaves a transcript and, if you turn it on, a summary.",
      },
    ],
    docs: [
      { label: "Knowledge from your documents", href: `${GUIDE}/concepts/corpora` },
      { label: "Call transfers", href: `${GUIDE}/telephony/transfers` },
      { label: "Tools", href: `${GUIDE}/voice-api/tools` },
      { label: "Example: a clinic receptionist", href: `${GUIDE}/examples/clinic-agent` },
    ],
    faq: [
      {
        question: "Can an AI receptionist transfer a caller to a person?",
        answer:
          "Yes. Straight through, or warm: the agent briefs your colleague first while the caller hears hold music.",
      },
      {
        question: "Can it take a message when nobody is available?",
        answer:
          "Yes. It asks for the caller's details and reason for calling, and the post-call analysis returns them as structured data, sent to your systems by webhook.",
      },
      { question: "Will it work with our existing phone number?", answer: phoneSystems },
    ],
  },
  {
    slug: "appointment-booking",
    name: "Appointment booking",
    tagline: "Check availability and book on the call",
    metaTitle: "AI Appointment Booking by Phone | Omnia Voice",
    description:
      "An AI agent that checks availability in your own booking system, books, moves and cancels appointments on the phone, and calls people before the day.",
    title: "Appointments booked on the phone, without the hold queue.",
    intro:
      "The agent checks availability in your own system, books the slot the caller wants, reads the details back to confirm, and can call people before the appointment.",
    does: [
      {
        icon: "calendar",
        title: "Checks real availability",
        body: "It asks your booking system for free slots during the call, through your API or an MCP server, so it never offers a time that is taken.",
      },
      {
        icon: "retry",
        title: "Books, moves and cancels",
        body: "The same tools let it change or cancel a booking when the caller asks.",
      },
      {
        icon: "clipboard",
        title: "Gets the details right",
        body: "It captures names, dates of birth and contact details and reads them back to confirm. Sensitive values are stored encrypted.",
      },
      {
        icon: "bell",
        title: "Reminds people before the day",
        body: "Run a campaign of reminder calls, and leave a voicemail word for word when nobody answers.",
      },
    ],
    steps: [
      {
        title: "Connect your booking system",
        body: "Give the agent tools for your system's API: find free slots, book, cancel. Or connect an MCP server that already has them.",
      },
      {
        title: "Write the rules",
        body: "Which services, how long they take, what to ask first. The agent follows your instructions, not a script.",
      },
      {
        title: "Test it before it goes live",
        body: "Talk to it with Test call in the dashboard, and place a call to it yourself before it answers your number.",
      },
    ],
    docs: [
      { label: "Tools", href: `${GUIDE}/voice-api/tools` },
      { label: "Example: a clinic receptionist", href: `${GUIDE}/examples/clinic-agent` },
      { label: "Campaigns", href: `${GUIDE}/voice-api/campaigns` },
      { label: "Voicemail", href: `${GUIDE}/voice-api/agents#voicemail` },
    ],
    faq: [
      {
        question: "Which calendars and booking systems does it work with?",
        answer:
          "Any booking system or calendar with an API, through an HTTP tool or an MCP server. The guide's clinic example walks through one end to end.",
      },
      {
        question: "Can it call people to remind them of their appointment?",
        answer:
          "Yes. A campaign calls a list of up to 1,000 people from one number, with retries, and leaves your message on voicemail when nobody answers.",
      },
      {
        question: "What if the caller asks something the agent cannot handle?",
        answer: "It transfers them to your staff, straight through or with a briefing first.",
      },
    ],
  },
  {
    slug: "outbound-campaigns",
    name: "Outbound campaigns",
    tagline: "An AI auto dialer with retries and voicemail",
    metaTitle: "AI Auto Dialer for Outbound Call Campaigns | Omnia Voice",
    description:
      "Call a list of up to 1,000 people with an AI agent: a few at a time from one number, inside your calling window, with retries, voicemail detection and a report for every call.",
    title: "An AI dialer that holds the conversation too.",
    intro:
      "Give it a list and a calling window. It calls a few people at a time from one number, retries the ones who did not pick up, leaves a voicemail, and reports every outcome.",
    does: [
      {
        icon: "list",
        title: "Calls a list",
        body: "Up to 1,000 people per campaign, from one number, a few at a time, inside the calling window you set.",
      },
      {
        icon: "retry",
        title: "Retries",
        body: "Calls again after no answer or a busy line, as many times and as far apart as you choose.",
      },
      {
        icon: "voicemail",
        title: "Knows who answered",
        body: "Voicemail detection tells a person from a machine and leaves your message word for word. It can also work through a phone menu to reach someone.",
      },
      {
        icon: "report",
        title: "Reports every call",
        body: "Each call ends with an outcome, a transcript and, if you set them up, a summary and structured answers, sent to your server by webhook.",
      },
    ],
    steps: [
      {
        title: "Upload the list",
        body: "Each contact with a phone number and the details the agent should use, such as a name or an appointment time.",
      },
      {
        title: "Set the window and retries",
        body: "When calling may start and stop, how many calls run at once, and how often to retry.",
      },
      {
        title: "Start, pause or cancel",
        body: "Pausing stops new calls while calls in progress finish normally. Every contact has its own state to follow.",
      },
    ],
    docs: [
      { label: "Campaigns", href: `${GUIDE}/voice-api/campaigns` },
      { label: "Voicemail", href: `${GUIDE}/voice-api/agents#voicemail` },
      { label: "Phone menus", href: `${GUIDE}/voice-api/agents#phone-menus-and-sip-headers` },
      { label: "Webhooks", href: `${GUIDE}/voice-api/webhooks` },
    ],
    faq: [
      {
        question: "How many people can one campaign call?",
        answer: "Up to 1,000, each number once. For a longer list, run several campaigns.",
      },
      {
        question: "Can it call only during business hours?",
        answer:
          "A campaign has one calling window, a start and an end. To call within business hours over several days, create one campaign per day.",
      },
      {
        question: "What happens when a call reaches voicemail?",
        answer:
          "It hangs up, or leaves the message you wrote, word for word. If an automated phone menu answers, the agent can work through it when you turn that on.",
      },
    ],
  },
  {
    slug: "ai-ivr",
    name: "AI IVR",
    tagline: "Replace press-1 menus with a conversation",
    metaTitle: "AI IVR: Replace Phone Menus with Voice AI | Omnia Voice",
    description:
      "Replace press-1 phone menus with an AI agent: callers say what they need, it answers or routes them to the right team, and keypad input still works.",
    title: "Replace “press 1” with a conversation.",
    intro:
      "Callers say what they need in their own words. The agent answers what it can and passes the rest to the right team, while the keypad still works for callers who prefer it.",
    does: [
      {
        icon: "message",
        title: "Understands the request",
        body: "No menu tree to learn. The caller explains, and the agent works out where the call belongs.",
      },
      {
        icon: "route",
        title: "Routes to the right place",
        body: "Hands the call to an agent set up for billing, support or another language, or transfers it to your team's number.",
      },
      {
        icon: "keypad",
        title: "The keypad still works",
        body: "Turn on keypad input for account numbers or menu choices. PINs and card numbers go through a secure capture that stores them encrypted and masked.",
      },
      {
        icon: "outbound",
        title: "Gets through other menus too",
        body: "On calls you place, the agent can listen to another company's phone menu and press the keys to reach the right line.",
      },
    ],
    steps: [
      {
        title: "Map your lines",
        body: "Which teams and agents exist, and what each one handles.",
      },
      {
        title: "Say when to hand over",
        body: "Describe the situations that send a caller to billing, support or a person. The agent reads it like an instruction.",
      },
      {
        title: "Point your number at it",
        body: "Keep your number and your phone system; the agent answers in front of them.",
      },
    ],
    docs: [
      { label: "Hand-offs between agents", href: `${GUIDE}/voice-api/agents#hand-offs` },
      { label: "Keypad input", href: `${GUIDE}/voice-api/agents#keypad-input` },
      { label: "Call transfers", href: `${GUIDE}/telephony/transfers` },
      { label: "Phone numbers and carriers", href: `${GUIDE}/voice-api/phone-numbers` },
    ],
    faq: [
      { question: "Does an AI IVR work with our existing phone system?", answer: phoneSystems },
      {
        question: "Can callers still use the keypad?",
        answer: "Yes. Turn on keypad input, with the end key and the timeout you choose.",
      },
      {
        question: "How are card numbers and PINs handled?",
        answer:
          "Through a secure capture that confirms the value, stores it encrypted and masks it in transcripts and logs.",
      },
    ],
  },
  {
    slug: "answering-service",
    name: "Answering service",
    tagline: "Overflow and after-hours calls",
    metaTitle: "AI Answering Service for Overflow and After-Hours Calls | Omnia Voice",
    description:
      "An AI answering service for overflow and after-hours calls: it answers at once, handles what it can, takes a structured message for the rest and escalates what cannot wait.",
    title: "An answering service that never puts callers on hold.",
    intro:
      "Point your overflow or after-hours line at the agent. It answers, handles what it can, takes a proper message for the rest, and sends it to your team.",
    does: [
      {
        icon: "incoming",
        title: "Answers at once",
        body: "As many calls at the same time as your plan allows, so nobody waits for a free line.",
      },
      {
        icon: "book",
        title: "Handles the simple ones",
        body: "Opening hours, order status, bookings: it answers from your documents and your systems.",
      },
      {
        icon: "clipboard",
        title: "Takes a structured message",
        body: "Name, number, reason and urgency, filled into the fields you define and sent to your systems after the call.",
      },
      {
        icon: "alert",
        title: "Escalates what cannot wait",
        body: "When a call is urgent, it transfers to the on-call number you give it.",
      },
    ],
    steps: [
      {
        title: "Decide what it handles",
        body: "Which questions it answers itself, and which ones become a message or a transfer.",
      },
      {
        title: "Define the message",
        body: "The fields your team needs from every call, and where the summary should go.",
      },
      {
        title: "Route the line",
        body: "Forward overflow or after-hours calls to the agent's number from your carrier or PBX.",
      },
    ],
    docs: [
      { label: "Post-call analysis", href: `${GUIDE}/voice-api/agents#analysis` },
      { label: "Webhooks", href: `${GUIDE}/voice-api/webhooks` },
      { label: "Call transfers", href: `${GUIDE}/telephony/transfers` },
      { label: "Knowledge from your documents", href: `${GUIDE}/concepts/corpora` },
    ],
    faq: [
      {
        question: "Does it replace our receptionist?",
        answer:
          "It takes the calls your team cannot: overflow during the day and calls out of hours. Your team gets each message with a summary.",
      },
      {
        question: "How do we receive the messages?",
        answer:
          "Each call's report, with the summary and the fields you defined, is sent to your server by a signed webhook, so it can go to your helpdesk, CRM or inbox.",
      },
      {
        question: "How many calls can it take at once?",
        answer: "As many as your plan's concurrent calls: from 2 on the free plan to 100 and more on Enterprise.",
      },
    ],
  },
  {
    slug: "lead-qualification",
    name: "Lead qualification",
    tagline: "Qualify leads and route the ready ones",
    metaTitle: "AI Lead Qualification by Phone | Omnia Voice",
    description:
      "An AI agent that calls new leads or answers their calls, asks your qualifying questions, scores the call, updates your CRM and puts ready leads through to sales.",
    title: "Qualify every lead while it’s still warm.",
    intro:
      "The agent calls new leads or answers their calls, asks your qualifying questions, records the answers in your CRM and puts the ready ones straight through to sales.",
    does: [
      {
        icon: "checks",
        title: "Asks your questions",
        body: "Budget, timing, team size, whatever your sales team needs, in a conversation rather than a form.",
      },
      {
        icon: "gauge",
        title: "Scores every call",
        body: "The post-call analysis grades the call against your rubric: pass or fail, a score, or a checklist.",
      },
      {
        icon: "database",
        title: "Updates your CRM",
        body: "Answers come back as structured data, and tools write them to your CRM during or after the call.",
      },
      {
        icon: "transfer",
        title: "Hands ready leads to sales",
        body: "A warm transfer puts a ready lead through to a salesperson, with a briefing first.",
      },
    ],
    steps: [
      {
        title: "Write the questions",
        body: "What makes a lead ready, and what the agent should ask to find out.",
      },
      {
        title: "Connect your CRM",
        body: "Through its API or an MCP server, so answers land where your team works.",
      },
      {
        title: "Call new leads",
        body: "As a campaign over a list, or one call from your own code the moment a form is submitted.",
      },
    ],
    docs: [
      { label: "Post-call analysis", href: `${GUIDE}/voice-api/agents#analysis` },
      { label: "Tools", href: `${GUIDE}/voice-api/tools` },
      { label: "Calls", href: `${GUIDE}/voice-api/calls` },
      { label: "Call transfers", href: `${GUIDE}/telephony/transfers` },
    ],
    faq: [
      {
        question: "Can it call a lead right after they fill in a form?",
        answer:
          "Yes. Your code starts an outbound call through the API when the form is submitted, and passes the form's answers to the agent as variables.",
      },
      {
        question: "How is a lead scored?",
        answer:
          "Against a rubric you write: a pass or fail verdict, a score, or a checklist of up to 20 items, worked out from the transcript after the call.",
      },
      {
        question: "Which CRMs does it work with?",
        answer: "Any CRM with an API or an MCP server, through tools you connect.",
      },
    ],
  },
];

export const findUseCase = (slug: string) => useCases.find((u) => u.slug === slug) ?? null;
