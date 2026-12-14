"use client";

import { useEffect, useSyncExternalStore } from "react";

// Dark or Light, in the footer. Dark is the default; a visitor's pick is
// remembered on this device, and ?theme=light picks one from a link. The
// layout's inline script applies a saved pick before the first paint, so a
// Light visitor never sees the dark page flash. Luna can switch it too
// (the "ov-set-theme" event).
export const THEME_KEY = "ov-colour";

// Runs in the page before React: sets data-theme from the link or the saved pick.
export const themeBootScript = `(function(){try{var r=document.currentScript.parentElement;var q=new URLSearchParams(location.search).get("theme");var t=q==="light"||q==="dark"?q:localStorage.getItem("${THEME_KEY}");if(t==="light")r.setAttribute("data-theme","light");}catch(e){}})();`;

type Theme = "dark" | "light";
const themes: { id: Theme; label: string }[] = [
  { id: "dark", label: "Dark" },
  { id: "light", label: "Light" },
];

// The theme lives on .ov-root's data-theme (the boot script may set it before
// React runs), so that attribute is the store and "ov-theme" says it changed.
const THEME_EVENT = "ov-theme";
const readTheme = (): Theme =>
  document.querySelector<HTMLElement>(".ov-root")?.dataset.theme === "light" ? "light" : "dark";
const onThemeChange = (cb: () => void) => {
  window.addEventListener(THEME_EVENT, cb);
  return () => window.removeEventListener(THEME_EVENT, cb);
};

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(onThemeChange, readTheme, (): Theme => "dark");

  useEffect(() => {
    const onSet = (e: Event) => {
      const t = (e as CustomEvent<{ theme: Theme }>).detail?.theme;
      if (t === "dark" || t === "light") apply(t);
    };
    window.addEventListener("ov-set-theme", onSet);
    return () => window.removeEventListener("ov-set-theme", onSet);
  }, []);

  function apply(t: Theme) {
    const root = document.querySelector<HTMLElement>(".ov-root");
    if (root) {
      if (t === "light") root.dataset.theme = "light";
      else delete root.dataset.theme;
    }
    window.localStorage.setItem(THEME_KEY, t);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <div role="radiogroup" aria-label="Colour theme" className="flex items-center gap-3">
      <span>Theme</span>
      <div className="flex rounded-[2px] border border-[color:var(--ov-line-strong)] p-0.5">
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={theme === t.id}
            onClick={() => apply(t.id)}
            className={`rounded-[2px] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
              theme === t.id
                ? "bg-[color:var(--ov-btn)] text-[color:var(--ov-btn-text)]"
                : "text-[color:var(--ov-muted)] hover:text-[color:var(--ov-text)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
