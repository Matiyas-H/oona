"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { codeExamples } from "@/components/sections/code-section";

const rows = [
  { id: "handoff", index: "Hand over to staff" },
  { id: "transcribe", index: "Report on every call" },
  { id: "code", index: "Build and extend" },
] as const;

type RowId = (typeof rows)[number]["id"];

export function ProductRows() {
  const [active, setActive] = useState<RowId>("handoff");

  // Highlight whichever row crosses the upper third of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as RowId);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    rows.forEach((r) => {
      const el = document.getElementById(r.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="border-b border-[color:var(--ov-line)]">
      <div className="mx-auto max-w-screen-xl border-x border-[color:var(--ov-line)]">
        <h2 className="border-b border-[color:var(--ov-line)] px-5 py-14 font-heading text-[2.25rem] leading-[1.05] tracking-[-0.01em] md:px-10 md:py-20 md:text-[3.5rem]">
          More calls handled.
          <br />
          Less work for your team.
        </h2>

        <div className="md:grid md:grid-cols-[220px_minmax(0,1fr)]">
          <nav
            aria-label="Products"
            className="hidden border-r border-[color:var(--ov-line)] md:block"
          >
            <ul className="sticky top-14 py-6">
              {rows.map((r) => (
                <li key={r.id}>
                  <a
                    href={`#${r.id}`}
                    aria-current={active === r.id ? "true" : undefined}
                    className={`flex items-center gap-3 px-6 py-2.5 text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--ov-accent)] ${
                      active === r.id
                        ? "text-[color:var(--ov-text)]"
                        : "text-[color:var(--ov-muted)] hover:text-[color:var(--ov-text)]"
                    }`}
                  >
                    <span
                      className={`size-2 transition-colors ${
                        active === r.id ? "bg-[color:var(--ov-accent)]" : "bg-[color:var(--ov-line-strong)]"
                      }`}
                    />
                    {r.index}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="divide-y divide-[color:var(--ov-line)]">
            <Row
              id="handoff"
              title="Your team takes only the calls that need a person."
              body="When a caller needs someone, the agent transfers the call. On a warm transfer it briefs your colleague first, so nobody has to explain their problem twice."
              link={{
                label: "Call transfers",
                href: "https://guide.omnia-voice.com",
              }}
              field="green"
            >
              <HandoffVisual />
            </Row>
            <Row
              id="transcribe"
              title="Know what happened on every call."
              body="Every call comes with a transcript, a summary and a verdict on whether it went the way you wanted. The details you ask for are sent to your own systems as each call ends."
              link={{
                label: "Call reports",
                href: "https://guide.omnia-voice.com",
              }}
              field="sage"
            >
              <TranscriptVisual />
            </Row>
            <Row
              id="code"
              title="Your team builds it. Your developers extend it."
              body="Your team sets up agents in the dashboard, no code needed. Your developers can do everything through the API and put agents into your own apps."
              link={{
                label: "API reference",
                href: "https://guide.omnia-voice.com",
              }}
              field="green"
            >
              <CodeVisual />
            </Row>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  id,
  title,
  body,
  link,
  field,
  children,
}: {
  id: RowId;
  title: string;
  body: string;
  link: { label: string; href: string };
  field: "green" | "sage";
  children: React.ReactNode;
}) {
  return (
    <article
      id={id}
      className="grid scroll-mt-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div className="flex flex-col justify-between gap-8 px-5 py-10 md:px-10 md:py-12">
        <div>
          <h3 className="max-w-[16ch] font-heading text-[1.75rem] leading-[1.1] md:text-[2.25rem]">
            {title}
          </h3>
          <p className="mt-5 max-w-[42ch] leading-relaxed text-[color:var(--ov-muted)]">
            {body}
          </p>
        </div>
        <Link
          href={link.href}
          className="self-start border-b border-[color:var(--ov-accent-line)] pb-0.5 text-[15px] text-[color:var(--ov-accent)] transition-colors hover:border-[color:var(--ov-accent)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--ov-accent)]"
        >
          {link.label}
        </Link>
      </div>
      <div
        className={`flex min-h-[340px] items-center justify-center p-6 md:p-10 lg:border-l lg:border-[color:var(--ov-line)] ${
          field === "green" ? "bg-[color:var(--ov-field)]" : "bg-[color:var(--ov-field-alt)]"
        }`}
      >
        <div className="ov-panel w-full max-w-[520px] border border-black/30 bg-[color:var(--ov-ground)] shadow-[8px_8px_0_rgba(0,0,0,0.25)]">
          {children}
        </div>
      </div>
    </article>
  );
}

function PanelHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-[color:var(--ov-line)] px-4 py-2.5 text-[13px] text-[color:var(--ov-muted)]">
      {children}
    </div>
  );
}

const transcript = [
  { t: "00:02", lang: "fi", text: "Hei, soitan tilauksesta numero 4471." },
  { t: "00:06", lang: "en", text: "I'd like to move the delivery to Friday." },
  { t: "00:10", lang: "sv", text: "Kan ni ringa mig tillbaka i eftermiddag?" },
];

function TranscriptVisual() {
  return (
    <>
      <PanelHeader>
        <span>Call report</span>
        <span>Example</span>
      </PanelHeader>
      <ol className="divide-y divide-[color:var(--ov-line)]">
        {transcript.map((line) => (
          <li
            key={line.t}
            className="grid grid-cols-[3rem_2rem_1fr] gap-3 px-4 py-3.5 text-[15px]"
          >
            <span className="tabular-nums text-[color:var(--ov-muted)]">{line.t}</span>
            <span className="text-[color:var(--ov-accent)]">{line.lang}</span>
            <span>{line.text}</span>
          </li>
        ))}
      </ol>
      <dl className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-2 border-t border-[color:var(--ov-line)] px-4 py-3.5 text-[13px]">
        <dt className="text-[color:var(--ov-muted)]">Summary</dt>
        <dd>Delivery of order 4471 moved to Friday. Wants a call back this afternoon.</dd>
        <dt className="text-[color:var(--ov-muted)]">Outcome</dt>
        <dd className="text-[color:var(--ov-accent)]">Resolved</dd>
      </dl>
    </>
  );
}

function HandoffVisual() {
  return (
    <>
      <PanelHeader>
        <span>Transfer to billing</span>
        <span>Example</span>
      </PanelHeader>
      <div className="space-y-3 p-4 text-[15px]">
        <p className="text-[color:var(--ov-muted)]">
          <span className="text-[color:var(--ov-text)]">Caller</span> Can I talk to
          someone about my invoice?
        </p>
        <div className="border border-[color:var(--ov-line)] bg-[color:var(--ov-hover)] px-3 py-2.5 text-[14px]">
          <p className="text-[13px] text-[color:var(--ov-accent)]">
            Briefing for your colleague
          </p>
          <p className="mt-1.5 text-[color:var(--ov-text-soft)]">
            March invoice went to an old address. Caller is verified and
            wants it sent again.
          </p>
        </div>
        <p className="border-t border-[color:var(--ov-line)] pt-3 text-[13px] text-[color:var(--ov-muted)]">
          The caller hears hold music while your colleague is briefed.
        </p>
      </div>
    </>
  );
}

function CodeVisual() {
  // Agents are what this page sells, so their example opens first.
  const [tab, setTab] = useState(
    codeExamples.find((e) => e.id === "voice-agent")?.id ?? codeExamples[0].id,
  );
  const example = codeExamples.find((e) => e.id === tab) ?? codeExamples[0];

  return (
    <>
      <div role="tablist" className="flex border-b border-[color:var(--ov-line)]">
        {codeExamples.map((e) => (
          <button
            key={e.id}
            role="tab"
            aria-selected={tab === e.id}
            onClick={() => setTab(e.id)}
            className={`border-r border-[color:var(--ov-line)] px-4 py-2.5 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)] ${
              tab === e.id
                ? "bg-[color:var(--ov-hover)] text-[color:var(--ov-text)]"
                : "text-[color:var(--ov-muted)] hover:text-[color:var(--ov-text)]"
            }`}
          >
            {e.label}
          </button>
        ))}
      </div>
      <pre className="h-[240px] overflow-auto p-4 text-[13px] leading-relaxed text-[color:var(--ov-text-soft)]">
        <code className="font-mono">{example.code}</code>
      </pre>
    </>
  );
}
