/**
 * @fileoverview Nav — sticky top navigation bar.
 * Handles: scroll shadow, mobile burger menu, theme toggle, lang toggle.
 */

import { useEffect, useRef, useState } from "react";
import { useSite } from "../context/SiteContext";

/** Shared nav links — one source for the desktop bar and the mobile dropdown. */
interface NavLink {
  href: string;
  key: string;
}

const NAV_LINKS: NavLink[] = [
  { href: "#about", key: "nav_about" },
  { href: "#journey", key: "nav_journey" },
  { href: "#teaching", key: "nav_teaching" },
  { href: "#experience", key: "nav_experience" },
];

/**
 * Nav component — mirrors the original .topnav behaviour exactly.
 * Becomes "scrolled" after 10px of page scroll, toggling the glass blur level.
 */
export default function Nav() {
  const { t, lang, toggleLang, theme, toggleTheme } = useSite();

  // Whether the page has scrolled past 10px
  const [scrolled, setScrolled] = useState(false);
  // Whether the mobile dropdown is open
  const [menuOpen, setMenuOpen] = useState(false);
  // Animation trigger class for theme icon swap
  const [themeFlip, setThemeFlip] = useState(false);

  const themeRef = useRef<HTMLButtonElement>(null);

  // Attach scroll listener for nav shadow, throttled to one check per frame.
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        setScrolled(
          (window.scrollY || document.documentElement.scrollTop) > 10
        );
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /** Close the mobile menu whenever any nav link is clicked */
  const closeMenu = () => setMenuOpen(false);

  /** Toggle theme with flip animation */
  const handleThemeToggle = () => {
    setThemeFlip(false);
    // Force reflow so the CSS animation re-triggers
    void themeRef.current?.offsetWidth;
    setThemeFlip(true);
    toggleTheme();
  };

  return (
    <header className={`topnav${scrolled ? " scrolled" : ""}`} data-od-id="topnav">
      <div className="container nav-inner">
        {/* Brand */}
        <a className="brand" href="#top">
          {t("brand")}
          <span className="dot">.</span>
        </a>

        {/* Desktop nav links */}
        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {t(link.key)}
            </a>
          ))}
        </nav>

        {/* Tools: lang, theme, CTA, burger */}
        <div className="nav-tools">
          {/* Language toggle */}
          <button className="lang-btn" onClick={toggleLang} type="button" aria-label="Switch language">
            {lang === "en" ? "العربية" : "EN"}
          </button>

          {/* Theme toggle */}
          <button
            ref={themeRef}
            className={`icon-btn${themeFlip ? " theme-flip" : ""}`}
            onClick={handleThemeToggle}
            type="button"
            aria-label="Toggle dark / light theme"
          >
            {/* Sun icon — shown in light mode */}
            <svg
              className="i-sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              style={{ display: theme === "light" ? "block" : "none" }}
            >
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7" />
            </svg>
            {/* Moon icon — shown in dark mode */}
            <svg
              className="i-moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              style={{ display: theme === "dark" ? "block" : "none" }}
            >
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />
            </svg>
          </button>

          {/* Desktop CTA */}
          <a className="btn btn-primary nav-cta" href="#booking">
            {t("nav_cta")}
          </a>
        </div>

        {/* Burger — mobile only */}
        <button
          className="burger"
          id="burger"
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen ? "true" : "false"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`nav-drop${menuOpen ? " open" : ""}`} id="navDrop">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {t(link.key)}
          </a>
        ))}
        <a href="#booking" onClick={closeMenu}>
          {t("nav_cta")}
        </a>
      </div>
    </header>
  );
}
