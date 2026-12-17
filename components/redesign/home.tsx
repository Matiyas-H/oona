// The homepage, section for section as in the messaging brief: use cases,
// agent capabilities, customer operations, freedom and compatibility, ways to
// build, conversation intelligence, trust, then the closing call to action. Customer
// operations and freedom are folded into the platform section so nothing is
// said twice. The copy is the
// brief's own. Set after mistral.ai: dark ground, grid lines, plain headings,
// and cards made of an icon, a title and a line of text. No mock-up pictures.
import Link from "next/link";
import {
  AppWindow,
  ArrowUpRight,
  AudioLines,
  BookOpen,
  Bot,
  CalendarCheck,
  ClipboardCheck,
  Database,
  Ear,
  FileText,
  Globe,
  Headphones,
  LayoutDashboard,
  type LucideIcon,
  Megaphone,
  Phone,
  PhoneForwarded,
  Server,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";

import { useCases as useCasePages } from "@/config/use-cases";
import { msg, rich } from "@/lib/i18n/core";
import { getI18n } from "@/lib/i18n/server";

import { frame } from "./frame";
import { clientLogos } from "./logos";
import { CodeTabs, McpConnect } from "./mcp-connect";
import { SwipeRow } from "./swipe-row";

/* ------------------------------------------------------------ shared ---- */

// A short grey label above a heading. Tablet and up only: on a phone the
// heading says enough.
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ov-muted)] md:block">
      {children}
    </p>
  );
}

