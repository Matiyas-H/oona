"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { ArrowUpRight, ChevronDown } from "lucide-react";

import { useI18n, useSitePath } from "@/lib/i18n/client";

import { LanguageSwitch } from "./language-switch";

const LOGIN_URL = "https://dashboard.omnia-voice.com/login";
const REGISTER_URL = "https://dashboard.omnia-voice.com/register";

type MenuItem = { name: string; tagline: string; href: string };
type MenuColumn = { heading?: string; items: MenuItem[] };
type Menu = {
  id: string;
  label: string;
  /** The section the menu covers, for "current" and the overview link. */
  base: string;
  overview: string;
  columns: MenuColumn[];
  /** Width of the desktop panel. */
  width: string;
};

// What the menus list, built by the root layout from config/product.ts,
// config/use-cases.ts and config/marketing.ts and already in the page's
// language (hrefs included), so those files stay out of the browser.
export type NavData = {
  product: MenuColumn[];
  useCases: MenuColumn[];
  links: { title: string; href: string }[];
};

const external = (href: string) => href.startsWith("http");

// Every nav item is its own bordered cell, so the header reads as the top row
// of the page grid rather than a bar floating over it. Below md the links fold
// into a menu that opens as the next rows of the same grid.
export function GridNav({ menus: nav }: { menus: NavData }) {
  const { t, href, lang } = useI18n();
  // The full row of links needs about 990px in English and 1,140px in Finnish,
  // whose words are longer; below that the menu button takes over. Written out
  // whole so Tailwind generates both.
  const wide = lang === "fi" ? { show: "xl:flex", hide: "xl:hidden" } : { show: "lg:flex", hide: "lg:hidden" };
  // The current page's URL in this language, like the hrefs in `menus`.
  const pathname = href(useSitePath());
  // Product (Build / Deploy / Monitor) and Use cases: each a nav cell that
  // opens a panel of pages with a one-liner each.
  const menus: Menu[] = [
    {
      id: "product",
      label: t("common.product"),
      base: href("/product"),
      overview: t("gridNav.allOfThePlatform"),
      columns: nav.product,
      width: "w-[820px]",
    },
    {
      id: "use-cases",
      label: t("common.useCases"),
      base: href("/use-cases"),
      overview: t("gridNav.allUseCases"),
      columns: nav.useCases,
      width: "w-[560px]",
    },
  ];
  const [menuOpen, setMenuOpen] = useState(false);
  // The desktop panel that is open, by menu id.
  const [panel, setPanel] = useState<string | null>(null);
  // In the phone menu each group folds under its row; the one the visitor is
  // in is open already.
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const panelRef = useRef<HTMLUListElement>(null);

  const inSection = (base: string) => pathname === base || pathname.startsWith(`${base}/`);
  const currentMenu = menus.find((m) => inSection(m.base))?.id ?? null;

  const links = nav.links.map((item) => ({
    title: item.title,
    href: item.href,
    current: inSection(item.href),
  }));

  // Close on navigation: adjusted while rendering, not in an effect, so the
  // new page never renders with the old menu open.
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setMenuOpen(false);
    setPanel(null);
  }
  // Opening the phone menu unfolds the group the visitor is in.
  const toggleMenu = () => {
    if (!menuOpen) setMobileOpen(currentMenu);
    setMenuOpen(!menuOpen);
  };
  // A desktop panel also closes on Escape and on a click outside the nav.
  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    const onDown = (e: PointerEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [panel]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--ov-line)] bg-[color:var(--ov-ground-glass)] backdrop-blur">
      <nav
        aria-label={t("gridNav.main")}
        className="mx-auto flex h-14 max-w-screen-xl border-x border-[color:var(--ov-line)]"
      >
        <Link
          href={href("/")}
          className="flex items-center whitespace-nowrap border-r border-[color:var(--ov-line)] px-5 font-heading text-lg"
        >
          Omnia Voice
        </Link>

        <ul ref={panelRef} className={`hidden whitespace-nowrap ${wide.show}`}>
          {/* The menus open on hover with a mouse, and on click or Enter for
              everyone. */}
          {menus.map((m) => {
            const open = panel === m.id;
            const current = currentMenu === m.id;
            return (
              <li
                key={m.id}
                className="relative flex border-r border-[color:var(--ov-line)]"
                onPointerEnter={(e) => e.pointerType === "mouse" && setPanel(m.id)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setPanel(null)}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`ov-menu-${m.id}`}
                  onClick={() => setPanel(open ? null : m.id)}
                  className={`flex items-center gap-1.5 px-5 text-[15px] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)] focus-visible:bg-[color:var(--ov-line)] focus-visible:outline-none ${
                    current || open
                      ? "bg-[color:var(--ov-hover)] text-[color:var(--ov-text)]"
                      : "text-[color:var(--ov-text-soft)]"
                  } ${current ? "shadow-[inset_0_-2px_0_var(--ov-accent)]" : ""}`}
                >
                  {m.label}
                  <ChevronDown aria-hidden className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                <div
                  id={`ov-menu-${m.id}`}
                  hidden={!open}
                  className={`absolute -left-px top-full ${m.width} border border-[color:var(--ov-line)] bg-[color:var(--ov-ground)] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.5)]`}
                >
                  <div
                    className="grid gap-px bg-[color:var(--ov-line)]"
                    style={{ gridTemplateColumns: `repeat(${m.columns.length}, minmax(0, 1fr))` }}
                  >
                    {m.columns.map((col, i) => (
                      <div key={col.heading ?? i} className="bg-[color:var(--ov-ground)] py-2">
                        {col.heading && (
                          <p className="px-5 pb-1 pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ov-muted)]">
                            {col.heading}
                          </p>
                        )}
                        <ul>
                          {col.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                aria-current={pathname === item.href ? "page" : undefined}
                                className="block px-5 py-3 transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:bg-[color:var(--ov-hover)] focus-visible:outline-none"
                              >
                                <span className="flex items-center gap-1 text-[15px] text-[color:var(--ov-text)]">
                                  {item.name}
                                  {external(item.href) && (
                                    <ArrowUpRight aria-hidden className="size-3.5 text-[color:var(--ov-muted)]" />
                                  )}
                                </span>
                                <span className="mt-0.5 block text-[13px] leading-snug text-[color:var(--ov-muted)]">
                                  {item.tagline}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={m.base}
                    className="flex items-center justify-between border-t border-[color:var(--ov-line)] px-5 py-3 font-mono text-[12px] uppercase tracking-[0.08em] text-[color:var(--ov-text-soft)] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)]"
                  >
                    {m.overview}
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </li>
            );
          })}
          {links.map((link) => (
            <li key={link.title} className="flex border-r border-[color:var(--ov-line)]">
              <Link
                href={link.href}
                aria-current={link.current ? "page" : undefined}
                className={`flex items-center px-5 text-[15px] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)] focus-visible:bg-[color:var(--ov-line)] focus-visible:outline-none ${
                  link.current
                    ? "bg-[color:var(--ov-hover)] text-[color:var(--ov-text)] shadow-[inset_0_-2px_0_var(--ov-accent)]"
                    : "text-[color:var(--ov-text-soft)]"
                }`}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex">
          <Link
            href={LOGIN_URL}
            className={`hidden items-center whitespace-nowrap border-l border-[color:var(--ov-line)] px-5 text-[15px] text-[color:var(--ov-text-soft)] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)] ${wide.show}`}
          >
            {t("gridNav.logIn")}
          </Link>
          <LanguageSwitch
            compact
            className={`hidden items-center border-l border-[color:var(--ov-line)] px-4 font-mono text-[13px] uppercase tracking-[0.08em] text-[color:var(--ov-text-soft)] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)] ${wide.show}`}
          />
          <Link
            href={REGISTER_URL}
            className="flex items-center whitespace-nowrap border-l border-[color:var(--ov-line)] px-5 text-[15px] text-[color:var(--ov-text)] transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-line-stronger)]"
          >
            {t("common.startBuilding")}
          </Link>
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="ov-mobile-menu"
            aria-label={menuOpen ? t("gridNav.closeMenu") : t("gridNav.openMenu")}
            className={`grid w-14 place-items-center border-l border-[color:var(--ov-line)] transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)] ${wide.hide}`}
          >
            {/* Three bars that fold into a cross. */}
            <span aria-hidden className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-[2px] w-5 bg-[color:var(--ov-text)] transition-transform ${
                  menuOpen ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[5px] h-[2px] w-5 bg-[color:var(--ov-text)] transition-opacity ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[10px] h-[2px] w-5 bg-[color:var(--ov-text)] transition-transform ${
                  menuOpen ? "translate-y-[-5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="ov-mobile-menu"
        hidden={!menuOpen}
        className={`max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-t border-[color:var(--ov-line)] bg-[color:var(--ov-ground)] ${wide.hide}`}
      >
        <ul className="divide-y divide-[color:var(--ov-line)] border-x border-[color:var(--ov-line)]">
          {/* Product and Use cases: rows like the others that open their list
              beneath them. */}
          {menus.map((m) => {
            const open = mobileOpen === m.id;
            return (
              <li key={m.id}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`ov-mobile-${m.id}`}
                  onClick={() => setMobileOpen(open ? null : m.id)}
                  className={`flex w-full items-center justify-between px-5 py-4 text-left text-lg transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)] ${
                    currentMenu === m.id || open ? "text-[color:var(--ov-text)]" : "text-[color:var(--ov-text-soft)]"
                  }`}
                >
                  {m.label}
                  <ChevronDown aria-hidden className={`size-5 transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
                <div
                  id={`ov-mobile-${m.id}`}
                  hidden={!open}
                  className="border-t border-[color:var(--ov-line)] bg-[color:var(--ov-field)]"
                >
                  {m.columns.map((col, i) => (
                    <div key={col.heading ?? i}>
                      {col.heading && (
                        <p className="px-9 pb-1 pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--ov-muted)]">
                          {col.heading}
                        </p>
                      )}
                      <ul className={col.heading ? "" : "divide-y divide-[color:var(--ov-line)]"}>
                        {col.items.map((item) => {
                          const current = pathname === item.href;
                          return (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                aria-current={current ? "page" : undefined}
                                onClick={() => setMenuOpen(false)}
                                className="flex items-center justify-between gap-4 py-3 pl-9 pr-5 transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)]"
                              >
                                <span>
                                  <span
                                    className={`flex items-center gap-1 text-[16px] ${
                                      current ? "text-[color:var(--ov-text)]" : "text-[color:var(--ov-text-soft)]"
                                    }`}
                                  >
                                    {item.name}
                                    {external(item.href) && (
                                      <ArrowUpRight aria-hidden className="size-3.5 text-[color:var(--ov-muted)]" />
                                    )}
                                  </span>
                                  <span className="mt-0.5 block text-[13px] leading-snug text-[color:var(--ov-muted)]">
                                    {item.tagline}
                                  </span>
                                </span>
                                {current && (
                                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-[color:var(--ov-text)]" />
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                  <Link
                    href={m.base}
                    aria-current={pathname === m.base ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border-t border-[color:var(--ov-line)] py-3 pl-9 pr-5 font-mono text-[12px] uppercase tracking-[0.08em] text-[color:var(--ov-text-soft)] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)]"
                  >
                    {m.overview}
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </li>
            );
          })}
          {[...links, { title: t("gridNav.logIn"), href: LOGIN_URL, current: false }].map((link) => (
            <li key={link.title}>
              <Link
                href={link.href}
                aria-current={link.current ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between px-5 py-4 text-lg transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)] ${
                  link.current ? "text-[color:var(--ov-text)]" : "text-[color:var(--ov-text-soft)]"
                }`}
              >
                {link.title}
                {link.current && <span aria-hidden className="size-1.5 rounded-full bg-[color:var(--ov-text)]" />}
              </Link>
            </li>
          ))}
          <li>
            <LanguageSwitch className="flex items-center justify-between px-5 py-4 text-lg text-[color:var(--ov-text-soft)] transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)]" />
          </li>
        </ul>
      </div>
    </header>
  );
}
