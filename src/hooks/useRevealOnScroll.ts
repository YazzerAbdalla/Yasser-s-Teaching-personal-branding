/**
 * @fileoverview useRevealOnScroll — the single shared reveal trigger for the
 * `.in`-class animation system. Accepts a CSS selector string (global sweep,
 * used by RootLayout) or a ref to a single element (component-level use, e.g.
 * the hero portrait). Adds `.in` to an element when it enters the viewport,
 * triggering the CSS transitions defined in index.css (`.reveal.in`,
 * `.image-reveal.in`, `.who-thread.in`, `.tech-line.in`, …).
 *
 * Behaviour:
 * - Elements already inside the viewport on mount get `.in` immediately (they
 *   are above the fold and must not wait for a scroll-based intersection).
 * - Everything else is observed once (triggerOnce) at ~15% visibility.
 * - Under `prefers-reduced-motion` (or when IntersectionObserver is missing)
 *   `.in` is added to every matched element right away so nothing stays hidden.
 */

import { type RefObject, useEffect } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/** Matches the previous RootLayout observer: trigger at 15% visibility. */
const OBSERVER_OPTIONS: IntersectionObserverInit = {
  threshold: 0.15,
  rootMargin: "0px 0px -8% 0px",
};

type RevealTarget<T extends HTMLElement = HTMLElement> =
  | string
  | RefObject<T | null>;

/**
 * Adds the `.in` class to every element matching `target` (a selector string)
 * or to the element referenced by `target` (a ref) as it scrolls into view.
 * Elements already visible at mount are marked immediately.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLElement>(
  target: RevealTarget<T>
): void {
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const elements: HTMLElement[] =
      typeof target === "string"
        ? Array.from(document.querySelectorAll<HTMLElement>(target))
        : target.current
          ? [target.current]
          : [];

    if (elements.length === 0) return;

    // Reduced motion (or no IO support): reveal everything instantly and stop.
    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("in"));
      return;
    }

    // Above-the-fold elements are visible immediately on mount — mark them now
    // instead of waiting for the first (async) intersection callback, so the
    // hero portrait and hero copy never depend on a scroll event to appear.
    const viewportHeight =
      window.innerHeight || document.documentElement.clientHeight;
    const pending = elements.filter((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportHeight && rect.bottom > 0) {
        el.classList.add("in");
        return false;
      }
      return true;
    });

    if (pending.length === 0) return;

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      }
    }, OBSERVER_OPTIONS);

    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [target, reduceMotion]);
}