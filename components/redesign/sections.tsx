"use client";

// Client module because the data below lives in the existing (client) section
// components; a server component importing it would get reference proxies.
import { useEffect, useState } from "react";
import Link from "next/link";

import { faqData as liveFaqData } from "@/components/sections/faq-new";
import { plans } from "@/components/sections/pricing-section";

import { FaqStack } from "./faq-stack";

// The redesign's own copy. The live homepage still reads the shared data in
// components/sections, so nothing here changes the current site.
// Every line below mirrors the Voice API guide (guide.omnia-voice.com/voice-api).
const capabilityList = [
  {
    title: "50+ languages, Finnish and Swedish included",
    description:
      "Agents understand and speak more than 50 languages, with particular depth in English and the Nordic languages, and can tell which one the caller is using.",
  },
  {
    title: "Your systems, mid-call",
    description:
      "Agents look up and update orders, bookings and accounts in your own systems during the call.",
  },
  {
    title: "Natural to talk to",
    description:
      "Callers can interrupt at any point. Answers start about a second after they stop speaking, and long silences are handled for you.",
  },
  {
    title: "Sensitive data kept out of transcripts",
    description:
      "Card and ID numbers are taken by keypad or voice, stored encrypted and hidden everywhere else.",
  },
  {
    title: "Stays on the line",
    description:
      "If an AI model fails mid-call, a backup takes over and the conversation carries on.",
  },
  {
    title: "One price per minute",
    description:
      "Speech recognition, language model and voice included, from $0.08 a minute. Calls nobody answers cost nothing.",
  },
];

