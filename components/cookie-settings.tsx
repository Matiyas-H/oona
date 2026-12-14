"use client";

import { useEffect, useState } from "react";

import { btnPrimary, btnSecondary } from "@/components/redesign/buttons";
import { ConsentState, effectiveConsent, setConsent } from "@/lib/consent";
import { deleteAttribution, flushPendingAttribution } from "@/lib/attribution";

/**
 * Live consent control, embedded in the cookie policy.
 *
 * GDPR Article 7(3): withdrawing consent must be as easy as giving it. A banner
 * that can only ever say yes, with the only route back being "clear your
 * browser cookies", does not meet that — so the current answer is shown here
 * and either answer can be changed on the spot.
 */
export function CookieSettings() {
  const [state, setState] = useState<ConsentState | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setState(effectiveConsent());
    setMounted(true);
  }, []);

  // The server cannot know this visitor's answer, so render nothing until the
  // client has read the cookie.
  if (!mounted) return null;

  const choose = (granted: boolean) => {
    setConsent(granted ? "granted" : "denied");
    if (granted) flushPendingAttribution();
    else deleteAttribution();
    setState(granted ? "granted" : "denied");
  };

  // effectiveConsent() always resolves, so this reflects what is actually
  // happening rather than only what was explicitly clicked — which matters
  // outside the EEA, where the cookie is on unless someone turns it off here.
  const label =
    state === "granted"
      ? "Analytics cookie: on. We can see which campaign brought you here."
      : "Analytics cookie: off. Nothing but sign-in and security cookies are stored.";

  // Drawn in the site's colours (theme.ts): it sits on /cookies, which follows
  // the visitor's Dark or Light choice. The current setting is the filled one.
  const option = (on: boolean) => {
    const current = (state === "granted") === on;
    return `${current ? btnPrimary : btnSecondary} h-9 px-4`;
  };

  return (
    <div className="not-prose my-6 rounded-[2px] border border-[color:var(--ov-line-strong)] bg-[color:var(--ov-field)] p-5">
      <p className="text-sm font-medium text-[color:var(--ov-text)]">Your current setting</p>
      <p className="mt-1 text-sm text-[color:var(--ov-muted)]">{label}</p>
      <div role="radiogroup" aria-label="Analytics cookie" className="mt-4 flex gap-2">
        <button
          type="button"
          role="radio"
          aria-checked={state !== "granted"}
          onClick={() => choose(false)}
          disabled={state === "denied"}
          className={`${option(false)} disabled:opacity-100`}
        >
          Off
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={state === "granted"}
          onClick={() => choose(true)}
          disabled={state === "granted"}
          className={`${option(true)} disabled:opacity-100`}
        >
          On
        </button>
      </div>
    </div>
  );
}
