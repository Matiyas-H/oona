"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { useI18n } from "@/lib/i18n/client";
import { useMediaQuery } from "@/lib/use-client-value";

// The FAQ as a stack of cards, swiped away like Tinder: drag or flick the top
// card left or right and the next question comes up; Previous and Next (and
// the arrow keys) do the same without a gesture. Every card is in the page,
// so the stack is as tall as the longest answer and nothing jumps; only the
// top three show. Vertical scrolling still works on top of a card.

export type FaqCard = { id: string; question: string; answer: string };

const THROW = 90; // px of drag that throws the card
const muted = "text-[color:var(--ov-muted)]";

export function FaqStack({ items, index, onIndex }: { items: FaqCard[]; index: number; onIndex: (i: number) => void }) {
  const { t } = useI18n();
  const n = items.length;
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState<-1 | 0 | 1>(0);
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");
  const start = useRef<{ x: number; y: number; id: number } | null>(null);

  const go = useCallback(
    (step: 1 | -1, dir: -1 | 1 = 1) => {
      if (leaving) return;
      if (step === -1 || still) {
        setDx(0);
        onIndex((index + step + n) % n);
        return;
      }
      setLeaving(dir);
      window.setTimeout(() => {
        setLeaving(0);
        setDx(0);
        onIndex((index + 1) % n);
      }, 260);
    },
    [index, leaving, n, onIndex, still],
  );

  const onDown = (e: React.PointerEvent) => {
    if (leaving) return;
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onMove = (e: React.PointerEvent) => {
    const s = start.current;
    if (!s || s.id !== e.pointerId) return;
    const x = e.clientX - s.x;
    // Only claim the gesture once it is clearly sideways, so vertical scroll stays free.
    if (!dragging) {
      if (Math.abs(x) < 8 || Math.abs(x) < Math.abs(e.clientY - s.y)) return;
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    setDx(x);
  };
  const onUp = () => {
    start.current = null;
    if (!dragging) return;
    setDragging(false);
    if (Math.abs(dx) > THROW) go(1, dx < 0 ? -1 : 1);
    else setDx(0);
  };

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1, 1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="grid pb-6 [grid-template-areas:'card']">
        {items.map((f, i) => {
          const depth = (i - index + n) % n;
          const top = depth === 0;
          const shown = depth < 3;
          let transform = `translateY(${depth * 12}px) scale(${1 - depth * 0.04})`;
          if (top) {
            const x = leaving ? leaving * 140 : 0;
            transform = leaving
              ? `translateX(${x}%) rotate(${leaving * 14}deg)`
              : `translateX(${dx}px) rotate(${dx / 18}deg)`;
          }
          return (
            <article
              key={f.id}
              aria-hidden={!top}
              onPointerDown={top ? onDown : undefined}
              onPointerMove={top ? onMove : undefined}
              onPointerUp={top ? onUp : undefined}
              onPointerCancel={top ? onUp : undefined}
              className={`flex flex-col rounded-[4px] border bg-[color:var(--ov-ground)] p-6 [grid-area:card] md:p-10 ${
                top
                  ? "cursor-grab touch-pan-y border-[color:var(--ov-line-strong)] active:cursor-grabbing"
                  : "pointer-events-none border-[color:var(--ov-line)]"
              } ${dragging && top ? "select-none" : ""}`}
              style={{
                transform,
                opacity: shown ? (top && leaving ? 0 : 1) : 0,
                zIndex: n - depth,
                transformOrigin: "50% 100%",
                transition: dragging && top ? "none" : "transform .26s ease, opacity .26s ease",
              }}
            >
              <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${muted}`}>
                {t("Question {number} / {total}", {
                  number: String(i + 1).padStart(2, "0"),
                  total: String(n).padStart(2, "0"),
                })}
              </p>
              <h3 className="mt-5 font-heading text-[1.6rem] leading-[1.15] md:text-[2rem]">{f.question}</h3>
              <p className={`mt-4 max-w-[60ch] text-[16px] leading-relaxed ${muted}`}>{f.answer}</p>
            </article>
          );
        })}
      </div>
      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t("Previous question")}
          className="grid size-11 place-items-center rounded-[2px] border border-[color:var(--ov-line-strong)] transition-colors hover:border-[color:var(--ov-line-stronger)]"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => go(1, 1)}
          className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-[color:var(--ov-btn)] px-5 font-mono text-[12px] uppercase tracking-[0.08em] text-[color:var(--ov-btn-text)] transition-colors hover:bg-[color:var(--ov-btn-hover)]"
        >
          {t("Next question")}
          <ArrowRight className="size-4" />
        </button>
        <p className={`ml-auto hidden text-[13px] sm:block ${muted}`}>{t("Swipe the card, or use the arrows")}</p>
      </div>
    </div>
  );
}
