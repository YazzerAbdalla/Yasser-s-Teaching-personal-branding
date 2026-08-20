/**
 * @fileoverview Hero section — "The Journey Canvas": an editorial composition
 * built around Yasser's portrait presented as a technical plate. A bold
 * trajectory line (student → engineer → instructor) arcs behind the portrait
 * and flows out of the hero into the About section, handing the scroll off to
 * the body. An animated aurora field (daylight / midnight engineering)
 * continues the section into the next one. On scroll the layers drift at
 * different speeds, and a comet node travels the trajectory line.
 */

import { useEffect, useRef } from "react";
import { useSite } from "../../context/SiteContext";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import ExpandableImage from "../../components/ExpandableImage";

/**
 * Hero component.
 */
export default function Hero() {
  const { t } = useSite();
  const visualRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  // The portrait sits above the fold, so it must be revealed on mount — the
  // global sweep in RootLayout covers it too, but this ref-bound hook
  // guarantees `.in` is applied immediately (never gated on a scroll event).
  useRevealOnScroll(imgRef);

  // Layered parallax: the portrait, the journey line, and the horizon glow move
  // at different speeds so the hero hands off to the body with a sense of depth.
  useEffect(() => {
    if (reduceMotion) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const visual = visualRef.current;
          if (!visual) return;
          const y = window.scrollY;

          const frame = visual.querySelector<HTMLElement>(".portrait-frame");
          if (frame) {
            const tMax = Math.min(y * 0.16, 72);
            frame.style.transform = y > 0 ? `translateY(${tMax}px)` : "";
          }

          const hero = visual.closest<HTMLElement>(".hero-sec");
          if (!hero) return;
          const line = hero.querySelector<SVGElement>(".hero-line");
          const sky = hero.querySelector<HTMLElement>(".hero-aurora");
          const lineY = Math.min(y * 0.06, 28);
          const skyY = Math.min(y * 0.1, 40);
          // keep the RTL mirror (set in CSS) when the inline parallax applies
          const rtl = document.documentElement.dir === "rtl";
          if (line) {
            line.style.transform =
              y > 0 ? `translateY(${lineY}px)${rtl ? " scaleX(-1)" : ""}` : "";
          }
          if (sky) {
            sky.style.transform = y > 0 ? `translateY(${skyY}px)` : "";
          }
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduceMotion]);

  return (
    <section className="hero-sec" data-od-id="hero" id="top">
      {/* animated aurora field — daylight in light mode, midnight engineering
          in dark. Soft OKLCH ribbons drift slowly and bleed down into the
          About section for a continuous sky (pure CSS, no animation lib). */}
      <div className="hero-aurora" aria-hidden="true">
        <i className="aurora-ribbon ribbon-a" />
        <i className="aurora-ribbon ribbon-b" />
        <i className="aurora-ribbon ribbon-c" />
        <i className="hero-horizon-glow" />
      </div>

      {/* signature trajectory line — arcs behind the portrait and flows out of
          the hero into the body; mirrored in RTL so it always exits the
          portrait side. Nodes mark the journey: student → engineer → instructor. */}
      <svg
        className="hero-line"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="jlineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--accent-2)" />
            <stop offset="1" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
        <path
          className="hero-line-path"
          d="M 1180 96 C 840 240, 470 470, 150 904"
        />
        <circle className="hero-line-node" cx="1180" cy="96" r="4.5" />
        <circle className="hero-line-node dot-2" cx="824" cy="242" r="3" />
        <circle className="hero-line-node dot-3" cx="468" cy="492" r="3" />
        {/* comet — a bright node that travels the trajectory, journey in motion */}
        <circle className="hero-line-comet" r="5" />
      </svg>

      <div className="bg-grid" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-overline hero-reveal">
            <span className="pill">
              <i className="pill-dot" aria-hidden="true" />
              {t("hero_eyebrow")}
            </span>
          </div>
          <h1 className="hero-h1">
            <span className="hero-h1-mask">
              <span className="hero-h1-line">{t("hero_h1a")}</span>
            </span>
            <span className="hero-h1-mask">
              <span className="hero-h1-line grad gradient-text">
                {t("hero_h1b")}
              </span>
            </span>
          </h1>
          <p className="hero-lead hero-reveal">{t("hero_lead")}</p>
          <div className="hero-cta hero-reveal">
            <a className="btn btn-primary btn-lg" href="#booking">
              {t("hero_cta")}
            </a>
            <a className="hero-link" href="#journey">
              {t("hero_secondary")}
              <span className="arrow" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
          <div className="hero-arc hero-reveal" aria-hidden="true">
            <b>{t("arc_student")}</b>
            <i />
            <b>{t("arc_engineer")}</b>
            <i />
            <b>{t("arc_instructor")}</b>
          </div>
        </div>

        <div className="hero-visual" ref={visualRef}>
          <div className="portrait-frame">
            {/* offset technical rail — frames the plate like an engineering drawing */}
            <div className="portrait-rail" aria-hidden="true" />
            <div className="portrait-glow" aria-hidden="true" />
            {/* coordinate tick — geo/technical accent */}
            <span className="hero-coord mono" aria-hidden="true">
              {t("hero_coord")}
            </span>
            <div className="hero-ph">
              <ExpandableImage
                imgRef={imgRef}
                imgClassName="hero-image-motion image-reveal"
                src="/YASSER-SUIT-PHOTO.jpeg"
                alt="Yasser Abdullah in a suit"
                width={900}
                height={1200}
                fetchPriority="high"
                decoding="async"
                loading="eager"
              />
            </div>
            {/* figure label — an anchored plate, not a floating card */}
            <div className="hero-caption">
              <span className="mono">{t("hero_fig")}</span>
              <span>{t("chip_full")}</span>
            </div>
            {/* axis legend — integrated strip below the plate */}
            <div className="hero-legend" aria-hidden="true">
              <span className="legend-item">
                <b className="mono">AI</b>
                <span>{t("hero_legend_1")}</span>
              </span>
              <i />
              <span className="legend-item">
                <b className="mono">Node.js</b>
                <span>{t("hero_legend_2")}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
