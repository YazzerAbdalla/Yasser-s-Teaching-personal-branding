/**
 * @fileoverview RootLayout — master wrapper for multi-page structure.
 * Houses the decorative background, global nav, page outlet / children, footer, and mobile CTA.
 */

import { type ReactNode } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import MobileCTA from "../components/MobileCTA";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

interface RootLayoutProps {
  children?: ReactNode;
}

/**
 * Every class that relies on a `.in` trigger for its reveal transition. This
 * must stay exhaustive: any reveal-gated element not listed here (or not paired
 * with a `.reveal`-family class in its JSX) would render in its hidden state.
 * Single-route static app: the page tree never changes, so the sweep only needs
 * to (re)run when the reduced-motion preference flips.
 */
const REVEAL_SELECTOR = [
  ".reveal",
  ".reveal-blur",
  ".reveal-left",
  ".reveal-right",
  ".stagger",
  ".image-reveal",
  ".tech-line",
  ".who-thread",
  ".phil-stmt",
  ".teach-row",
  ".trial-box",
  ".j-cell",
  ".hero-reveal",
  ".hero-visual",
].join(", ");

/**
 * RootLayout component — standard page shell with animated reveal observer setup.
 */
export default function RootLayout({ children }: RootLayoutProps) {
  // Global reveal sweep: adds `.in` to every reveal-gated element as it enters
  // the viewport (and immediately for anything already above the fold).
  useRevealOnScroll(REVEAL_SELECTOR);

  return (
    <>
      {/* Decorative background grid and gradients */}
      <div className="page-bg" aria-hidden="true" />

      {/* Top sticky navigation bar */}
      <Nav />

      {/* Main page content */}
      <main id="content">{children}</main>

      {/* Global footer */}
      <Footer />

      {/* Sticky mobile CTA */}
      <MobileCTA />
    </>
  );
}
