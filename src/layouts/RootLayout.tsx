/**
 * @fileoverview RootLayout — master wrapper for multi-page structure.
 * Houses the decorative background, global nav, page outlet / children, footer, and mobile CTA.
 */

import { type ReactNode, useEffect } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import MobileCTA from "../components/MobileCTA";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface RootLayoutProps {
  children?: ReactNode;
}

/**
 * RootLayout component — standard page shell with animated reveal observer setup.
 */
export default function RootLayout({ children }: RootLayoutProps) {
  const reduceMotion = usePrefersReducedMotion();

  // Setup intersection observer for .reveal, .reveal-blur, etc.
  // Single-route static app: the page tree never changes, so the observer only
  // needs to (re)run when the reduced-motion preference flips.
  useEffect(() => {
    const revealEls = document.querySelectorAll(
      ".reveal, .reveal-blur, .hero-reveal, .hero-visual, .image-reveal, .tech-line, .who-thread"
    );

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    revealEls.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [reduceMotion]);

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