// The homepage questions. Exported for the page's FAQPage structured data,
// which must match what the page shows.
export const faqData = [
  {
    id: "1",
    question: "Can Omnia Voice handle both inbound and outbound calls?",
    answer:
      "Yes. Agents answer calls to your numbers and make calls, one at a time or as a campaign of up to 1,000 people with retries and calling hours. They also talk to visitors on your website.",
  },
  {
    id: "2",
    question: "Can an agent transfer a call to a person?",
    answer:
      "Yes. Straight through, or warm: the agent briefs your colleague first while the caller hears hold music.",
  },
  {
    id: "3",
    question: "Can it book appointments and look up data during the call?",
    answer:
      "Yes. Agents call your own systems during the conversation, through your APIs or MCP servers, to look up and update orders, bookings and accounts.",
  },
  {
    id: "4",
    question: "Can teams choose their own language model?",
    answer:
      "Yes. Pick the speech recognition, language model and voice for each agent from our catalogue, with up to three backups each. Models under Omnia are included in the price, or you can use your own provider accounts.",
  },
  {
    id: "5",
    question: "Do I build the agent myself, or does Omnia build it for me?",
    answer:
      "Your team can build it in the dashboard without code, and your developers can do everything through the API. If you would rather have help, contact sales and our team will set it up with you.",
  },
  {
    id: "6",
    question: "How much do AI voice agents cost?",
    answer:
      "From $0.08 per minute of talk time, with speech recognition, the AI model and the voice included. Unanswered calls are free, and your phone carrier bills its own minutes. The free plan includes 15 minutes.",
  },
  {
    id: "7",
    question: "Which languages do the agents speak?",
    answer:
      "More than 50, with particular depth in English and the Nordic languages, Finnish and Swedish included. An agent can tell which language the caller is using and pass them to an agent set up for it.",
  },
  {
    id: "8",
    question: "How is our data protected?",
    answer:
      "Every account gets a data processing agreement under the GDPR. You choose how long call data is kept, down to nothing, recordings can go to your own storage, and card and ID numbers are stored encrypted.",
  },
] satisfies typeof liveFaqData;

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
  return (
    <section id="features" className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <SectionHead
          title="Built for real customer calls."
          intro="Callers interrupt, change language and ask for a person. Omnia Voice is built for that, on every plan."
        />
        <ul className="grid gap-px bg-[color:var(--ov-line)] sm:grid-cols-2 lg:grid-cols-3">
          {capabilityList.map((c) => (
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
    title: "Describe the job",
    body: "Tell the agent what to do in the dashboard and pick its voice.",
  },
  {
    title: "Test it",
    body: "Talk to it in your browser and try the awkward cases before a customer does.",
  },
  {
    title: "Go live on your number",
    body: "Connect your existing phone number and choose which calls the agent takes.",
  },
  {
    title: "Review and improve",
    body: "Read the report of every call and adjust the agent where it falls short. Calls in progress are never affected.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <SectionHead
          title="Live on your phone line in four steps."
          intro="Your team sets it up. Developers only step in to connect your own systems."
        />
        <ol className="grid gap-px bg-[color:var(--ov-line)] sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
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
    title: "You set the retention",
    description: "Keep call data as long as you need, or have each conversation removed as soon as the call ends.",
  },
  {
    title: "Recordings in your storage",
    description: "Recordings can go straight to your own cloud storage, with a consent message played first.",
  },
  {
    title: "Sensitive values encrypted",
    description: "Card and ID numbers given during a call are stored encrypted and never shown in transcripts.",
  },
  {
    title: "A DPA with every account",
    description: "Omnia-Voice Oy is a Finnish company. Every account gets a data processing agreement listing who processes what.",
  },
];

export function Deployment() {
  return (
    <section id="deployment" className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <SectionHead
          title="Your call data, on your terms."
          intro="What is kept, for how long, and where recordings go is your decision."
        />
        <ul className="grid gap-px bg-[color:var(--ov-line)] sm:grid-cols-2 lg:grid-cols-4">
          {dataControls.map((c) => (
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
const fmt = (v: number | string | null) =>
  v === null
    ? "—"
    : typeof v === "number"
      ? v.toLocaleString("en-US")
      : v === "unlimited"
        ? "Unlimited"
        : v;

const planColumns = [
  { key: "credits", label: "Credits / mo" },
  { key: "voiceMinutes", label: "Voice min" },
  { key: "sttMinutes", label: "STT min" },
  { key: "agents", label: "Agents" },
  { key: "concurrency", label: "Concurrency" },
  { key: "rollover", label: "Rollover" },
] as const;

// Same plan data as /pricing and Luna's script, so the three can't disagree.
export function Pricing({ as = "h2" }: { as?: "h1" | "h2" }) {
  const [period, setPeriod] = useState<Period>("monthly");

  const price = (p: (typeof plans)[number]) => {
    const v = period === "monthly" ? p.monthly : p.yearly;
    if (typeof v !== "number") return { amount: "Custom", unit: "" };
    return {
      amount: `$${v.toLocaleString("en-US")}`,
      unit: period === "monthly" ? "/mo" : "/yr",
    };
  };

  return (
    <section id="pricing" className="border-b border-[color:var(--ov-line)]">
      <div className={frame}>
        <SectionHead
          title="Simple, transparent pricing."
          intro="Start free, scale as you grow. All plans include the same API and features."
          as={as}
        >
          <div
            role="group"
            aria-label="Billing period"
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
                {p === "monthly" ? "Monthly" : "Yearly, save 17%"}
              </button>
            ))}
          </div>
        </SectionHead>

        {/* Desktop: full comparison table */}
        <div className="hidden lg:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[color:var(--ov-line)] text-[13px] text-[color:var(--ov-muted)]">
                <th className="py-4 pl-12 pr-4 font-normal">Plan</th>
                <th className="p-4 font-normal">Price</th>
                {planColumns.map((c) => (
                  <th key={c.key} className="p-4 font-normal">
                    {c.label}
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
                            Popular
                          </span>
                        )}
                      </div>
                      <div className="text-[13px] text-[color:var(--ov-muted)]">
                        {p.description}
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
                        {fmt(p[c.key])}
                      </td>
                    ))}
                    <td className="py-5 pl-4 pr-12 text-right">
                      <Link
                        href={p.href}
                        className={`inline-flex h-10 items-center whitespace-nowrap px-4 text-sm transition-colors ${focusRing} ${
                          p.highlighted
                            ? "bg-[color:var(--ov-btn)] font-medium text-[color:var(--ov-btn-text)] hover:bg-[color:var(--ov-btn-hover)]"
                            : "border border-[color:var(--ov-line-strong)] hover:border-[color:var(--ov-line-stronger)]"
                        }`}
                      >
                        {p.cta}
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
                      {p.description}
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
                      <dt className="text-[color:var(--ov-muted)]">{c.label}</dt>
                      <dd className="tabular-nums">{fmt(p[c.key])}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={p.href}
                  className={`mt-5 flex h-10 items-center justify-center text-sm ${focusRing} ${
                    p.highlighted
                      ? "bg-[color:var(--ov-btn)] font-medium text-[color:var(--ov-btn-text)]"
                      : "border border-[color:var(--ov-line-strong)]"
                  }`}
                >
                  {p.cta}
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="border-t border-[color:var(--ov-line)] p-5 text-sm text-[color:var(--ov-muted)] md:px-10">
          All plans include EU data residency, API access, and documentation.{" "}
          <Link
            href="/contact"
            className={`text-[color:var(--ov-accent)] underline underline-offset-4 ${focusRing}`}
          >
            Contact us
          </Link>{" "}
          for volume discounts.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- faq ---- */

type FaqItem = { id: string; question: string; answer: string };

export function Faq({
  items: allItems = faqData,
  only,
  title = "AI voice agent FAQs",
  lunaControlled = true,
  stack = false,
}: {
  items?: FaqItem[];
  // Show only these question ids (the homepage leaves out what its sections already answer).
  only?: string[];
  title?: string;
  // The homepage FAQ is the one Luna opens answers in (see landing-voice-control).
  lunaControlled?: boolean;
  // A swipeable stack of cards (faq-stack.tsx) instead of the accordion.
  stack?: boolean;
}) {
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
            {title}
          </h2>
          <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-[color:var(--ov-muted)]">
            Something else on your mind?{" "}
            <Link
              href="/contact"
              className={`text-[color:var(--ov-accent)] underline underline-offset-4 ${focusRing}`}
            >
              Ask us directly
            </Link>
            , or ask Luna at the bottom of the page.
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
