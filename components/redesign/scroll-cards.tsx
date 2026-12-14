"use client";

import { useEffect, useRef, useState } from "react";

// The capability cards. On a desktop, one row that moves with the page: the
// row stays pinned while scrolling down slides it sideways, so every card
// passes through view before the page moves on. On a phone, a compact list
// (icon, title, one line; the pictures are desktop only), read straight down:
// pinning there would hold the page for many swipes. Anyone
// who asked for reduced motion gets the desktop row as an ordinary sideways
// scroll.

export type ScrollCard = { title: string; body: string; icon: React.ReactNode; visual: React.ReactNode };

const NAV = 56; // the sticky nav's height (grid-nav, h-14)
const muted = "text-[color:var(--ov-muted)]";

export function ScrollCards({ items }: { items: ScrollCard[] }) {
  const outer = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const pinned = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  // The row sticks at its own height, centred in the screen below the nav,
  // so there is no screen-tall empty band before or after it.
  const [rowH, setRowH] = useState(0);
  const [pinTop, setPinTop] = useState(NAV);
  const [progress, setProgress] = useState(0);
  const [still, setStill] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const pin = desktop && !still;

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // How far the row has to travel (its full width less what is visible),
  // how tall it is, and where it sticks.
  useEffect(() => {
    const measure = () => {
      if (!viewport.current || !track.current || !pinned.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - viewport.current.clientWidth));
      const h = pinned.current.offsetHeight;
      setRowH(h);
      setPinTop(Math.max(NAV, Math.round((window.innerHeight + NAV - h) / 2)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    if (track.current) ro.observe(track.current);
    if (pinned.current) ro.observe(pinned.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Vertical scroll through the pinned stretch becomes the row's offset.
  useEffect(() => {
    if (!pin) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = outer.current;
        if (!el) return;
        const span = el.offsetHeight - rowH;
        const p = span > 0 ? (pinTop - el.getBoundingClientRect().top) / span : 0;
        setProgress(Math.min(1, Math.max(0, p)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pin, distance, rowH, pinTop]);

  // Which card the row is on: the first at the start, the last only at the end.
  const shown = Math.round(progress * (items.length - 1)) + 1;

  return (
    <div
      ref={outer}
      // The pinned stretch is the row's height plus its travel, so one pixel
      // scrolled down moves the row one pixel left.
      style={pin && rowH ? { height: rowH + distance } : undefined}
    >
      <div ref={pinned} className={pin ? "sticky overflow-hidden" : ""} style={pin ? { top: pinTop } : undefined}>
        <div ref={viewport} className={pin ? "overflow-hidden" : "md:overflow-x-auto"}>
          <ul
            ref={track}
            className="grid gap-px bg-[color:var(--ov-line)] md:flex md:w-max md:gap-4 md:bg-transparent md:px-10 md:py-6 md:will-change-transform"
            style={pin ? { transform: `translate3d(${-progress * distance}px, 0, 0)` } : undefined}
          >
            {items.map(({ title, body, icon, visual }) => (
              <li
                key={title}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 border-[color:var(--ov-line)] bg-[color:var(--ov-ground)] px-5 py-6 md:flex md:w-[26rem] md:shrink-0 md:flex-col md:rounded-[2px] md:border md:p-0"
              >
                <span className="row-span-2 grid size-10 shrink-0 place-items-center rounded-md border border-[color:var(--ov-line)] bg-[color:var(--ov-field)] md:hidden">
                  {icon}
                </span>
                <div
                  aria-hidden
                  className="m-2 mb-0 hidden h-72 items-center justify-center overflow-hidden rounded-[2px] bg-[color:var(--ov-field)] px-4 md:flex"
                >
                  {visual}
                </div>
                <div className="md:px-6 md:pb-6 md:pt-5">
                  <h3 className="text-lg md:text-[17px]">{title}</h3>
                  <p className={`mt-1 text-[15px] leading-relaxed md:mt-2 md:text-[14.5px] ${muted}`}>{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {pin && (
          <div aria-hidden className="flex items-center gap-4 px-5 md:px-10">
            <span className={`font-mono text-[11px] tabular-nums ${muted}`}>
              {String(shown).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <span className="h-px flex-1 bg-[color:var(--ov-line)]">
              <span
                className="block h-px origin-left bg-[color:var(--ov-text)]"
                style={{ transform: `scaleX(${progress})` }}
              />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
