/**
 * @fileoverview Proof section — mosaic photo grid showing genuine certificates, mentorship, and project moments.
 */

import { useSite } from "../../context/SiteContext";

/**
 * Proof component.
 */
export default function Proof() {
  const { t } = useSite();

  return (
    <section className="section" data-od-id="proof" id="proof">
      <div className="container">
        <div className="section-head centered reveal">
          <p className="eyebrow eyebrow-center">{t("proof_eyebrow")}</p>
          <h2 className="h2">{t("proof_h2")}</h2>
          <p className="lead">{t("proof_lead")}</p>
        </div>
        <div className="proof-grid reveal">
          <div
            className="proof-gap pg-a project-card"
            data-od-id="proof-hero"
          >
            <img
              className="image-reveal"
              src="/YASSER-SUIT-PHOTO.jpeg"
              alt="Yasser Abdullah professional portrait"
              loading="lazy"
              decoding="async"
            />
            <b>{t("proof_a_t")}</b>
          </div>
          <div
            className="proof-gap pg-b project-card"
            data-od-id="proof-mentor"
          >
            <img
              className="image-reveal"
              src="/CN8A5206.jpg"
              alt="Yasser with a tech creator"
              loading="lazy"
              decoding="async"
            />
            <b>{t("proof_b_t")}</b>
          </div>
          <div
            className="proof-gap pg-c project-card"
            data-od-id="proof-cert"
          >
            <img
              className="image-reveal"
              src="/NTI-MEAN-Stack.jpeg"
              alt="NTI certificate"
              loading="lazy"
              decoding="async"
            />
            <b>{t("proof_c_t")}</b>
          </div>
          <div
            className="proof-gap pg-d project-card"
            data-od-id="proof-learning"
          >
            <img
              className="image-reveal"
              src="/Refrence-project.webp"
              alt="Reference project screenshot"
              loading="lazy"
              decoding="async"
            />
            <b>{t("proof_d_t")}</b>
          </div>
          <div
            className="proof-gap pg-e project-card"
            data-od-id="proof-work"
          >
            <img
              className="image-reveal"
              src="/Grade-project.png"
              alt="Graduation project screenshot"
              loading="lazy"
              decoding="async"
            />
            <b>{t("proof_e_t")}</b>
          </div>
        </div>
        <p className="proof-note">{t("proof_note")}</p>
      </div>
    </section>
  );
}
