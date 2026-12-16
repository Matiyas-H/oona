"use client";

// Client module because the data below lives in the existing (client) section
// components; a server component importing it would get reference proxies.
import { useEffect, useState } from "react";
import Link from "next/link";

import { plans } from "@/config/plans";
import { msg, rich } from "@/lib/i18n/core";
import { useI18n } from "@/lib/i18n/client";

import { FaqStack } from "./faq-stack";

// The redesign's own copy. The live homepage still reads the shared data in
// components/sections, so nothing here changes the current site.
// Every line below mirrors the Voice API guide (guide.omnia-voice.com/voice-api).
const capabilityList = [
  {
    title: "sections.n50LanguagesFinnishAndSwedish",
    description:
      "sections.agentsUnderstandAndSpeakMore",
  },
  {
    title: "sections.yourSystemsMidCall",
    description:
      "sections.agentsLookUpAndUpdate",
  },
  {
    title: "sections.naturalToTalkTo",
    description:
      "sections.callersCanInterruptAtAny",
  },
  {
    title: "sections.sensitiveDataKeptOutOf",
    description:
      "sections.cardAndIdNumbersAre",
  },
  {
    title: "sections.staysOnTheLine",
    description:
      "sections.ifAnAiModelFails",
  },
  {
    title: "sections.onePricePerMinute",
    description:
      "sections.speechRecognitionLanguageModelAnd",
  },
];


import { frame } from "./frame";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--ov-accent)]";

