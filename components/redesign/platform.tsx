import {
  ArrowRightLeft,
  ArrowUpRight,
  CalendarCheck,
  Check,
  Cpu,
  Lock,
  Network,
  PhoneCall,
  Workflow,
  type LucideIcon,
  Package,
  PhoneIncoming,
  PhoneOutgoing,
  UserRound,
} from "lucide-react";

import { rich } from "@/lib/i18n/core";
import { getI18n } from "@/lib/i18n/server";

import { ScrollCards } from "./scroll-cards";
import { Head, Section } from "./home";

// "Everything an agent needs": six capability cards in a row that slides
// sideways as the page scrolls (ScrollCards), each a small focused picture
// with a title and a line. Claims: guide (cold/warm transfers with a briefing, phone menus and
// voicemail, tools, telephony, models and backups, collect a value, campaigns,
// analysis, live listen) and the dashboard's own labels. Amazon Connect and
// Genesys: offered with our team's help (Matt, 2026-12-14). Pictures are our
// own: no keypads or notification cards that echo Retell's.

const muted = "text-[color:var(--ov-muted)]";
const chip =
  "rounded-[2px] border border-[color:var(--ov-line-strong)] bg-[color:var(--ov-ground)] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[color:var(--ov-text-soft)]";

/* ------------------------------------------------------------- visuals ---- */

async function TransferVisual() {
  const { t } = await getI18n();
  return (
    <div className="w-full max-w-xs space-y-2.5 text-[12.5px]">
      <p className={`text-[11px] ${muted}`}>{t("platform.callerOnHoldAgentBriefing")}</p>
      <p className="rounded-xl rounded-bl-sm bg-[color:var(--ov-ground)] px-3.5 py-2.5 leading-relaxed ring-1 ring-[color:var(--ov-line-strong)]">
        {t("platform.adaOrderNw10482She")}
      </p>
      <div className="flex items-center gap-2">
        <span className="h-px flex-1 bg-[color:var(--ov-line-strong)]" />
        <span className="rounded-full bg-[color:var(--ov-btn)] px-3 py-1 text-[11.5px] text-[color:var(--ov-btn-text)]">
          {t("platform.connectedToMaria")}
        </span>
        <span className="h-px flex-1 bg-[color:var(--ov-line-strong)]" />
      </div>
    </div>
  );
}

async function CallsVisual() {
  const { t } = await getI18n();
  const rows: [LucideIcon, string, string, string][] = [
    [PhoneIncoming, t("platform.inbound"), t("platform.orderStatus"), t("platform.answeredResolved")],
    [PhoneIncoming, t("platform.inbound"), t("platform.newBooking"), t("platform.bookedForThursday")],
    [PhoneOutgoing, t("platform.outbound"), t("platform.renewalReminder"), t("platform.phoneMenuExtension214")],
    [PhoneOutgoing, t("platform.outbound"), t("platform.renewalReminder"), t("platform.voicemailRetryAt1410")],
  ];
  return (
    <ul className="w-full max-w-xs divide-y divide-[color:var(--ov-line)] overflow-hidden rounded-xl border border-[color:var(--ov-line-strong)] bg-[color:var(--ov-ground)]">
      {rows.map(([Icon, dir, what, result], i) => (
        <li key={i} className="flex items-center gap-3 px-3.5 py-2.5">
          <Icon className={`size-4 shrink-0 ${muted}`} strokeWidth={1.5} />
          <span className="min-w-0 flex-1">
            <span className="block text-[12.5px]">{what}</span>
            <span className={`block text-[11.5px] leading-snug ${muted}`}>{result}</span>
          </span>
          <span className={`text-[11px] ${muted}`}>{dir}</span>
        </li>
      ))}
    </ul>
  );
}

async function ActionsVisual() {
  const { t } = await getI18n();
  const rows: [LucideIcon, string, string][] = [
    [Package, t("platform.orderSystem"), t("platform.nw10482FoundShipsThursday")],
    [CalendarCheck, t("platform.calendar"), t("platform.thu1430Booked")],
    [UserRound, "CRM", t("platform.contactUpdated")],
  ];
  return (
    <ul className="w-full max-w-xs space-y-2">
      {rows.map(([Icon, system, result]) => (
        <li
          key={system}
          className="flex items-center gap-3 rounded-xl border border-[color:var(--ov-line-strong)] bg-[color:var(--ov-ground)] px-3.5 py-2.5"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[color:var(--ov-line)]">
            <Icon className="size-4" strokeWidth={1.5} />
          </span>
          <span className="min-w-0 flex-1">
            <span className={`block text-[11.5px] ${muted}`}>{system}</span>
            <span className="block text-[12.5px] leading-snug">{result}</span>
          </span>
          <Check className="size-4 shrink-0" />
        </li>
      ))}
    </ul>
  );
}