// Headings once set a phrase on a coloured block; now it is plain text.
export function Mark({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export { btnPrimary, btnSecondary } from "./buttons";
import { btnPrimary, btnSecondary } from "./buttons";

export const REGISTER = "https://dashboard.omnia-voice.com/register";
export const GUIDE = "https://guide.omnia-voice.com";

const h2 = "font-heading text-[2.25rem] leading-[1.1] md:text-[2.75rem]";
const muted = "text-[color:var(--ov-muted)]";

// One card spec for every grid on the page, so padding, icon, title and
// text sit in the same place in every section.
const cell = "bg-[color:var(--ov-ground)] px-5 py-8 md:px-10 md:py-10";
const iconBox =
  "grid size-10 shrink-0 place-items-center rounded-md border border-[color:var(--ov-line)] bg-[color:var(--ov-field)]";
const cardTitle = "text-lg";
const cardBody = `text-[15px] leading-relaxed ${muted}`;
// On a phone a row that swipes sideways, the next card peeking in.
const swipeRow =
  "flex snap-x snap-mandatory gap-px overflow-x-auto bg-[color:var(--ov-line)] [scrollbar-width:none]";
const swipeItem = "w-[78%] shrink-0 snap-start";

// Label, heading and intro: left on a phone, centred from tablet up.
export function Head({
  eyebrow,
  title,
  mobileTitle,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  // A shorter heading for phones, where the full one runs to four lines.
  mobileTitle?: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-[color:var(--ov-line)] px-5 py-14 md:px-10 md:py-20 md:text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={`max-w-[24ch] [text-wrap:balance] md:mx-auto ${h2}`}>
        {mobileTitle ? (
          <>
            {/* One sentence per line on a phone, never split mid-sentence. */}
            <span className="md:hidden">
              {mobileTitle.split(/(?<=\.)\s+/).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
            <span className="hidden md:inline">{title}</span>
          </>
        ) : (
          title
        )}
      </h2>
      {intro && <p className={`mt-6 max-w-[58ch] text-[17px] leading-relaxed [text-wrap:pretty] md:mx-auto ${muted}`}>{intro}</p>}
      {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row md:justify-center">{children}</div>}
    </div>
  );
}

type Card = { icon: LucideIcon; title: string; body: string; note?: string; href?: string };

async function Cards({ items, cols = 3 }: { items: Card[]; cols?: 2 | 3 | 4 }) {
  const { t } = await getI18n();
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    // On a phone a short list (icon beside the text, tight rows) so every
    // item is seen at a glance; from tablet up, a grid of cards.
    <ul className={`grid gap-px bg-[color:var(--ov-line)] ${grid}`}>
      {items.map(({ icon: Icon, title, body, note, href }) => (
        <li
          key={title}
          className={`grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-4 max-md:py-6 md:flex md:flex-col ${cell}`}
        >
          <span className={`row-span-2 ${iconBox}`}>
            <Icon aria-hidden className="size-[18px]" strokeWidth={1.5} />
          </span>
          <h3 className={`${cardTitle} md:mt-6`}>{title}</h3>
          <p className={`mt-1 max-w-[48ch] md:mt-2 ${cardBody}`}>{body}</p>
          {note && <p className="mt-6 text-[14px] text-[color:var(--ov-text-soft)]">{note}</p>}
          {href && (
            <Link
              href={href}
              className="mt-auto inline-flex items-center gap-1 pt-6 text-[15px] text-[color:var(--ov-text-soft)] transition-colors hover:text-[color:var(--ov-text)]"
            >
              {t("home.readInTheGuide")}
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>{children}</div>
    </section>
  );
}

/* ------------------------------------------------------- 02 use cases ---- */

const useCases: Card[] = [
  { icon: Headphones, title: "home.customerService", body: "home.resolveCustomerEnquiriesManageOrders" },
  { icon: TrendingUp, title: "home.sales", body: "home.qualifyLeadsEngageProspectsAnd" },
  { icon: Users, title: "home.contactCenters", body: "home.extendServiceCapacityManageIncoming" },
  { icon: CalendarCheck, title: "home.schedulingAndBooking", body: "home.checkAvailabilityScheduleAppointmentsManage" },
  {
    icon: Megaphone,
    title: "home.customerEngagement",
    body: "home.reachCustomersProactivelyWithPersonalized",
  },
  { icon: AppWindow, title: "home.voiceEnabledProducts", body: "home.bringIntelligentVoiceInteractionsDirectly" },
];

export async function UseCases() {
  const { t, href, localize } = await getI18n();
  return (
    <Section id="use-cases">
      <Head
        eyebrow={t("common.useCases")}
        title={t("home.improveCustomerExperienceDriveGrowth")}
        mobileTitle={t("home.betterServiceMoreSalesLess")}
        intro={t("home.whereTeamsPutVoiceAgents")}
      />
      <Cards items={localize(useCases)} />
      {/* The use-case pages (config/use-cases.ts), one line each. */}
      <nav
        aria-label={t("home.useCasePages")}
        className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[color:var(--ov-line)] px-5 py-6 md:px-10"
      >
        <Link
          href={href("/use-cases")}
          className={`font-mono text-[11px] uppercase tracking-[0.14em] ${muted} transition-colors hover:text-[color:var(--ov-text)]`}
        >
          {t("home.seeItInDetail")}
        </Link>
        {useCasePages.map((u) => (
          <Link
            key={u.slug}
            href={href(`/use-cases/${u.slug}`)}
            className="border-b border-[color:var(--ov-line-strong)] pb-0.5 text-[15px] text-[color:var(--ov-text-soft)] transition-colors hover:border-[color:var(--ov-text)] hover:text-[color:var(--ov-text)]"
          >
            {t(u.name)}
          </Link>
        ))}
      </nav>
    </Section>
  );
}

/* ------------------------------------------------------- hosted MCP ---- */

// The hosted MCP server (mcp.omnia-voice.com), and the loop an assistant runs
// through it. Each step names what the server's tools actually do
// (omnia-voice-mcp README, 1.4.0): search_models/find_voices/validate_agent/
// create_agent, run_agent_tests, list_agent_versions/assign_agent_to_number/
// try_agent, list_calls/get_call_report/get_call_events.
const loop = [
  {
    step: "01",
    title: "home.youDescribeIt",
    body: "common.aReceptionistForOurDental",
  },
  {
    step: "02",
    title: "home.itBuildsIt",
    body: "home.itPicksTheModelsAnd",
  },
  {
    step: "03",
    title: "home.itTestsIt",
    body: "home.itRunsSimulatedCallsAgainst",
  },
  {
    step: "04",
    title: "common.youMakeTheFinalCall",
    body: "home.youTalkToItWhen",
  },
];

export async function BuildInYourEditor() {
  const { t, localize } = await getI18n();
  return (
    <Section id="code">
      <Head
        eyebrow={t("common.buildWithMcp")}
        title={t("home.yourCodingAgentBuildsIt")}
        intro={t("home.describeTheAgentInClaude")}
      />
      <SwipeRow
        as="ol"
        label={t("home.howTheCodingAgentBuilds")}
        wrapperClassName="border-b border-[color:var(--ov-line)]"
        className={`${swipeRow} md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4`}
      >
        {localize(loop).map((s) => (
          <li key={s.step} className={`${swipeItem} md:w-auto ${cell}`}>
            <p className={`font-mono text-[12px] ${muted}`}>{s.step}</p>
            <h3 className={`mt-6 ${cardTitle}`}>{s.title}</h3>
            <p className={`mt-2 ${cardBody}`}>{s.body}</p>
          </li>
        ))}
      </SwipeRow>
      <div className="grid gap-px bg-[color:var(--ov-line)] lg:grid-cols-2">
        <div className={`flex min-w-0 flex-col ${cell}`}>
          <div className="flex gap-2">
            {clientLogos.map(({ name, Icon }) => (
              <span
                key={name}
                title={name}
                className={iconBox}
              >
                <Icon className="size-[18px]" />
              </span>
            ))}
          </div>
          <h3 className={`mt-6 ${cardTitle}`}>{t("home.connectYourCodingAgent")}</h3>
          <p className={`mt-2 ${cardBody}`}>
            {t("home.addOneUrlAndSign")}
          </p>
          <McpConnect className="mt-8" />
        </div>
        <div className={`flex min-w-0 flex-col ${cell}`}>
          <span className={`self-start ${iconBox}`}>
            <Terminal aria-hidden className="size-[18px]" strokeWidth={1.5} />
          </span>
          <h3 className={`mt-6 ${cardTitle}`}>{t("home.orBuildOnTheApi")}</h3>
          <p className={`mt-2 ${cardBody}`}>
            {t("home.restAJavascriptAndReact")}
          </p>
          {/* The code sample is desktop only: nobody copies a curl command
              on a phone, and the links below lead to the same examples. */}
          <div className="mt-8 hidden md:block">
            <CodeTabs />
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {[
              [msg("home.apiReference"), `${GUIDE}/api-reference/introduction`],
              [msg("Web SDK"), `${GUIDE}/voice-sdk/overview`],
              [msg("home.websocket"), `${GUIDE}/voice-sdk/websockets`],
              [msg("common.webhooks"), `${GUIDE}/voice-api/webhooks`],
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="inline-flex items-center gap-1 text-[color:var(--ov-text-soft)] transition-colors hover:text-[color:var(--ov-text)]"
              >
                {t(label)}
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6 border-t border-[color:var(--ov-line)] px-5 py-10 md:items-center md:px-10 md:text-center">
        <p className={`max-w-[60ch] text-[15px] ${muted}`}>
          {t("home.callsAndCampaignsAlwaysWait")}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={REGISTER} className={btnPrimary}>
            {t("common.startBuilding")}
          </Link>
          <Link href={`${GUIDE}/voice-api/build-in-code`} className={btnSecondary}>
            {t("home.readTheGuide")}
          </Link>
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------- 08 trust, deployment, scale ---- */

const trust: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Server, title: "home.deployment", body: "home.cloudDedicatedAndSelfHosted" },
  { icon: Globe, title: "home.dataResidency", body: "home.euAndUsRegionalWorkspaces" },
  { icon: Database, title: "home.dataGovernance", body: "home.configurableRetentionOwnRecordingStorage" },
  { icon: ShieldCheck, title: "home.security", body: "home.workspaceRolesTwoFactorAuthentication" },
];

// The same heading as every other section, then the four points side by side
// (a row that swipes sideways on phones).
export async function Trust() {
  const { t, href, localize } = await getI18n();
  return (
    <Section id="deployment">
      <Head
        eyebrow={t("home.trustDeploymentAndScale")}
        title={t("home.voiceAiThatMeetsYour")}
        intro={t("home.controlOverYourInfrastructureCustomer")}
      >
        <Link href={href("/pricing")} className={btnSecondary}>
          {t("home.seePricing")}
        </Link>
        <Link href={href("/contact")} className={btnSecondary}>
          {t("common.talkToSales")}
        </Link>
      </Head>
      <SwipeRow label={t("home.trustDeploymentAndScale")} className={`${swipeRow} md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4`}>
        {localize(trust).map(({ icon: Icon, title, body }) => (
          <li key={title} className={`flex flex-col ${swipeItem} md:w-auto ${cell}`}>
            <span className={`self-start ${iconBox}`}>
              <Icon aria-hidden className="size-[18px]" strokeWidth={1.5} />
            </span>
            <h3 className={`mt-6 ${cardTitle}`}>{title}</h3>
            <p className={`mt-2 ${cardBody}`}>{body}</p>
          </li>
        ))}
      </SwipeRow>
    </Section>
  );
}

/* ----------------------------------- 09 customer evidence and conversion ---- */

// Omnia Meet, our meeting assistant, runs on the same speech-to-text. It sits
// beside the closing call to action, where the cost estimate was: the
// pricing card already answers "what will it cost". The lines are each in
// their own language on purpose, so only the language names are translated.
const meetLines = [
  { who: "Aino", text: "Aloitetaan pilotin tilanteesta.", lang: msg("home.finnish") },
  { who: "Lauri", text: "Sales starts on Monday.", lang: msg("home.english") },
  { who: "Sofia", text: "Vi behöver kalendern klar först.", lang: msg("home.swedish") },
];

async function MeetCard() {
  const { t } = await getI18n();
  return (
    <a
      href="https://meet.omnia-voice.com"
      className="group block min-w-0 rounded-[2px] border border-[color:var(--ov-line)] bg-[color:var(--ov-ground)] p-2 transition-colors hover:border-[color:var(--ov-line-strong)]"
    >
      <div aria-hidden className="space-y-2 rounded-[2px] bg-[color:var(--ov-field)] p-4 md:p-5">
        {meetLines.map((l) => (
          <div
            key={l.who}
            className="flex items-baseline gap-3 rounded-[2px] border border-[color:var(--ov-line)] bg-[color:var(--ov-ground)] px-3 py-2.5"
          >
            <span className="w-12 shrink-0 text-[13px] font-medium">{l.who}</span>
            <span className="min-w-0 flex-1 text-[14px]">{l.text}</span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-[color:var(--ov-muted)] sm:inline">
              {t(l.lang)}
            </span>
          </div>
        ))}
        <p className="px-1 pt-1 text-[13px] text-[color:var(--ov-muted)]">
          {rich(t("home.actionItemSofiaCalendarSync"), {
            item: (chunk) => <span className="text-[color:var(--ov-text)]">{chunk}</span>,
          })}
        </p>
      </div>
      <div className="px-3 pb-4 pt-5 md:px-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ov-muted)]">
          {t("home.alsoFromOmnia")}
        </p>
        <h3 className="mt-2 flex items-center gap-1.5 text-lg">
          Omnia Meet
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </h3>
        <p className={`mt-1 ${cardBody}`}>
          {t(
            "home.ourSpeechToTextIn",
          )}
        </p>
      </div>
    </a>
  );
}

export async function Evidence() {
  const { t, href } = await getI18n();
  return (
    <>
      <section id="contact" className="border-b border-[color:var(--ov-line)]">
        <div className={`${frame} grid gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center`}>
          <div>
            <h2 className={`max-w-[18ch] [text-wrap:balance] ${h2}`}>{t("home.everyCallAnsweredOnA")}</h2>
            <p className={`mt-6 max-w-[46ch] text-[17px] leading-relaxed ${muted}`}>
              {t("home.plansFrom9AMonth")}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href={REGISTER} className={btnPrimary}>
                {t("common.getStartedForFree")}
              </Link>
              <Link href={href("/contact")} className={btnSecondary}>
                {t("common.talkToSales")}
              </Link>
            </div>
          </div>
          <MeetCard />
        </div>
      </section>
    </>
  );
}
