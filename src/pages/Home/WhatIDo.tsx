/**
 * @fileoverview What I Do section — central layered craft diagram with skill bubbles.
 */

import { useSite } from "../../context/SiteContext";

/**
 * WhatIDo component.
 */
export default function WhatIDo() {
  const { t } = useSite();

  return (
    <section className="section fade" data-od-id="what-i-do" id="what-i-do">
      <div className="container">
        <div className="section-head centered reveal">
          <p className="eyebrow eyebrow-center">{t("do_eyebrow")}</p>
          <h2 className="h2">{t("do_h2")}</h2>
        </div>
        <div className="do-box reveal" data-od-id="do-diagram">
          <div
            className="tech-line"
            style={{
              position: "absolute",
              bottom: "clamp(24px,3vw,40px)",
              insetInline: "clamp(24px,4vw,56px)",
              height: "2px",
              background:
                "linear-gradient(90deg,transparent,color-mix(in oklch,var(--accent) 34%,transparent) 45%,color-mix(in oklch,var(--accent) 34%,transparent) 55%,transparent)",
              zIndex: 0,
            }}
            aria-hidden="true"
          />
          <div className="do-core">
            <div className="do-full grad">{t("do_center")}</div>
            <div className="do-spec">
              <span className="mono">{t("do_spec_label")}</span>
              <span>{t("do_spec")}</span>
            </div>
            <div className="do-hint">{t("do_sum")}</div>
          </div>
          <div className="do-rings">
            <span className="do-chip">
              <span className="mono">AI</span>
              <span>{t("do_r1")}</span>
            </span>
            <span className="do-chip">
              <span className="mono">Sec</span>
              <span>{t("do_r2")}</span>
            </span>
            <span className="do-chip">
              <span className="mono">Web</span>
              <span>{t("do_r3")}</span>
            </span>
            <span className="do-chip">
              <span className="mono">Arch</span>
              <span>{t("do_r4")}</span>
            </span>
            <span className="do-chip">
              <span className="mono">DB</span>
              <span>{t("do_r5")}</span>
            </span>
            <span className="do-chip">
              <span className="mono">Cloud</span>
              <span>{t("do_r6")}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