async function PhoneSystemsVisual() {
  const { t } = await getI18n();
  const rows = [
    ["Twilio", "Telnyx", "Plivo"],
    [t("platform.anySipTrunk"), t("platform.yourPbx")],
    ["Amazon Connect", "Genesys"],
  ];
  return (
    <div className="flex flex-col items-center gap-2">
      {rows.map((r) => (
        <div key={r.join()} className="flex flex-wrap justify-center gap-2">
          {r.map((x) => (
            <span key={x} className={chip}>
              {x}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

// The two voice modes, as the dashboard offers them (Agent > Voice mode,
// 14 Dec 2026): realtime speech-to-speech models, or a cascade of
// speech-to-text, language model and voice. Cascade counts come from the
// guide's supported-models page, rounded down.
async function ModelsVisual() {
  const { t } = await getI18n();
  const modes: { mode: string; how: string; chips: string[] }[] = [
    { mode: t("platform.realtime"), how: t("platform.speechToSpeech"), chips: [t("platform.omniasOwn"), "Gemini Live", "GPT-Live", "GPT Realtime"] },
    { mode: t("platform.cascade"), how: t("platform.sttLlmVoice"), chips: ["25+ STT", "50+ LLM", t("platform.n25Voices"), t("platform.yourOwnKey")] },
  ];
  return (
    <div className="w-full max-w-xs space-y-2">
      {modes.map(({ mode, how, chips }, i) => (
        <div
          key={mode}
          className={`rounded-[2px] border bg-[color:var(--ov-ground)] p-3 ${
            i === 0 ? "border-[color:var(--ov-line-stronger)]" : "border-[color:var(--ov-line-strong)]"
          }`}
        >
          <p className="flex items-baseline justify-between gap-2">
            <span className="text-[14px] font-medium">{mode}</span>
            <span className={`font-mono text-[11px] uppercase tracking-[0.08em] ${muted}`}>{how}</span>
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {chips.map((c, j) => (
              <span
                key={c}
                className={`rounded-[2px] px-1.5 py-0.5 text-[12px] ${
                  i === 0 && j === 0
                    ? "bg-[color:var(--ov-btn)] text-[color:var(--ov-btn-text)]"
                    : "border border-[color:var(--ov-line-strong)]"
                }`}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      ))}
      <p className={`pt-1 text-center text-[11.5px] ${muted}`}>{t("platform.euHostedOptionsSwitchAny")}</p>
    </div>
  );
}

async function MoreVisual() {
  const { t } = await getI18n();
  const items = [
    t("platform.naturalTurnTaking"),
    t("common.outboundCampaigns"),
    t("platform.callAnalysis"),
    t("platform.liveListenAndInstruct"),
    t("platform.websiteWidget"),
    t("platform.speechToText"),
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((x) => (
        <span key={x} className={`${chip} flex items-center gap-2`}>
          <Check className="size-3.5" />
          {x}
        </span>
      ))}
    </div>
  );
}

async function PrivacyVisual() {
  const { t } = await getI18n();
  return (
    <div className="w-full max-w-xs space-y-2.5 text-[12.5px]">
      <p className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm bg-[color:var(--ov-ground)] px-3.5 py-2.5 ring-1 ring-[color:var(--ov-line-strong)]">
        {rich(t("platform.itsAdaCom"), { mask: (chunk) => <span className={muted}>{chunk}</span> })}
      </p>
      <p className={`flex w-fit items-center gap-2 rounded-xl rounded-bl-sm border border-dashed border-[color:var(--ov-line-strong)] px-3.5 py-2.5 ${muted}`}>
        <Lock className="size-3.5" />
        {t("platform.emailCollectedEncryptedNotIn")}
      </p>
    </div>
  );
}

/* --------------------------------------------------------------- cards ---- */

const cards: { title: string; body: string; Icon: LucideIcon; Visual: () => Promise<React.JSX.Element> }[] = [
  {
    title: "platform.everyModelNeverLockedIn",
    body: "platform.realtimeSpeechToSpeechFrom",
    Icon: Cpu,
    Visual: ModelsVisual,
  },
  {
    title: "platform.coldAndWarmTransfers",
    body: "platform.straightThroughOrWithA",
    Icon: ArrowRightLeft,
    Visual: TransferVisual,
  },
  {
    title: "platform.inboundAndOutboundCalls",
    body: "platform.answersEveryCallCallsLists",
    Icon: PhoneCall,
    Visual: CallsVisual,
  },
  {
    title: "platform.actionsDuringTheCall",
    body: "platform.looksUpBooksAndUpdates",
    Icon: Workflow,
    Visual: ActionsVisual,
  },
  {
    title: "platform.anyPhoneSystem",
    body: "platform.theNumbersYouAlreadyHave",
    Icon: Network,
    Visual: PhoneSystemsVisual,
  },
  {
    title: "platform.sensitiveDataKeptOut",
    body: "platform.confirmedEncryptedAndLeftOut",
    Icon: Lock,
    Visual: PrivacyVisual,
  },
];

// The model catalogue, by provider, from the guide's supported-models page
// (14 Dec 2026). "Ready" runs on Omnia with no account of the customer's own;
// the second row needs the customer's own account at that provider.
const MODELS_PAGE = "https://guide.omnia-voice.com/voice-api/supported-models";
const readyProviders = [
  "OpenAI", "Google", "xAI", "Meta", "Deepgram", "Cartesia", "AssemblyAI", "Speechmatics",
  "Inworld", "DeepSeek", "Fish Audio", "Rime", "Gradium", "Moonshot AI", "Z.ai",
];
const ownAccountProviders = [
  "Anthropic", "ElevenLabs", "Azure OpenAI", "Amazon Web Services", "Mistral AI", "Groq",
  "OpenRouter", "NVIDIA", "Perplexity", "Together AI", "Fireworks AI", "Cerebras", "Soniox",
  "Gladia", "Hume", "LMNT", "MiniMax", "Sarvam AI", "Smallest AI", "Resemble AI", "Speechify",
  "Murf", "Neuphonic", "Respeecher", "SambaNova", "Baseten", "Azure AI Speech", "Ollama",
  "Nebius AI Studio", "OVHcloud AI Endpoints", "NAVER CLOVA", "fal", "Palabra", "CAMB.AI",
];

function ProviderRow({ label, names, reverse }: { label: string; names: string[]; reverse?: boolean }) {
  const list = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} data-copy={copy || undefined} className="flex shrink-0">
      {names.map((n) => (
        <li
          key={n}
          className="whitespace-nowrap px-4 font-heading text-[17px] tracking-[-0.01em] md:px-6 md:text-[20px]"
        >
          {n}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="grid gap-3 md:grid-cols-[11rem_minmax(0,1fr)] md:items-center md:gap-6">
      <p className={`px-5 font-mono text-[11px] uppercase tracking-[0.14em] md:px-0 ${muted}`}>{label}</p>
      <div className="ov-marquee-row min-w-0 overflow-hidden" aria-label={label}>
        <div
          className={`ov-marquee flex w-max ${reverse ? "ov-marquee-reverse" : ""}`}
          style={{ "--ov-marquee-time": `${names.length * 3.2}s` } as React.CSSProperties}
        >
          {list(false)}
          {list(true)}
        </div>
      </div>
    </div>
  );
}

async function ModelProviders() {
  const { t } = await getI18n();
  return (
    <div className="border-t border-[color:var(--ov-line)] py-10 md:px-10 md:py-14">
      <div className="mb-8 flex flex-col gap-3 px-5 md:mb-10 md:flex-row md:items-end md:justify-between md:px-0">
        <div>
          <h3 className="text-xl md:text-2xl">{t("platform.n100ModelsFromTheCompanies")}</h3>
          <p className={`mt-2 max-w-[52ch] text-[15px] leading-relaxed ${muted}`}>
            {t(
              "platform.includedInThePriceOr",
            )}
          </p>
        </div>
        <a
          href={MODELS_PAGE}
          className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.08em] underline-offset-4 hover:underline"
        >
          {t("platform.seeEveryModel")}
          <ArrowUpRight aria-hidden className="size-3.5" />
        </a>
      </div>
      <div className="space-y-6">
        <ProviderRow label={t("platform.included")} names={readyProviders} />
        <ProviderRow label={t("common.bringYourOwnKey")} names={ownAccountProviders} reverse />
      </div>
    </div>
  );
}

export async function Platform() {
  const { t, localize } = await getI18n();
  return (
    <Section id="features">
      <Head
        eyebrow={t("platform.contactCenterWorkHandled")}
        title={t("common.everythingAnAgentNeedsOn")}
        intro={t("common.giveYourAgentsTheIntelligence")}
      />
      <ScrollCards
        items={localize(cards).map(({ title, body, Icon, Visual }) => ({
          title,
          body,
          icon: <Icon aria-hidden className="size-[18px]" strokeWidth={1.5} />,
          visual: <Visual />,
        }))}
      />
      <ModelProviders />
      <div className="flex flex-col gap-5 border-t border-[color:var(--ov-line)] px-6 py-8 md:flex-row md:items-center md:px-10">
        <h3 className="shrink-0 text-[17px]">{t("platform.andMore")}</h3>
        <MoreVisual />
      </div>
    </Section>
  );
}
