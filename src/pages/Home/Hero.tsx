/**
 * @fileoverview Hero section — editorial header built around Yasser's portrait,
 * the signature "journey line" stroke that flows down into the body, ambient
 * sky glow, an identity arc strip (student → engineer → instructor), and CTAs.
 * On scroll the layers move at different speeds for a subtle depth handoff.
 */

import { useEffect, useRef } from "react";
import { useSite } from "../../context/SiteContext";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import ExpandableImage from "../../components/ExpandableImage";

/**
 * Hero component.
 */
export default function Hero() {
  const { t } = useSite();
  const visualRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  // Layered parallax: the portrait, the journey line, and the sky glow move at
  // different speeds so the hero hands off to the body with a sense of depth.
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
          if (y <= 0) return;
          const tMax = Math.min(y * 0.16, 72);
          const frame = visual.querySelector<HTMLElement>(".portrait-frame");
          if (frame) frame.style.transform = `translateY(${tMax}px)`;

          const hero = visual.closest<HTMLElement>(".hero-sec");
          if (!hero) return;
          const line = hero.querySelector<SVGElement>(".hero-line");
          const aurora = hero.querySelector<HTMLElement>(".hero-aurora");
          const lineY = Math.min(y * 0.06, 28);
          const auroraY = Math.min(y * 0.1, 40);
          if (line) {
            // keep the RTL mirror (set in CSS) when the inline parallax applies
            const rtl = document.documentElement.dir === "rtl";
            line.style.transform = `translateY(${lineY}px)${rtl ? " scaleX(-1)" : ""}`;
          }
          if (aurora) aurora.style.transform = `translateY(${auroraY}px)`;
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduceMotion]);

  return (
    <section className="hero-sec" data-od-id="hero" id="top">
      {/* restrained sky glow — the "hope" wash, not a drifting blob pair */}
      <div className="hero-aurora" aria-hidden="true">
        <i className="hero-orb orb-a" />
      </div>

      {/* signature journey line — emerges behind the portrait and flows down
          into the body; mirrored in RTL so it always exits the portrait side */}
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
          d="M 1120 96 C 780 224, 470 460, 700 904"
        />
        <circle className="hero-line-node" cx="1120" cy="96" r="4.5" />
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
          <h1 className="hero-h1 hero-reveal">
            <span>{t("hero_h1a")}</span>
            <br />
            <span className="grad gradient-text">{t("hero_h1b")}</span>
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
            <div className="portrait-glow" aria-hidden="true" />
            <div className="hero-ph">
              <ExpandableImage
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
            <div className="hero-caption">
              <span className="mono">&lt;/&gt;</span>
              <span>{t("chip_full")}</span>
            </div>
            <div className="chip chip-c1">
              <span className="mono">AI</span>
              <span>{t("chip_ai")}</span>
            </div>
            <div className="chip chip-c2">
              <span className="mono">Node.js</span>
              <span>{t("chip_backend")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
