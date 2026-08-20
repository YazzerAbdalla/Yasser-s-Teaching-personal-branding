/**
 * @fileoverview usePrefersReducedMotion — shared hook for the common
 * `prefers-reduced-motion` media query. Returns a reactive boolean and stays
 * in sync if the OS preference changes while the app is open. Replaces the
 * one-off `window.matchMedia(...)` checks previously duplicated across the
 * scroll/animation components (Hero, Journey, Philosophy, Lightbox, RootLayout).
 */

import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** Reactive flag for the user's reduced-motion preference. */
export function usePrefersReducedMotion(): boolean {
  const [reduces, setReduces] = useState(
    () =>
      typeof window !== "undefined" && window.matchMedia
        ? window.matchMedia(QUERY).matches
        : false
  );

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const onChange = () => setReduces(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduces;
}