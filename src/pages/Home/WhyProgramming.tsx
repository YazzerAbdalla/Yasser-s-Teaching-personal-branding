/**
 * @fileoverview Why Programming? section — 4 pillars: THINK, SOLVE, BUILD, CREATE.
 */

import { useSite } from "../../context/SiteContext";

/**
 * WhyProgramming component.
 */
export default function WhyProgramming() {
  const { t } = useSite();

  return (
    <section className="section fade" data-od-id="why-programming" id="why">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{t("why_eyebrow")}</p>
          <h2 className="h2">{t("why_h2")}</h2>
          <p className="lead">{t("why_lead")}</p>
        </div>
        <div className="why-word reveal" data-od-id="why-think">
          <div className="why-idx num">01</div>
          <div className="why-main">
            <h3>{t("why_t1")}</h3>
            <p>{t("why_think_d")}</p>
          </div>
        </div>
        <div className="why-word reveal" data-od-id="why-solve">
          <div className="why-idx num">02</div>
          <div className="why-main">
            <h3>{t("why_r2")}</h3>
            <p>{t("why_solve_d")}</p>
          </div>
        </div>
        <div className="why-word reveal" data-od-id="why-build">
          <div className="why-idx num">03</div>
          <div className="why-main">
            <h3>{t("why_r3")}</h3>
            <p>{t("why_build_d")}</p>
          </div>
        </div>
        <div className="why-word reveal" data-od-id="why-create">
          <div className="why-idx num">04</div>
          <div className="why-main">
            <h3>{t("why_r4")}</h3>
            <p>{t("why_create_d")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
