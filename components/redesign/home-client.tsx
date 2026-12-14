"use client";

// The two interactive pieces of the homepage: the demo card in the hero (one
// conversation per use case) and the customer operations list, whose open
// item picks the picture beside it.
import { useState } from "react";

/* ------------------------------------------------------- hero demo card */

const personas = [
  {
    id: "service",
    label: "Customer service",
    line: "Order status, changes and invoices",
    shade: "#FA500F",
    chat: [
      { who: "caller", text: "Where's my order? It was due yesterday." },
      { who: "agent", text: "It left the warehouse this morning and arrives Friday." },
    ],
  },
  {
    id: "finnish",
    label: "In Finnish",
    line: "Every caller in their own language",
    shade: "#FF8205",
    chat: [
      { who: "caller", text: "Hei, voinko siirtää aikani ensi viikolle?" },
      { who: "agent", text: "Totta kai. Sopiiko tiistai kello 10?" },
    ],
  },
  {
    id: "bookings",
    label: "Bookings",
    line: "New, moved and cancelled appointments",
    shade: "#FFAF00",
    chat: [
      { who: "caller", text: "Can I move my appointment to next week?" },
      { who: "agent", text: "Tuesday at 10 or Thursday at 2 are free. Which suits you?" },
    ],
  },
  {
    id: "reminders",
    label: "Reminders",
    line: "Calls a whole list for you",
    shade: "#FFD800",
    chat: [
      { who: "agent", text: "I'm calling to confirm your visit tomorrow at 9. Still good?" },
      { who: "caller", text: "Yes, see you then." },
    ],
  },
] as const;

export function HeroDemoCard() {
  const [active, setActive] = useState<(typeof personas)[number]["id"]>(personas[0].id);
  const p = personas.find((x) => x.id === active) ?? personas[0];

  return (
    <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden border border-[color:var(--ov-line)] bg-[color:var(--ov-field)] md:min-h-[540px]">
      {/* pixel texture, as on mistral.ai */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(0,0,0,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.5)_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div role="tablist" aria-label="Example calls" className="relative flex gap-2 p-5">
        {personas.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={active === x.id}
            aria-label={x.label}
            onClick={() => setActive(x.id)}
            className={`grid size-11 grid-cols-2 gap-px border-2 p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1A1A] ${
              active === x.id ? "border-[#1A1A1A]" : "border-transparent opacity-70 hover:opacity-100"
            }`}
            style={{ backgroundColor: "rgba(0,0,0,0.25)" }}
          >
            {[0, 1, 2, 3].map((i) => (
              <span key={i} style={{ backgroundColor: i === 1 ? "#1A1A1A" : x.shade }} />
            ))}
          </button>
        ))}
      </div>

      <div className="relative flex flex-col gap-3 px-5 md:px-10" aria-live="polite">
        {p.chat.map((m) => (
          <p
            key={m.text}
            className={`max-w-[80%] px-4 py-3 text-[15px] leading-snug shadow-[4px_4px_0_rgba(0,0,0,0.25)] ${
              m.who === "agent"
                ? "self-start bg-[color:var(--ov-ground)] text-[color:var(--ov-text)]"
                : "self-end bg-[#1A1A1A] text-[#FFFAF0]"
            }`}
          >
            {m.text}
          </p>
        ))}
      </div>

      <div className="relative m-5 flex flex-col gap-4 bg-[color:var(--ov-ground)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium">{p.label}</p>
          <p className="text-[14px] text-[color:var(--ov-muted)]">{p.line}</p>
        </div>
        <a
          href="#playground"
          className="inline-flex h-11 shrink-0 items-center justify-center bg-[color:var(--ov-btn)] px-5 text-[15px] font-medium text-[color:var(--ov-btn-text)] transition-colors hover:bg-[color:var(--ov-btn-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ov-accent)]"
        >
          Talk to the agent
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------- platform accordion */

const flows = [
  {
    id: "inbound",
    title: "Inbound calls",
    body: "Handle customer demand, route calls and connect customers to the right resources.",
  },
  {
    id: "outbound",
    title: "Outbound campaigns",
    body: "Run personalized outreach with scheduled calls, calling windows, configurable retries and campaign management.",
  },
  {
    id: "handling",
    title: "Advanced call handling",
    body: "Navigate phone menus, detect voicemail, collect keypad input and transfer conversations.",
  },
  {
    id: "live",
    title: "Live call supervision",
    body: "Listen to active conversations, guide agents, provide instructions and intervene when necessary.",
  },
] as const;

type FlowId = (typeof flows)[number]["id"];

export function PlatformAccordion() {
  const [open, setOpen] = useState<FlowId>("inbound");

  return (
    <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <ul className="border-b border-[color:var(--ov-line)] lg:border-b-0 lg:border-r">
        {flows.map((f) => (
          <li key={f.id} className="border-b border-[color:var(--ov-line)] last:border-b-0">
            <button
              aria-expanded={open === f.id}
              onClick={() => setOpen(f.id)}
              className="flex w-full items-center gap-3 p-5 text-left text-lg transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)] md:px-10"
            >
              <span
                aria-hidden
                className={`size-1.5 shrink-0 rounded-full ${open === f.id ? "bg-[color:var(--ov-text)]" : "bg-[color:var(--ov-line-strong)]"}`}
              />
              <span className={open === f.id ? "" : "text-[color:var(--ov-muted)]"}>{f.title}</span>
            </button>
            {open === f.id && (
              <p className="-mt-1 px-5 pb-6 pl-10 leading-relaxed text-[color:var(--ov-muted)] md:pl-[3.75rem] md:pr-10">
                {f.body}
              </p>
            )}
          </li>
        ))}
      </ul>
      <div className="flex min-h-[420px] items-center justify-center bg-[color:var(--ov-field)] p-6 md:p-10">
        <div className="w-full max-w-[460px]">
          {open === "inbound" && <RoutingFlow />}
          {open === "outbound" && <CampaignFlow />}
          {open === "handling" && <HandlingFlow />}
          {open === "live" && <LiveControl />}
        </div>
      </div>
    </div>
  );
}

function Box({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`border border-black/30 bg-[color:var(--ov-ground)] shadow-[6px_6px_0_rgba(0,0,0,0.25)] ${className}`}>
      {children}
    </div>
  );
}