export function SectionHead({
  title,
  intro,
  as: Heading = "h2",
  children,
}: {
  title: React.ReactNode;
  intro?: string;
  // h1 where the section opens its own page.
  as?: "h1" | "h2";
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 border-b border-[color:var(--ov-line)] px-5 py-14 md:flex-row md:items-end md:justify-between md:px-10 md:py-20">
      <div>
        <Heading className="max-w-[20ch] font-heading text-[2.25rem] leading-[1.05] tracking-[-0.01em] md:text-[3.5rem]">
          {title}
        </Heading>
        {intro && (
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-[color:var(--ov-muted)]">
            {intro}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

/* ----------------------------------------------------------- features ---- */

// id="features" is one of Luna's navigation targets.
export function Capabilities() {
  const { t, localize } = useI18n();
  return (
    <section id="features" className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <SectionHead
          title={t("sections.builtForRealCustomerCalls")}
          intro={t("sections.callersInterruptChangeLanguageAnd")}
        />
        <ul className="grid gap-px bg-[color:var(--ov-line)] sm:grid-cols-2 lg:grid-cols-3">
          {localize(capabilityList).map((c) => (
            <li
              key={c.title}
              className="flex min-h-[220px] flex-col bg-[color:var(--ov-ground)] px-5 py-8 md:px-10"
            >
              <h3 className="font-heading text-2xl">{c.title}</h3>
              <p className="mt-3 max-w-[38ch] flex-1 leading-relaxed text-[color:var(--ov-muted)]">
                {c.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- how it works ---- */

// A real sequence, so the steps are numbered.
const steps = [
  {
    title: "common.describeTheJob",
    body: "sections.tellTheAgentWhatTo",
  },
  {
    title: "common.testIt",
    body: "sections.talkToItInYour",
  },
  {
    title: "sections.goLiveOnYourNumber",
    body: "sections.connectYourExistingPhoneNumber",
  },
  {
    title: "sections.reviewAndImprove",
    body: "sections.readTheReportOfEvery",
  },
];

export function HowItWorks() {
  const { t, localize } = useI18n();
  return (
    <section id="how-it-works" className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <SectionHead
          title={t("sections.liveOnYourPhoneLine")}
          intro={t("sections.yourTeamSetsItUp")}
        />
        <ol className="grid gap-px bg-[color:var(--ov-line)] sm:grid-cols-2 lg:grid-cols-4">
          {localize(steps).map((step, i) => (
            <li key={step.title} className="flex flex-col bg-[color:var(--ov-ground)] px-5 py-8 md:px-10">
              <span className="font-heading text-4xl tabular-nums text-[color:var(--ov-accent)]">
                {i + 1}
              </span>
              <h3 className="mt-6 font-heading text-2xl">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-[color:var(--ov-muted)]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- deployment ---- */

// id="deployment" is one of Luna's navigation targets; the section is now
// about data, since that is what this part of the page answers.
const dataControls = [
  {
    title: "sections.youSetTheRetention",
    description: "sections.keepCallDataAsLong",
  },
  {
    title: "sections.recordingsInYourStorage",
    description: "sections.recordingsCanGoStraightTo",
  },
  {
    title: "sections.sensitiveValuesEncrypted",
    description: "sections.cardAndIdNumbersGiven",
  },
  {
    title: "sections.aDpaWithEveryAccount",
    description: "sections.omniaVoiceOyIsA",
  },
];

export function Deployment() {
  const { t, localize } = useI18n();
  return (
    <section id="deployment" className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <SectionHead
          title={t("sections.yourCallDataOnYour")}
          intro={t("sections.whatIsKeptForHow")}
        />
        <ul className="grid gap-px bg-[color:var(--ov-line)] sm:grid-cols-2 lg:grid-cols-4">
          {localize(dataControls).map((c) => (
            <li key={c.title} className="flex flex-col bg-[color:var(--ov-ground)] px-5 py-8 md:px-10">
              <h3 className="font-heading text-2xl">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-[color:var(--ov-muted)]">{c.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ pricing ---- */

type Period = "monthly" | "yearly";
// Numbers in the page's own format (10 000 in Finnish); words go through t()
// where they are shown.
const fmt = (v: number | string | null, locale: string) =>
  v === null
    ? "—"
    : typeof v === "number"
      ? v.toLocaleString(locale)
      : v === "unlimited"
        ? msg("sections.unlimited")
        : v;

const planColumns = [
  { key: "credits", label: "sections.creditsMo" },
  { key: "voiceMinutes", label: "sections.voiceMin" },
  { key: "sttMinutes", label: "sections.sttMin" },
  { key: "agents", label: "sections.agents" },
  { key: "concurrency", label: "sections.concurrency" },
  { key: "rollover", label: "sections.rollover" },
] as const;

// Same plan data as /pricing and Luna's script, so the three can't disagree.
export function Pricing({ as = "h2" }: { as?: "h1" | "h2" }) {
  const { t, href, lang } = useI18n();
  const locale = lang === "fi" ? "fi-FI" : "en-US";
  const [period, setPeriod] = useState<Period>("monthly");

  const price = (p: (typeof plans)[number]) => {
    const v = period === "monthly" ? p.monthly : p.yearly;
    if (typeof v !== "number") return { amount: t("common.custom"), unit: "" };
    return {
      amount: `$${v.toLocaleString(locale)}`,
      unit: period === "monthly" ? t("sections.mo") : t("sections.yr"),
    };
  };

  return (
    <section id="pricing" className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <SectionHead
          title={t("sections.simpleTransparentPricing")}
          intro={t("sections.startFreeScaleAsYou")}
          as={as}
        >
          <div
            role="group"
            aria-label={t("sections.billingPeriod")}
            className="flex shrink-0 border border-[color:var(--ov-line-strong)]"
          >
            {(["monthly", "yearly"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                aria-pressed={period === p}
                className={`px-5 py-2.5 text-[15px] transition-colors ${focusRing} ${
                  period === p
                    ? "bg-[color:var(--ov-btn)] text-[color:var(--ov-btn-text)]"
                    : "text-[color:var(--ov-muted)] hover:text-[color:var(--ov-text)]"
                }`}
              >
                {p === "monthly" ? t("sections.monthly") : t("sections.yearlySave17")}
              </button>
            ))}
          </div>
        </SectionHead>

        {/* Desktop: full comparison table */}
        <div className="hidden lg:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[color:var(--ov-line)] text-[13px] text-[color:var(--ov-muted)]">
                <th className="py-4 pl-12 pr-4 font-normal">{t("sections.plan")}</th>
                <th className="p-4 font-normal">{t("sections.price")}</th>
                {planColumns.map((c) => (
                  <th key={c.key} className="p-4 font-normal">
                    {t(c.label)}
                  </th>
                ))}
                <th className="pr-12" />
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => {
                const { amount, unit } = price(p);
                return (
                  <tr
                    key={p.name}
                    className={`border-b border-[color:var(--ov-line)] last:border-b-0 ${p.highlighted ? "bg-[color:var(--ov-brand-tint)]" : ""}`}
                  >
                    <td className="py-5 pl-12 pr-4">
                      <div className="flex items-center gap-2 font-heading text-lg">
                        {p.name}
                        {p.highlighted && (
                          <span className="rounded border border-[color:var(--ov-line-strong)] px-1.5 py-0.5 text-[11px] text-[color:var(--ov-muted)] [font-family:var(--font-sans)]">
                            {t("sections.popular")}
                          </span>
                        )}
                      </div>
                      <div className="text-[13px] text-[color:var(--ov-muted)]">
                        {t(p.description)}
                      </div>
                    </td>
                    <td className="px-4 py-5">
                      <span className="font-heading text-2xl tabular-nums">
                        {amount}
                      </span>
                      <span className="text-sm text-[color:var(--ov-muted)]">{unit}</span>
                    </td>
                    {planColumns.map((c) => (
                      <td
                        key={c.key}
                        className="px-4 py-5 tabular-nums text-[color:var(--ov-text-soft)]"
                      >
                        {t(fmt(p[c.key], locale))}
                      </td>
                    ))}
                    <td className="py-5 pl-4 pr-12 text-right">
                      <Link
                        href={href(p.href)}
                        className={`inline-flex h-10 items-center whitespace-nowrap px-4 text-sm transition-colors ${focusRing} ${
                          p.highlighted
                            ? "bg-[color:var(--ov-btn)] font-medium text-[color:var(--ov-btn-text)] hover:bg-[color:var(--ov-btn-hover)]"
                            : "border border-[color:var(--ov-line-strong)] hover:border-[color:var(--ov-line-stronger)]"
                        }`}
                      >
                        {t(p.cta)}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile and tablet: one cell per plan */}
        <ul className="grid gap-px bg-[color:var(--ov-line)] sm:grid-cols-2 lg:hidden">
          {plans.map((p) => {
            const { amount, unit } = price(p);
            return (
              <li
                key={p.name}
                className={`px-5 py-6 ${p.highlighted ? "bg-[color:var(--ov-brand-tint)]" : "bg-[color:var(--ov-ground)]"}`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <div className="font-heading text-xl">{p.name}</div>
                    <div className="text-[13px] text-[color:var(--ov-muted)]">
                      {t(p.description)}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-heading text-2xl tabular-nums">
                      {amount}
                    </span>
                    <span className="text-sm text-[color:var(--ov-muted)]">{unit}</span>
                  </div>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                  {planColumns.map((c) => (
                    <div key={c.key} className="flex justify-between gap-2">
                      <dt className="text-[color:var(--ov-muted)]">{t(c.label)}</dt>
                      <dd className="tabular-nums">{t(fmt(p[c.key], locale))}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={href(p.href)}
                  className={`mt-5 flex h-10 items-center justify-center text-sm ${focusRing} ${
                    p.highlighted
                      ? "bg-[color:var(--ov-btn)] font-medium text-[color:var(--ov-btn-text)]"
                      : "border border-[color:var(--ov-line-strong)]"
                  }`}
                >
                  {t(p.cta)}
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="border-t border-[color:var(--ov-line)] p-5 text-sm text-[color:var(--ov-muted)] md:px-10">
          {rich(
            t("sections.allPlansIncludeEuData"),
            {
              link: (chunk) => (
                <Link
                  href={href("/contact")}
                  className={`text-[color:var(--ov-accent)] underline underline-offset-4 ${focusRing}`}
                >
                  {chunk}
                </Link>
              ),
            },
          )}
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- faq ---- */

type FaqItem = { id: string; question: string; answer: string };

export function Faq({
  items: allItems,
  only,
  title,
  lunaControlled = true,
  stack = false,
}: {
  // Already translated: the page passes localize(data), so the questions are
  // translated on the server and their Finnish is not sent to the browser.
  items: FaqItem[];
  // Show only these question ids (the homepage leaves out what its sections already answer).
  only?: string[];
  // Already translated, when given.
  title?: string;
  // The homepage FAQ is the one Luna opens answers in (see landing-voice-control).
  lunaControlled?: boolean;
  // A swipeable stack of cards (faq-stack.tsx) instead of the accordion.
  stack?: boolean;
}) {
  const { t, href } = useI18n();
  const items = only ? allItems.filter((f) => only.includes(f.id)) : allItems;
  const [openId, setOpenId] = useState<string | null>(null);
  const [card, setCard] = useState(0);

  useEffect(() => {
    if (!lunaControlled) return;
    const onOpen = (e: Event) => {
      const { faqId } = (e as CustomEvent<{ faqId: string }>).detail;
      setOpenId(faqId);
      const at = items.findIndex((f) => f.id === faqId);
      if (at >= 0) setCard(at);
      document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("openFaqItem", onOpen);
    return () => window.removeEventListener("openFaqItem", onOpen);
  }, [lunaControlled, items]);

  return (
    <section
      id={lunaControlled ? "faq" : undefined}
      className="border-b border-[color:var(--ov-line)]"
    >
      <div
        className={`${frame} grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}
      >
        <div className="border-[color:var(--ov-line)] px-5 py-16 max-lg:border-b md:px-10 lg:border-r lg:py-20">
          <h2 className="font-heading text-[2.25rem] leading-[1.05] md:text-[3.5rem]">
            {title ?? t("sections.aiVoiceAgentFaqs")}
          </h2>
          <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-[color:var(--ov-muted)]">
            {rich(t("sections.somethingElseOnYourMind"), {
              link: (chunk) => (
                <Link
                  href={href("/contact")}
                  className={`text-[color:var(--ov-accent)] underline underline-offset-4 ${focusRing}`}
                >
                  {chunk}
                </Link>
              ),
            })}
          </p>
        </div>
        {stack ? (
          <div className="min-w-0 overflow-hidden px-5 py-10 md:px-10 lg:py-16">
            <FaqStack items={items} index={card} onIndex={setCard} />
          </div>
        ) : (
        <ul className="divide-y divide-[color:var(--ov-line)]">
          {items.map((f) => {
            const open = openId === f.id;
            return (
              <li key={f.id}>
                <h3>
                  <button
                    onClick={() => setOpenId(open ? null : f.id)}
                    aria-expanded={open}
                    aria-controls={`faq-${f.id}`}
                    className={`flex w-full items-center justify-between gap-6 px-5 py-6 text-left text-lg transition-colors hover:bg-[color:var(--ov-hover)] md:px-10 ${focusRing}`}
                  >
                    {f.question}
                    <span
                      aria-hidden
                      className={`grid size-6 shrink-0 place-items-center border leading-none transition-colors ${
                        open
                          ? "border-[color:var(--ov-line-stronger)] text-[color:var(--ov-text)]"
                          : "border-[color:var(--ov-line-strong)]"
                      }`}
                    >
                      {open ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${f.id}`}
                  hidden={!open}
                  className="px-5 pb-7 md:px-10"
                >
                  <p className="max-w-[60ch] leading-relaxed text-[color:var(--ov-muted)]">
                    {f.answer}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        )}
      </div>
    </section>
  );
}
