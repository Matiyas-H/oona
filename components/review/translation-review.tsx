"use client";

import { useEffect, useRef, useState } from "react";

// The translation review tool, on the Finnish pages of staging only (see
// lib/review/enabled.ts). A reviewer turns on review mode, clicks or selects any
// text, and sees the English it came from next to the Finnish, with a box for
// how it should read and why. Suggestions go to /api/review.
//
// The tool finds the text by comparing what was clicked with every Finnish
// string on the site (/api/review/catalog), so the pages need no markup for it.

type Entry = { ref: string; en: string; fi: string };
type Indexed = Entry & { plainFi: string; parts: string[] };
type Suggestion = {
  id: string;
  at: string;
  ref: string | null;
  en: string | null;
  fi: string;
  part?: boolean;
  suggestion: string;
  comment: string;
  name: string;
  page: string;
};
type Picked = { text: string; matches: Indexed[] };

const UI = "data-review-ui";
const NAME_KEY = "ov-review-name";
const INTRO_KEY = "ov-review-intro-seen";

// Text as it reads on the page: without the markup that rich() turns into links
// and bold, and without Markdown, in lower case with single spaces.
function plain(text: string): string {
  return text
    .replace(/<(\w+)>(.*?)<\/\1>/gs, "$2")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/[*_`|]+/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

const readable = (text: string) =>
  text
    .replace(/<(\w+)>(.*?)<\/\1>/gs, "$2")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\*\*/g, "")
    // Lines wrapped inside a paragraph join up; list items keep their lines.
    .replace(/[ \t]*\n[ \t]*(?!\n|\s*(?:[-*+]|\d+\.) )/g, " ")
    .trim();

const hasMarks = (text: string) => /<(\w+)>.*?<\/\1>|\[[^\]]*\]\([^)]*\)|\*\*/s.test(text);

function index(entries: Entry[]): Indexed[] {
  return entries.map((e) => {
    const plainFi = plain(e.fi);
    // "{name}" placeholders are filled in on the page, so match around them.
    return { ...e, plainFi, parts: plainFi.split(/\{\w+\}/).map((p) => p.trim()).filter(Boolean) };
  });
}

function containsInOrder(haystack: string, parts: string[]): boolean {
  let at = 0;
  for (const part of parts) {
    const i = haystack.indexOf(part, at);
    if (i < 0) return false;
    at = i + part.length;
  }
  return true;
}

// The long page this is (its slug), whose passages come first: a short text
// such as "Kyllä" is part of passages on many pages.
const pageSlug = () => window.location.pathname.split("/").filter(Boolean).pop() ?? "";

// The translations that best explain a piece of page text, best first: the
// whole of it, then translations it contains, then ones it is part of.
function findMatches(text: string, entries: Indexed[]): { matches: Indexed[]; score: number } {
  const t = plain(text);
  if (t.length < 2) return { matches: [], score: 0 };
  const here = `/${pageSlug()}.json#`;
  const scored: [number, Indexed][] = [];
  for (const e of entries) {
    const fixed = e.parts.join("").length;
    if (fixed < 2) continue;
    let score = 0;
    if (e.plainFi === t) score = 1000;
    else if (containsInOrder(t, e.parts)) score = (100 * fixed) / t.length;
    else if (t.length >= 3 && e.plainFi.includes(t)) {
      // A piece of a longer text: a table cell or list item of a long page
      // scores low, but still counts, above all on its own page.
      score = Math.max(0.5, (100 * t.length) / e.plainFi.length) * (e.ref.includes(here) ? 20 : 1);
      score = Math.min(score, 59);
    }
    if (score > 0) scored.push([score, e]);
  }
  scored.sort((a, b) => b[0] - a[0]);
  const seen = new Set<string>();
  const matches = scored
    .map(([, e]) => e)
    .filter((e) => (seen.has(e.ref) ? false : (seen.add(e.ref), true)))
    .slice(0, 6);
  return { matches, score: scored[0]?.[0] ?? 0 };
}

// What was clicked: the element's own text, unless a short element around it
// is a whole translation (a link inside a sentence opens the sentence). A cell
// of a table or an item of a list stays itself, as part of a longer passage.
function pickAt(target: Element, entries: Indexed[]): Picked | null {
  let own: Picked | null = null;
  let el: Element | null = target;
  for (let depth = 0; el && depth < 4 && el !== document.body; depth++, el = el.parentElement) {
    const text = (el as HTMLElement).innerText?.trim() ?? "";
    if (!text) continue;
    if (text.length > 400) break;
    const { matches, score } = findMatches(text, entries);
    if (!own) own = { text, matches };
    if (score >= 60) return { text, matches };
    if (el.matches("li, td, th")) break;
  }
  return own;
}

// A table or a list split into its cells or items, which line up one to one
// between the English and the Finnish; null for any other text.
function units(text: string): string[] | null {
  const lines = text.trim().split("\n");
  if (lines.every((l) => l.trim().startsWith("|"))) {
    return lines
      .filter((l) => !/^\s*\|[\s|:-]+\|\s*$/.test(l))
      .flatMap((l) => l.trim().replace(/^\||\|$/g, "").split("|"))
      .map((c) => c.trim());
  }
  if (/^\s*(?:[-*+]|\d+\.)\s/.test(lines[0])) {
    return text
      .trim()
      .split(/\n(?=\s*(?:[-*+]|\d+\.)\s)/)
      .map((item) => item.replace(/^\s*(?:[-*+]|\d+\.)\s+/, "").trim());
  }
  return null;
}

// The English of the cell or item that was picked, when it can be told.
function englishOf(picked: Picked, match: Indexed): string | null {
  const fiUnits = units(match.fi);
  const enUnits = units(match.en);
  if (!fiUnits || !enUnits || fiUnits.length !== enUnits.length) return null;
  const t = plain(picked.text);
  const i = fiUnits.findIndex((u) => plain(u) === t);
  const j = i >= 0 ? i : fiUnits.findIndex((u) => plain(u).includes(t));
  return j >= 0 ? enUnits[j] : null;
}

// True when the picked text is only a piece of the translation it matched.
function isPart(picked: Picked, match: Indexed | null): boolean {
  if (!match) return false;
  const t = plain(picked.text);
  return match.plainFi !== t && match.plainFi.includes(t) && match.plainFi.length > t.length * 1.5;
}

const inUi = (node: EventTarget | null) => node instanceof Element && node.closest(`[${UI}]`) !== null;

function when(iso: string) {
  return new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

export function TranslationReview() {
  const [on, setOn] = useState(false);
  const [entries, setEntries] = useState<Indexed[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [picked, setPicked] = useState<Picked | null>(null);
  const [choice, setChoice] = useState(0);
  const [tab, setTab] = useState<"suggest" | "all">("suggest");
  const [intro, setIntro] = useState(false);

  // Read by the page listeners below, which are attached once per review session.
  const entriesRef = useRef<Indexed[] | null>(null);
  const hovered = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const seen = window.localStorage.getItem(INTRO_KEY);
    if (!seen) {
      const id = window.setTimeout(() => setIntro(true), 800);
      return () => window.clearTimeout(id);
    }
  }, []);

  const loadCatalog = () => {
    if (entriesRef.current) return;
    fetch("/api/review/catalog")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { entries: Entry[] }) => {
        const indexed = index(data.entries);
        entriesRef.current = indexed;
        setEntries(indexed);
      })
      .catch(() => setLoadError(true));
  };

  const start = () => {
    window.localStorage.setItem(INTRO_KEY, "1");
    setIntro(false);
    loadCatalog();
    setOn(true);
  };

  const stop = () => {
    setOn(false);
    setPicked(null);
  };

  useEffect(() => {
    if (!on) return;
    const clearHover = () => {
      hovered.current?.classList.remove("ov-review-hover");
      hovered.current = null;
    };
    const over = (e: MouseEvent) => {
      if (inUi(e.target) || !(e.target instanceof HTMLElement)) return clearHover();
      if (!e.target.innerText?.trim()) return;
      clearHover();
      hovered.current = e.target;
      e.target.classList.add("ov-review-hover");
    };
    const click = (e: MouseEvent) => {
      if (inUi(e.target) || !(e.target instanceof Element)) return;
      // The page's own links and buttons do nothing while reviewing.
      e.preventDefault();
      e.stopPropagation();
      const list = entriesRef.current;
      if (!list) return;
      const selected = window.getSelection()?.toString().trim() ?? "";
      const next =
        selected.length > 1 ? { text: selected, matches: findMatches(selected, list).matches } : pickAt(e.target, list);
      if (!next) return;
      setPicked(next);
      setChoice(0);
      setTab("suggest");
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Escape closes the panel first, then leaves review mode.
      if (document.querySelector("[data-review-panel]")) {
        setPicked(null);
        setTab("suggest");
      } else setOn(false);
    };
    document.addEventListener("mouseover", over, true);
    document.addEventListener("click", click, true);
    document.addEventListener("keydown", key);
    document.documentElement.classList.add("ov-reviewing");
    return () => {
      clearHover();
      document.removeEventListener("mouseover", over, true);
      document.removeEventListener("click", click, true);
      document.removeEventListener("keydown", key);
      document.documentElement.classList.remove("ov-reviewing");
    };
  }, [on]);

  const panelOpen = on && (picked !== null || tab === "all");

  return (
    <div {...{ [UI]: "" }} lang="en" className="text-[#1a1a1a]">
      <style>{`
        .ov-reviewing body, .ov-reviewing body * { cursor: pointer; }
        .ov-review-hover { outline: 2px dashed #e5484d !important; outline-offset: 2px; background: rgba(229,72,77,.06); }
      `}</style>

      {intro && !on ? (
        <div className="fixed bottom-20 left-4 z-[80] max-w-[300px] rounded-lg border border-black/10 bg-white p-4 text-sm leading-snug shadow-xl">
          <p className="font-semibold">Reviewing the Finnish?</p>
          <p className="mt-1 text-black/70">
            Press <b>Review translation</b>, then click any text that reads wrong. You will see the English it came from
            and can write how it should read.
          </p>
          <button
            type="button"
            className="mt-2 text-xs text-black/50 underline"
            onClick={() => {
              window.localStorage.setItem(INTRO_KEY, "1");
              setIntro(false);
            }}
          >
            Got it
          </button>
        </div>
      ) : null}

      <div className="fixed bottom-4 left-4 z-[80] flex items-center gap-2">
        <button
          type="button"
          onClick={on ? stop : start}
          className={`rounded-full px-4 py-2.5 text-sm font-medium shadow-lg transition ${
            on ? "bg-[#e5484d] text-white" : "bg-[#1a1a1a] text-white hover:bg-black"
          }`}
        >
          {on ? "Stop reviewing" : "Review translation"}
        </button>
        {on ? (
          <>
            <span className="hidden rounded-full bg-white px-3 py-2 text-xs shadow-lg sm:inline">
              {loadError ? "Could not load the translations. Reload the page." : entries ? "Click or select any text" : "Loading…"}
            </span>
            <button
              type="button"
              onClick={() => setTab("all")}
              className="rounded-full bg-white px-3 py-2 text-xs shadow-lg hover:bg-black/5"
            >
              All suggestions
            </button>
          </>
        ) : null}
      </div>

      {panelOpen ? (
        <aside data-review-panel="" className="fixed inset-x-0 bottom-0 z-[90] flex max-h-[85vh] flex-col overflow-hidden rounded-t-xl border border-black/10 bg-white shadow-2xl sm:inset-y-4 sm:left-auto sm:right-4 sm:max-h-none sm:w-[440px] sm:rounded-xl">
          <header className="flex items-center gap-1 border-b border-black/10 px-3 py-2 text-sm">
            <TabButton active={tab === "suggest"} onClick={() => setTab("suggest")} disabled={!picked}>
              Suggest a change
            </TabButton>
            <TabButton active={tab === "all"} onClick={() => setTab("all")}>
              All suggestions
            </TabButton>
            <button
              type="button"
              aria-label="Close"
              onClick={() => {
                setPicked(null);
                setTab("suggest");
              }}
              className="ml-auto rounded px-2 py-1 text-black/50 hover:bg-black/5"
            >
              ✕
            </button>
          </header>
          <div className="flex-1 overflow-y-auto p-4">
            {tab === "all" ? (
              <AllSuggestions />
            ) : picked ? (
              <SuggestForm
                key={`${picked.text}|${choice}`}
                picked={picked}
                choice={choice}
                onChoose={setChoice}
                onDone={() => setPicked(null)}
              />
            ) : null}
          </div>
        </aside>
      ) : null}
    </div>
  );
}

