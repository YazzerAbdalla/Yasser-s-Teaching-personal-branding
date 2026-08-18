/**
 * @fileoverview Footer — page footer with brand info, site links, connect links, and legal line.
 * Connect links are driven by public/contacts.json (the source of truth for socials).
 */

import { useSite } from "../context/SiteContext";
import { useJson } from "../hooks/useJson";

/** Shape of public/contacts.json — all fields optional so missing entries degrade gracefully. */
interface Contacts {
  "linked-in"?: string;
  github?: string;
  whatsapp?: string;
}

/**
 * Footer component — three-column grid matching the original HTML footer.
 */
export default function Footer() {
  const { t } = useSite();
  const { data } = useJson<Contacts>("/contacts.json");

  const linkedIn = data?.["linked-in"] ?? "#";
  const github = data?.github ?? "#";
  const whatsapp = data?.whatsapp ?? "#booking";

  /** External links open in a new tab; internal anchors stay in place. */
  const linkProps = (href: string) =>
    href.startsWith("http")
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};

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
              <li>
                <a href={linkedIn} {...linkProps(linkedIn)}>
                  {t("foot_linkedin")}
                </a>
              </li>
              <li>
                <a href={github} {...linkProps(github)}>
                  {t("foot_github")}
                </a>
              </li>
              <li>
                <a href={whatsapp} {...linkProps(whatsapp)}>
                  {t("foot_whatsapp")}
                </a>
              </li>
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
