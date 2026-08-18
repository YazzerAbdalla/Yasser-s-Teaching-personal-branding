/**
 * @fileoverview What Students Will Learn section — 6 core skill cards in a 3x2 grid.
 */

import { useSite } from "../../context/SiteContext";

/**
 * WhatLearn component.
 */
export default function WhatLearn() {
  const { t } = useSite();

  return (
    <section className="section fade" data-od-id="learn" id="learn">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t("learn_eyebrow")}</p>
          <h2 className="h2">{t("learn_h2")}</h2>
          <p className="lead">{t("learn_lead")}</p>
        </div>
        <div className="grid-3x2">
          <div className="learn-card reveal" data-od-id="learn-card-fundamentals">
            <span className="learn-sym">&#123; &#125;</span>
            <h3>{t("learn_1_t")}</h3>
            <p>{t("learn_1_d")}</p>
          </div>
          <div className="learn-card reveal" data-od-id="learn-card-logic">
            <span className="learn-sym">→</span>
            <h3>{t("learn_2_t")}</h3>
            <p>{t("learn_2_d")}</p>
          </div>
          <div className="learn-card reveal" data-od-id="learn-card-problems">
            <span className="learn-sym">/ /</span>
            <h3>{t("learn_3_t")}</h3>
            <p>{t("learn_3_d")}</p>
          </div>
          <div className="learn-card reveal" data-od-id="learn-card-cs">
            <span className="learn-sym">#</span>
            <h3>{t("learn_4_t")}</h3>
            <p>{t("learn_4_d")}</p>
          </div>
          <div className="learn-card reveal" data-od-id="learn-card-ai">
            <span className="learn-sym">AI</span>
            <h3>{t("learn_5_t")}</h3>
            <p>{t("learn_5_d")}</p>
          </div>
          <div className="learn-card reveal" data-od-id="learn-card-build">
            <span className="learn-sym">&lt;build&gt;</span>
            <h3>{t("learn_6_t")}</h3>
            <p>{t("learn_6_d")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
