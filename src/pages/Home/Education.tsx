/**
 * @fileoverview Education & Certifications section — degree and verification badges.
 */

import { useSite } from "../../context/SiteContext";

/**
 * Education component.
 */
export default function Education() {
  const { t } = useSite();

  return (
    <section className="section" data-od-id="education" id="education">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t("edu_eyebrow")}</p>
          <h2 className="h2">{t("edu_h2")}</h2>
        </div>
        <div className="edu-deg reveal" data-od-id="education-degree">
          <div className="deg-mark">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M12 3 2 8l10 5 10-5-10-5z" />
              <path d="M6 10.5V16c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5.5" />
              <path d="M22 8v5.5" />
            </svg>
          </div>
          <div>
            <h3 className="h3">{t("deg_title")}</h3>
            <p
              style={{
                marginTop: "4px",
                color: "var(--muted)",
                fontSize: "15.5px",
              }}
            >
              {t("deg_org")}
            </p>
            <p className="meta" style={{ marginTop: "4px" }}>
              <span className="num">{t("deg_years")}</span> ·{" "}
              <span>{t("deg_note")}</span>
            </p>
          </div>
        </div>
        <div className="cert-grid">
          <div
            className="card hoverable reveal project-card"
            data-od-id="cert-nti"
          >
            <div className="cert-ph">
              <img
                src="/NTI-MEAN-Stack.jpeg"
                alt="NTI MEAN Stack web development certificate"
                width={960}
                height={660}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="cert-meta">
              <b>{t("cert1_t")}</b>
              <span className="cert-status">{t("cert_done")}</span>
            </div>
          </div>
          <div
            className="card hoverable reveal project-card"
            data-od-id="cert-fullstack"
          >
            <div className="cert-ph">
              <img
                src="/WhatsApp-Image-2023-10-15-at-12.12.23-PM.jpeg"
                alt="Full-stack / backend training certificate"
                width={960}
                height={660}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="cert-meta">
              <b>{t("cert2_t")}</b>
              <span className="cert-status">{t("cert_done")}</span>
            </div>
          </div>
          <div
            className="card hoverable reveal"
            data-od-id="cert-courses"
          >
            <div className="cert-ph">
              <span>[ TECHNICAL COURSES ]</span>
            </div>
            <div className="cert-meta">
              <b>{t("cert3_t")}</b>
              <span className="cert-status">{t("cert_pending")}</span>
            </div>
          </div>
        </div>
        <p className="edu-hint reveal">{t("cert_hint")}</p>
      </div>
    </section>
  );
}
