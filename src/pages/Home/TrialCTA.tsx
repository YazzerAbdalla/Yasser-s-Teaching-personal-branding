/**
 * @fileoverview TrialCTA section — glowing call-to-action box for booking a free trial.
 */

import { useSite } from "../../context/SiteContext";

/**
 * TrialCTA component.
 */
export default function TrialCTA() {
  const { t } = useSite();

  return (
    <section className="section fade" data-od-id="trial" id="trial">
      <div className="container">
        <div className="trial-box reveal" data-od-id="trial-box">
          <div className="halo" aria-hidden="true" />
          <p className="eyebrow eyebrow-center">{t("trial_eyebrow")}</p>
          <h2>{t("trial_h2")}</h2>
          <p className="trial-p">{t("trial_p")}</p>
          <a className="btn btn-primary btn-lg" href="#booking">
            {t("trial_cta")}
          </a>
          <p className="trial-micro">{t("trial_micro")}</p>
        </div>
      </div>
    </section>
  );
}