function Line() {
  return <div aria-hidden className="mx-auto h-6 w-px bg-black/40" />;
}

function CampaignFlow() {
  return (
    <div className="text-[14px]">
      <Box className="mx-auto w-fit px-4 py-2">Start · 1,000 contacts</Box>
      <Line />
      <Box>
        <p className="border-b border-[color:var(--ov-line)] px-4 py-2.5 font-medium">Agent: Appointment reminders</p>
        <p className="flex justify-between px-4 py-2 text-[color:var(--ov-muted)]">
          <span>Attempt 1</span>
          <span>Right away</span>
        </p>
        <p className="flex justify-between px-4 py-2 text-[color:var(--ov-muted)]">
          <span>Attempt 2</span>
          <span>Later, within calling hours</span>
        </p>
      </Box>
      <Line />
      <div className="grid grid-cols-2 gap-3">
        <Box className="px-4 py-2.5">
          <p className="text-[color:var(--ov-accent)]">Answered</p>
          <p className="text-[color:var(--ov-muted)]">Outcome reported</p>
        </Box>
        <Box className="px-4 py-2.5">
          <p className="text-[color:var(--ov-accent)]">Voicemail</p>
          <p className="text-[color:var(--ov-muted)]">Message left</p>
        </Box>
      </div>
    </div>
  );
}

function RoutingFlow() {
  return (
    <div className="text-[14px]">
      <Box className="px-4 py-3">
        <p className="text-[color:var(--ov-muted)]">Incoming call</p>
        <p className="tabular-nums">+1 555 0134</p>
      </Box>
      <Line />
      <Box className="px-4 py-3">
        <p className="text-[color:var(--ov-muted)]">Lookup in your CRM</p>
        <p>Existing customer · prefers Swedish</p>
      </Box>
      <Line />
      <Box className="px-4 py-3">
        <p className="text-[color:var(--ov-accent)]">Answered by: Swedish support agent</p>
      </Box>
    </div>
  );
}

function LiveControl() {
  return (
    <Box className="text-[14px]">
      <p className="flex justify-between border-b border-[color:var(--ov-line)] px-4 py-2.5">
        <span>Live call · 02:41</span>
        <span className="text-[color:var(--ov-accent)]">● Listening</span>
      </p>
      <div className="space-y-2 px-4 py-3 text-[color:var(--ov-muted)]">
        <p>
          <span className="text-[color:var(--ov-text)]">Caller</span> I've been waiting for a refund for two weeks.
        </p>
        <p>
          <span className="text-[color:var(--ov-text)]">Agent</span> I'm sorry about that. Let me check.
        </p>
      </div>
      <div className="flex items-center gap-2 border-t border-[color:var(--ov-line)] p-3">
        <span className="flex-1 border border-[color:var(--ov-line-strong)] px-3 py-2 text-[color:var(--ov-muted)]">
          Offer a callback from billing today
        </span>
        <span className="bg-[color:var(--ov-btn)] px-3 py-2 text-[color:var(--ov-btn-text)]">Send to agent</span>
      </div>
    </Box>
  );
}

function HandlingFlow() {
  const steps: [string, string][] = [
    ["Phone menu", "Pressed 2 · Billing"],
    ["Keypad input", "Account number collected"],
    ["Voicemail", "Detected · message left"],
    ["Transfer", "Put through to your team"],
  ];
  return (
    <Box className="text-[14px]">
      <p className="border-b border-[color:var(--ov-line)] px-4 py-2.5 font-medium">Call handling</p>
      {steps.map(([k, v]) => (
        <p key={k} className="flex justify-between gap-4 border-b border-[color:var(--ov-line)] px-4 py-2.5 last:border-0">
          <span className="text-[color:var(--ov-muted)]">{k}</span>
          <span>{v}</span>
        </p>
      ))}
    </Box>
  );
}

export function ResultCard() {
  return (
    <Box className="text-[13px]">
      <p className="flex justify-between border-b border-[color:var(--ov-line)] px-4 py-2.5 text-[color:var(--ov-muted)]">
        <span>To your webhook</span>
        <span className="font-mono">call.analysis_ready</span>
      </p>
      <pre className="overflow-x-auto p-4 font-mono leading-relaxed text-[color:var(--ov-text-soft)]">{`{
  "summary": "Moved delivery of order 4471
              to Monday.",
  "success": true,
  "structured_data": {
    "order_id": "4471",
    "callback_requested": false
  }
}`}</pre>
    </Box>
  );
}
