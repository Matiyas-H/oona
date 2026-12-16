"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { useI18n } from "@/lib/i18n/client";

// A row of cards that swipes sideways on a phone, with arrow buttons under it
// so people can see there is more and step through without a gesture. From
// tablet up the same list lays out as a grid (pass the grid classes) and the
// arrows go away.

const btn =
  "grid size-10 place-items-center rounded-[2px] border border-[color:var(--ov-line-strong)] bg-[color:var(--ov-ground)] transition-colors hover:border-[color:var(--ov-line-stronger)] disabled:opacity-35";

export function SwipeRow({
  as: Tag = "ul",
  className = "",
  wrapperClassName = "",
  label,
  children,
}: {
  as?: "ul" | "ol";
  className?: string;
  wrapperClassName?: string;
  label: string;
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  const row = useRef<HTMLUListElement & HTMLOListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = row.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = row.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  // One card at a time: the width of the first card plus the 1px gap.
  const step = (dir: 1 | -1) => {
    const el = row.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 1), behavior: "smooth" });
  };

  return (
    <div className={wrapperClassName}>
      <Tag ref={row} aria-label={label} className={className}>
        {children}
      </Tag>
      <div className="flex items-center justify-end gap-2 border-t border-[color:var(--ov-line)] px-5 py-3 md:hidden">
        <button type="button" onClick={() => step(-1)} disabled={atStart} aria-label={t("swipeRow.previous")} className={btn}>
          <ArrowLeft className="size-4" />
        </button>
        <button type="button" onClick={() => step(1)} disabled={atEnd} aria-label={t("swipeRow.next")} className={btn}>
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
