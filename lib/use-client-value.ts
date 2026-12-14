"use client";

import { useSyncExternalStore } from "react";

// Browser-only values (a cookie, a media query, an attribute set before React
// ran) without the "read it in an effect, then set state" pattern: the server
// renders `serverValue`, and hydration switches to the real value in the same
// pass instead of rendering twice.

const never = () => () => {};

/** A value the browser knows and the server does not, read once per render. */
export function useClientValue<T>(read: () => T, serverValue: T): T {
  return useSyncExternalStore(never, read, () => serverValue);
}

/** Whether a media query matches, kept up to date as it changes. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
