/**
 * @fileoverview Hero section — visual header with Yasser's portrait, floating chips, and primary CTAs.
 */

import { useSite } from "../../context/SiteContext";

/**
 * Hero component.
 */
export default function Hero() {
  const { t } = useSite();

  return (
    <section className="hero-sec" data-od-id="hero" id="top">
      <div className="bg-grid" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <div className="hero-overline hero-reveal">
            <span className="pill">{t("hero_eyebrow")}</span>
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
            <a
              className="btn btn-ghost btn-lg btn-arrow btn-down"
              href="#journey"
            >
              {t("hero_secondary")}
            </a>
          </div>
          <ul className="hero-mini hero-reveal">
            <li>{t("mini_1")}</li>
            <li>
              <b>{t("mini_2")}</b>
            </li>
            <li>{t("mini_3")}</li>
            <li>{t("mini_4")}</li>
          </ul>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame">
            <div className="portrait-glow" aria-hidden="true" />
            <div
              className="hero-ph"
              role="img"
              aria-label="Portrait of Yasser Abdullah"
            >
              <img
                className="hero-image-motion image-reveal"
                src="/YASSER-SUIT-PHOTO.jpeg"
                alt="Yasser Abdullah in a suit"
                width={900}
                height={1200}
                fetchPriority="high"
                decoding="async"
                loading="eager"
              />
            </div>
            <div className="chip chip-c1">
              <span className="mono">&lt;/&gt;</span>
              <span>{t("chip_full")}</span>
            </div>
            <div className="chip chip-c2">
              <span className="mono">AI</span>
              <span>{t("chip_ai")}</span>
            </div>
            <div className="chip chip-c3">
              <span className="mono">Node.js</span>
              <span>{t("chip_backend")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
