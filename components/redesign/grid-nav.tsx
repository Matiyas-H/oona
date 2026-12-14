"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ChevronDown } from "lucide-react";

import { marketingConfig } from "@/config/marketing";
import { useCases } from "@/config/use-cases";


const LOGIN_URL = "https://dashboard.omnia-voice.com/login";
const REGISTER_URL = "https://dashboard.omnia-voice.com/register";

// Every nav item is its own bordered cell, so the header reads as the top row
// of the page grid rather than a bar floating over it. Below md the links fold
// into a menu that opens as the next rows of the same grid.
export function GridNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = marketingConfig.mainNav.map((item) => {
    const href = item.href;
    return {
      title: item.title,
      href,
      current: pathname === href || pathname.startsWith(`${href}/`),
    };
  });

  const [useCasesOpen, setUseCasesOpen] = useState(false);
  // In the phone menu the use cases fold under their row; open already when
  // the visitor is on one of them.
  const [mobileUseCasesOpen, setMobileUseCasesOpen] = useState(false);
  const useCasesRef = useRef<HTMLLIElement>(null);
  const onUseCases = pathname === "/use-cases" || pathname.startsWith("/use-cases/");

  // Close on navigation, and on Escape.
  useEffect(() => {
    setMenuOpen(false);
    setUseCasesOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (menuOpen) setMobileUseCasesOpen(onUseCases);
  }, [menuOpen, onUseCases]);
  // The use-cases menu also closes on Escape and on a click outside it.
  useEffect(() => {
    if (!useCasesOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setUseCasesOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!useCasesRef.current?.contains(e.target as Node)) setUseCasesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [useCasesOpen]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--ov-line)] bg-[color:var(--ov-ground-glass)] backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex h-14 max-w-screen-xl border-x border-[color:var(--ov-line)]"
      >
        <Link
          href="/"
          className="flex items-center border-r border-[color:var(--ov-line)] px-5 font-heading text-lg"
        >
          Omnia Voice
        </Link>

        <ul className="hidden md:flex">
          {/* Use cases: a menu of the use-case pages, each with its one-liner.
              Opens on hover with a mouse, and on click or Enter for everyone. */}
          <li
            ref={useCasesRef}
            className="relative flex border-r border-[color:var(--ov-line)]"
            onPointerEnter={(e) => e.pointerType === "mouse" && setUseCasesOpen(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setUseCasesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={useCasesOpen}
              aria-controls="ov-use-cases-menu"
              onClick={() => setUseCasesOpen((o) => !o)}
              className={`flex items-center gap-1.5 px-5 text-[15px] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)] focus-visible:bg-[color:var(--ov-line)] focus-visible:outline-none ${
                onUseCases || useCasesOpen
                  ? "bg-[color:var(--ov-hover)] text-[color:var(--ov-text)]"
                  : "text-[color:var(--ov-text-soft)]"
              } ${onUseCases ? "shadow-[inset_0_-2px_0_var(--ov-accent)]" : ""}`}
            >
              Use cases
              <ChevronDown
                aria-hidden
                className={`size-3.5 transition-transform ${useCasesOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              id="ov-use-cases-menu"
              hidden={!useCasesOpen}
              className="absolute -left-px top-full w-[560px] border border-[color:var(--ov-line)] bg-[color:var(--ov-ground)] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.5)]"
            >
              <ul className="grid grid-cols-2 gap-px bg-[color:var(--ov-line)]">
                {useCases.map((u) => (
                  <li key={u.slug} className="bg-[color:var(--ov-ground)]">
                    <Link
                      href={`/use-cases/${u.slug}`}
                      aria-current={pathname === `/use-cases/${u.slug}` ? "page" : undefined}
                      className="block h-full px-5 py-4 transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:bg-[color:var(--ov-hover)] focus-visible:outline-none"
                    >
                      <span className="block text-[15px] text-[color:var(--ov-text)]">{u.name}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-[color:var(--ov-muted)]">
                        {u.tagline}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/use-cases"
                className="flex items-center justify-between border-t border-[color:var(--ov-line)] px-5 py-3 font-mono text-[12px] uppercase tracking-[0.08em] text-[color:var(--ov-text-soft)] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)]"
              >
                All use cases
                <span aria-hidden>→</span>
              </Link>
            </div>
          </li>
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
            className="hidden items-center border-l border-[color:var(--ov-line)] px-5 text-[15px] text-[color:var(--ov-text-soft)] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)] md:flex"
          >
            Log in
          </Link>
          <Link
            href={REGISTER_URL}
            className="flex items-center border-l border-[color:var(--ov-line)] px-5 text-[15px] text-[color:var(--ov-text)] transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-line-stronger)]"
          >
            Start building
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="ov-mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid w-14 place-items-center border-l border-[color:var(--ov-line)] transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)] md:hidden"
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
        className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-t border-[color:var(--ov-line)] bg-[color:var(--ov-ground)] md:hidden"
      >
        <ul className="divide-y divide-[color:var(--ov-line)] border-x border-[color:var(--ov-line)]">
          {/* Use cases: a row like the others that opens the list beneath it. */}
          <li>
            <button
              type="button"
              aria-expanded={mobileUseCasesOpen}
              aria-controls="ov-mobile-use-cases"
              onClick={() => setMobileUseCasesOpen((o) => !o)}
              className={`flex w-full items-center justify-between px-5 py-4 text-left text-lg transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)] ${
                onUseCases || mobileUseCasesOpen ? "text-[color:var(--ov-text)]" : "text-[color:var(--ov-text-soft)]"
              }`}
            >
              Use cases
              <ChevronDown
                aria-hidden
                className={`size-5 transition-transform ${mobileUseCasesOpen ? "rotate-180" : ""}`}
              />
            </button>
            <ul
              id="ov-mobile-use-cases"
              hidden={!mobileUseCasesOpen}
              className="divide-y divide-[color:var(--ov-line)] border-t border-[color:var(--ov-line)] bg-[color:var(--ov-field)]"
            >
              {useCases.map((u) => {
                const current = pathname === `/use-cases/${u.slug}`;
                return (
                  <li key={u.slug}>
                    <Link
                      href={`/use-cases/${u.slug}`}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between gap-4 py-3 pl-9 pr-5 transition-colors hover:bg-[color:var(--ov-hover)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[color:var(--ov-accent)]"
                    >
                      <span>
                        <span
                          className={`block text-[16px] ${current ? "text-[color:var(--ov-text)]" : "text-[color:var(--ov-text-soft)]"}`}
                        >
                          {u.name}
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-[color:var(--ov-muted)]">
                          {u.tagline}
                        </span>
                      </span>
                      {current && <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-[color:var(--ov-text)]" />}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/use-cases"
                  aria-current={pathname === "/use-cases" ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3 pl-9 pr-5 font-mono text-[12px] uppercase tracking-[0.08em] text-[color:var(--ov-text-soft)] transition-colors hover:bg-[color:var(--ov-hover)] hover:text-[color:var(--ov-text)]"
                >
                  All use cases
                  <span aria-hidden>→</span>
                </Link>
              </li>
            </ul>
          </li>
          {[...links, { title: "Log in", href: LOGIN_URL, current: false }].map((link) => (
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
        </ul>
      </div>
    </header>
  );
}
