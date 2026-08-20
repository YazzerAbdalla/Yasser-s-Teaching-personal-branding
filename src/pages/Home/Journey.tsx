/**
 * @fileoverview Journey section — scroll-driven milestone timeline.
 * Syncs the active milestone card with the scroll position of the timeline items.
 */

import { useEffect, useRef, useState } from "react";
import { useSite } from "../../context/SiteContext";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { JOURNEY } from "../../data/journey";

/**
 * Journey component.
 */
export default function Journey() {
  const { t, lang } = useSite();
  const reduceMotion = usePrefersReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [cardSwap, setCardSwap] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const tlProgRef = useRef<HTMLDivElement>(null);
  const prevStepRef = useRef(0);
  const swapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let ticking = false;

    const onJourneyScroll = () => {
      if (!listRef.current) return;
      const cells = listRef.current.querySelectorAll(".j-cell");
      if (cells.length === 0) return;

      const mid = window.innerHeight * 0.45;
      let best = 0;
      let bestDist = Infinity;

      cells.forEach((cell, i) => {
        const r = cell.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });

      if (best !== prevStepRef.current) {
        prevStepRef.current = best;
        setActiveStep(best);
        if (!reduceMotion) {
          setCardSwap(true);
          if (swapTimerRef.current != null) {
            window.clearTimeout(swapTimerRef.current);
          }
          swapTimerRef.current = window.setTimeout(() => setCardSwap(false), 500);
        }
      }

      const listTop = listRef.current.getBoundingClientRect().top;
      const listH = listRef.current.offsetHeight;
      const progress = Math.max(0, Math.min(1, (mid - listTop) / listH));

      if (tlProgRef.current) {
        tlProgRef.current.style.height = `${progress * 100}%`;
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          onJourneyScroll();
          ticking = false;
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", onJourneyScroll);
    onJourneyScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", onJourneyScroll);
      if (swapTimerRef.current != null) {
        window.clearTimeout(swapTimerRef.current);
        swapTimerRef.current = null;
      }
    };
  }, [reduceMotion]);

  const currentStep = JOURNEY[activeStep] || JOURNEY[0];

  return (
    <section className="journey has-aura fade" data-od-id="journey" id="journey">
      <div className="container journey-mast">
        <p className="eyebrow reveal">{t("journey_eyebrow")}</p>
        <h2 className="h2 reveal-blur" style={{ maxWidth: "26ch" }}>
          {t("journey_h2")}
        </h2>
        <p className="lead reveal" style={{ marginTop: "14px" }}>
          {t("journey_lead")}
        </p>
      </div>
      <div className="container journey-cols">
        <div className="journey-stage">
          <div
            className={`jstage-card${cardSwap ? " jstage-swap" : ""}`}
            data-od-id="journey-stage"
          >
            <div className="jstage-glow" aria-hidden="true" />
            <div className="jstage-top">
              <span className="jstage-num" id="jNum">
                {activeStep < 9 ? `0${activeStep + 1}` : activeStep + 1}
              </span>
              <span className="jstage-of" id="jOf">
                / {JOURNEY.length}
              </span>
              <span className="jstage-tag" id="jTag">
                {currentStep.tag[lang]}
              </span>
            </div>
            <h3 id="jTitle">{currentStep.t[lang]}</h3>
            <p id="jDesc">{currentStep.d[lang]}</p>
            <div className="jstage-progress">
              <i
                id="jProg"
                style={{
                  width: `${((activeStep + 1) / JOURNEY.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
        <ol className="journey-list" id="jList" ref={listRef}>
          {JOURNEY.map((s, i) => {
            const isActive = i === activeStep;
            const stepNum = i < 9 ? `0${i + 1}` : `${i + 1}`;
            return (
              <li
                key={i}
                className={`j-cell${isActive ? " active" : " inactive-dim"}`}
                data-od-id={`journey-step-${stepNum}`}
              >
                <div className="j-num num">{stepNum}</div>
                <h3>{s.t[lang]}</h3>
                <p>{s.d[lang]}</p>
                <div className="j-tagrow">
                  <span className="tag">{s.tag[lang]}</span>
                </div>
              </li>
            );
          })}
          <div
            className="tl-progress"
            aria-hidden="true"
            ref={tlProgRef}
          />
        </ol>
      </div>
    </section>
  );
}
