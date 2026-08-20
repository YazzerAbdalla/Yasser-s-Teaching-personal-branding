/**
 * @fileoverview About section ("Who Am I?") — personal introduction and three identity pillars.
 */

import { useSite } from "../../context/SiteContext";
import ExpandableImage from "../../components/ExpandableImage";

/**
 * About component.
 */
export default function About() {
  const { t } = useSite();

  return (
    <section className="section who has-aura fade" data-od-id="about" id="about">
      {/* journey-line handoff — a fine vertical thread that continues the hero's
          trajectory line into the body, drawing in as the section reveals */}
      <div className="who-thread" aria-hidden="true">
        <i />
      </div>
      <div className="container who-grid">
        <div className="reveal reveal-left">
          <div className="who-ph">
            <span className="who-badge">{t("who_badge")}</span>
            <ExpandableImage
              src="/yasser.png"
              alt="Yasser Abdullah in a suit"
              imgClassName="image-reveal"
              width={800}
              height={1020}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="reveal reveal-right">
          <p className="eyebrow">{t("about_eyebrow")}</p>
          <h2 className="h2 reveal-blur" style={{ marginBottom: "18px" }}>
            {t("about_h2")}
          </h2>
          <p className="lead" style={{ marginBottom: "14px" }}>
            {t("about_p1")}
          </p>
          <p className="lead" style={{ fontSize: "16.5px" }}>
            {t("about_p2")}
          </p>
          <div className="who-identities reveal stagger">
            <div className="id-card" data-od-id="id-card-start">
              <div className="num">01</div>
              <h4>{t("id1_t")}</h4>
              <p>{t("id1_d")}</p>
            </div>
            <div className="id-card" data-od-id="id-card-engine">
              <div className="num">02</div>
              <h4>{t("id2_t")}</h4>
              <p>{t("id2_d")}</p>
            </div>
            <div className="id-card" data-od-id="id-card-teach">
              <div className="num">03</div>
              <h4>{t("id3_t")}</h4>
              <p>{t("id3_d")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
