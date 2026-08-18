/**
 * @fileoverview Footer — page footer with brand info, site links, connect links, and legal line.
 */

import { useSite } from "../context/SiteContext";

/**
 * Footer component — three-column grid matching the original HTML footer.
 */
export default function Footer() {
  const { t } = useSite();

  return (
    <footer className="pagefoot" data-od-id="footer">
      <div className="container">
        <div className="foot-grid">
          {/* Brand column */}
          <div className="foot-brand">
            <h4>
              Yasser Abdullah<span style={{ color: "var(--accent)" }}>.</span>
            </h4>
            <p className="mono">{t("foot_role")}</p>
            <p>{t("foot_tagline")}</p>
          </div>

          {/* Site nav column */}
          <div className="foot-col">
            <h5>{t("foot_nav")}</h5>
            <ul>
              <li><a href="#about">{t("nav_about")}</a></li>
              <li><a href="#journey">{t("nav_journey")}</a></li>
              <li><a href="#teaching">{t("nav_teaching")}</a></li>
              <li><a href="#experience">{t("nav_experience")}</a></li>
              <li><a href="#booking">{t("nav_cta")}</a></li>
            </ul>
          </div>

          {/* Connect column */}
          <div className="foot-col">
            <h5>{t("foot_connect")}</h5>
            <ul>
              <li><a href="#">{t("foot_linkedin")}</a></li>
              <li><a href="#">{t("foot_github")}</a></li>
              <li><a href="#booking">{t("foot_whatsapp")}</a></li>
            </ul>
          </div>
        </div>

        {/* Legal bar */}
        <div className="foot-legal">
          <span>© 2026 Yasser Abdullah</span>
          <span>{t("foot_legal")}</span>
        </div>
      </div>
    </footer>
  );
}
