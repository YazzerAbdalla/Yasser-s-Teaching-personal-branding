/**
 * @fileoverview How I Teach section — 5 sequential pedagogical steps with animated lines.
 */

import { useSite } from "../../context/SiteContext";

/**
 * HowITeach component.
 */
export default function HowITeach() {
  const { t } = useSite();

  return (
    <section className="section fade" data-od-id="how-i-teach">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t("teach_eyebrow")}</p>
          <h2 className="h2">{t("teach_h2")}</h2>
          <p className="lead">{t("teach_lead")}</p>
        </div>
        <div className="teach-rows">
          <div className="teach-row reveal" data-od-id="teach-step-1">
            <div className="teach-num num">01</div>
            <div className="teach-body">
              <span className="teach-action">{t("teach_p1")}</span>
              <h3>{t("teach_t1")}</h3>
              <p>{t("teach_d1")}</p>
              <div className="teach-line" />
            </div>
          </div>
          <div className="teach-row reveal" data-od-id="teach-step-2">
            <div className="teach-num num">02</div>
            <div className="teach-body">
              <span className="teach-action">{t("teach_p2")}</span>
              <h3>{t("teach_t2")}</h3>
              <p>{t("teach_d2")}</p>
              <div className="teach-line" />
            </div>
          </div>
          <div className="teach-row reveal" data-od-id="teach-step-3">
            <div className="teach-num num">03</div>
            <div className="teach-body">
              <span className="teach-action">{t("teach_p3")}</span>
              <h3>{t("teach_t3")}</h3>
              <p>{t("teach_d3")}</p>
              <div className="teach-line" />
            </div>
          </div>
          <div className="teach-row reveal" data-od-id="teach-step-4">
            <div className="teach-num num">04</div>
            <div className="teach-body">
              <span className="teach-action">{t("teach_p4")}</span>
              <h3>{t("teach_t4")}</h3>
              <p>{t("teach_d4")}</p>
              <div className="teach-line" />
            </div>
          </div>
          <div className="teach-row reveal" data-od-id="teach-step-5">
            <div className="teach-num num">05</div>
            <div className="teach-body">
              <span className="teach-action">{t("teach_p5")}</span>
              <h3>{t("teach_t5")}</h3>
              <p>{t("teach_d5")}</p>
              <div className="teach-line" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
