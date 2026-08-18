/**
 * @fileoverview Proof section — mosaic photo grid showing genuine certificates, mentorship, and project moments.
 * Every tile image opens the shared Lightbox on click.
 */

import { useSite } from "../../context/SiteContext";
import ExpandableImage from "../../components/ExpandableImage";

/**
 * Proof component.
 */
export default function Proof() {
  const { t } = useSite();

  return (
    <section className="section has-aura fade" data-od-id="proof" id="proof">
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
            <ExpandableImage
              src="/YASSER-SUIT-PHOTO.jpeg"
              alt="Yasser Abdullah professional portrait"
              imgClassName="image-reveal"
              loading="lazy"
              decoding="async"
            />
            <b>{t("proof_a_t")}</b>
          </div>
          <div
            className="proof-gap pg-b project-card"
            data-od-id="proof-learning"
          >
            <ExpandableImage
              src="/Refrence-project.webp"
              alt="Reference project screenshot"
              imgClassName="image-reveal"
              loading="lazy"
              decoding="async"
            />
            <b>{t("proof_d_t")}</b>
          </div>
          <div
            className="proof-gap pg-c project-card"
            data-od-id="proof-cert"
          >
            <ExpandableImage
              src="/NTI-MEAN-Stack.jpeg"
              alt="NTI certificate"
              imgClassName="image-reveal"
              loading="lazy"
              decoding="async"
            />
            <b>{t("proof_c_t")}</b>
          </div>
          <div
            className="proof-gap pg-d project-card"
            data-od-id="proof-with-creator"
          >
            <ExpandableImage
              src="/CN8A5206.jpg"
              alt="Yasser with a tech creator"
              imgClassName="image-reveal"
              loading="lazy"
              decoding="async"
            />
            <b>{t("proof_b_t")}</b>
          </div>
          <div
            className="proof-gap pg-e project-card"
            data-od-id="proof-work"
          >
            <ExpandableImage
              src="/Grade-project.png"
              alt="Graduation project screenshot"
              imgClassName="image-reveal"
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