function TabButton(props: { active: boolean; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      disabled={props.disabled}
      onClick={props.onClick}
      className={`rounded px-2.5 py-1.5 font-medium disabled:opacity-40 ${
        props.active ? "bg-black/[0.07]" : "text-black/60 hover:bg-black/5"
      }`}
    >
      {props.children}
    </button>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-black/50">{children}</p>;
}

function SuggestForm({
  picked,
  choice,
  onChoose,
  onDone,
}: {
  picked: Picked;
  choice: number;
  onChoose: (i: number) => void;
  onDone: () => void;
}) {
  const match = picked.matches[choice] ?? null;
  const part = isPart(picked, match);
  const enPiece = match && part ? englishOf(picked, match) : null;
  // A piece of a long passage is edited on its own; the reference says where.
  const current = match && !part ? match.fi : picked.text;
  const [suggestion, setSuggestion] = useState(current);
  const [comment, setComment] = useState("");
  const [name, setName] = useState(() =>
    typeof window === "undefined" ? "" : (window.localStorage.getItem(NAME_KEY) ?? ""),
  );
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const unchanged = suggestion.trim() === current.trim();

  const send = async () => {
    setState("sending");
    window.localStorage.setItem(NAME_KEY, name);
    const res = await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ref: match?.ref ?? null,
        en: enPiece ?? match?.en ?? null,
        fi: current,
        part,
        suggestion: unchanged ? "" : suggestion,
        comment,
        name,
        page: window.location.pathname,
      }),
    }).catch(() => null);
    if (res?.ok) return setState("sent");
    const body = (await res?.json().catch(() => null)) as { error?: string } | null;
    setError(body?.error ?? "Could not send it. Try again.");
    setState("error");
  };

  if (state === "sent") {
    return (
      <div className="py-6 text-center">
        <p className="text-lg font-semibold">Thank you, it&apos;s saved.</p>
        <p className="mt-1 text-sm text-black/60">Click any other text to keep going.</p>
        <button type="button" onClick={onDone} className="mt-4 rounded-full bg-[#1a1a1a] px-4 py-2 text-sm text-white">
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-sm">
      {picked.matches.length > 1 ? (
        <div>
          <Label>Not the right text?</Label>
          <select
            value={choice}
            onChange={(e) => onChoose(Number(e.target.value))}
            className="w-full rounded border border-black/15 bg-white px-2 py-1.5 text-xs"
          >
            {picked.matches.map((m, i) => (
              <option key={m.ref} value={i}>
                {readable(m.fi).replace(/\|/g, " ").replace(/:?-{3,}:?/g, "").replace(/\s+/g, " ").trim().slice(0, 90)}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      {match ? (
        <>
          {enPiece ? (
            <div>
              <Label>English (the original)</Label>
              <p className="whitespace-pre-line rounded bg-[#f4f4f2] p-3 leading-relaxed">{readable(enPiece)}</p>
            </div>
          ) : (
            <div>
              <Label>{part ? "English (the whole passage it is part of)" : "English (the original)"}</Label>
              <p className="max-h-60 overflow-y-auto whitespace-pre-line rounded bg-[#f4f4f2] p-3 leading-relaxed">
                {readable(match.en)}
              </p>
            </div>
          )}
          <div>
            <Label>Finnish now</Label>
            <p lang="fi" className="whitespace-pre-line rounded bg-[#f4f4f2] p-3 leading-relaxed">
              {part ? picked.text : readable(match.fi)}
            </p>
          </div>
        </>
      ) : (
        <div>
          <Label>The text you picked</Label>
          <p lang="fi" className="rounded bg-[#f4f4f2] p-3 leading-relaxed">
            {picked.text.slice(0, 1500)}
          </p>
          <p className="mt-1 text-xs text-black/50">
            We couldn&apos;t find the English for this one. Tell us what&apos;s wrong anyway.
          </p>
        </div>
      )}

      <div>
        <Label>How should it read?</Label>
        <textarea
          lang="fi"
          value={suggestion}
          onChange={(e) => setSuggestion(e.target.value)}
          rows={Math.min(10, Math.max(3, Math.ceil(suggestion.length / 50)))}
          className="w-full rounded border border-black/15 p-2.5 leading-relaxed focus:border-black/40 focus:outline-none"
        />
        {match && !part && hasMarks(match.fi) ? (
          <p className="mt-1 text-xs text-black/50">
            Keep marks such as &lt;link&gt;…&lt;/link&gt;, [text](address) and **bold** around the same words: they
            become links and bold text.
          </p>
        ) : null}
      </div>

      <div>
        <Label>Why, or anything else (optional)</Label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={2}
          placeholder="e.g. Sounds like a direct translation; a Finn would say…"
          className="w-full rounded border border-black/15 p-2.5 leading-relaxed focus:border-black/40 focus:outline-none"
        />
      </div>

      <div>
        <Label>Your name (optional, other reviewers see it)</Label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded border border-black/15 px-2.5 py-2 focus:border-black/40 focus:outline-none"
        />
      </div>

      {state === "error" ? <p className="text-xs text-[#e5484d]">{error}</p> : null}

      <button
        type="button"
        onClick={send}
        disabled={state === "sending" || (unchanged && !comment.trim())}
        className="w-full rounded-full bg-[#1a1a1a] px-4 py-2.5 font-medium text-white disabled:opacity-40"
      >
        {state === "sending" ? "Sending…" : "Send suggestion"}
      </button>
      {unchanged && !comment.trim() ? (
        <p className="text-center text-xs text-black/50">Change the Finnish or write a comment to send.</p>
      ) : null}
    </div>
  );
}

function AllSuggestions() {
  const [items, setItems] = useState<Suggestion[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/api/review")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { suggestions: Suggestion[] }) => live && setItems(data.suggestions))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  if (failed) return <p className="text-sm text-[#e5484d]">Could not load the suggestions.</p>;
  if (!items) return <p className="text-sm text-black/50">Loading…</p>;
  if (items.length === 0) return <p className="text-sm text-black/50">No suggestions yet.</p>;

  return (
    <ul className="space-y-4 text-sm">
      {items.map((s) => (
        <li key={s.id} className="border-b border-black/10 pb-4 last:border-0">
          <p className="text-xs text-black/50">
            {s.name || "Someone"} · {when(s.at)} ·{" "}
            <a href={s.page} className="underline">
              {s.page}
            </a>
          </p>
          {s.en && !s.part ? <p className="mt-2 text-black/60">{readable(s.en)}</p> : null}
          <p lang="fi" className={`mt-1 text-black/60 ${s.suggestion ? "line-through decoration-black/30" : ""}`}>
            {readable(s.fi)}
          </p>
          {s.suggestion ? (
            <p lang="fi" className="mt-1 font-medium">
              {s.suggestion}
            </p>
          ) : null}
          {s.comment ? <p className="mt-1 italic text-black/70">“{s.comment}”</p> : null}
        </li>
      ))}
    </ul>
  );
}
