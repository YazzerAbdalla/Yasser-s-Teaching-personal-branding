/**
 * @fileoverview Teaching Philosophy section — headline with animated SVG stroke trace and concept chips.
 */

import { useEffect, useRef } from "react";
import { useSite } from "../../context/SiteContext";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

/**
 * Philosophy component.
 */
export default function Philosophy() {
  const { t } = useSite();
  const traceRef = useRef<SVGPathElement>(null);
  const philNodeRef = useRef<SVGCircleElement>(null);
  const philSectionRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const trace = traceRef.current;
    const philNode = philNodeRef.current;
    const philSection = philSectionRef.current;

    if (trace && reduceMotion) {
      trace.style.strokeDashoffset = "0";
      if (philNode) philNode.style.opacity = "1";
      return;
    }

    if (trace && !reduceMotion && philSection) {
      let traceLen = 1200;
      try {
        traceLen = trace.getTotalLength();
      } catch {
        /* noop */
      }

      const onPhilScroll = () => {
        const rect = philSection.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.max(
          0,
          Math.min(1, (vh * 0.8 - rect.top) / (rect.height + vh * 0.4))
        );
        trace.style.strokeDashoffset = `${traceLen * (1 - p)}`;
        if (philNode) {
          philNode.style.opacity = p > 0.98 ? "1" : "0";
          philNode.setAttribute("cx", "752");
        }

        const chips = philSection.querySelectorAll(".phil-chip");
        chips.forEach((chip, c) => {
          chip.classList.toggle("on", p > (c + 0.4) / chips.length);
        });
      };

      window.addEventListener("scroll", onPhilScroll, { passive: true });
      onPhilScroll();

      return () => window.removeEventListener("scroll", onPhilScroll);
    }
  }, [reduceMotion]);

  return (
    <section className="section phil" data-od-id="philosophy" id="teaching">
      <div className="container">
        <p className="eyebrow eyebrow-center reveal">{t("phil_eyebrow")}</p>
        <h2 className="phil-stmt reveal-blur">
          <span className="philosophy-line">{t("phil_h1")}</span>
          <br />
          <em className="philosophy-line">{t("phil_h2")}</em>
        </h2>
        <p className="phil-p reveal">{t("phil_p")}</p>
        <div
          className="phil-line reveal"
          data-od-id="philosophy-line"
          ref={philSectionRef}
        >
          <svg viewBox="0 0 760 90" preserveAspectRatio="none" aria-hidden="true">
            <path
              id="trace"
              ref={traceRef}
              d="M12 62 C 72 28, 124 90, 192 58 S 322 34, 420 54 S 560 80, 660 50 L 748 46"
              fill="none"
              stroke="color-mix(in oklch, var(--accent) 32%, transparent)"
              strokeWidth="2"
              strokeDasharray="1200"
              strokeDashoffset="1200"
            />
            <circle
              id="philNode"
              ref={philNodeRef}
              cx="752"
              cy="46"
              r="5"
              fill="var(--accent)"
              opacity="0"
            />
          </svg>
          <div className="phil-chips">
            <span className="phil-chip" data-phil="logic">
              {t("phil_logic")}
            </span>
            <span className="phil-chip" data-phil="structure">
              {t("phil_structure")}
            </span>
            <span className="phil-chip" data-phil="code">
              {t("phil_code")}
            </span>
            <span className="phil-chip" data-phil="idea">
              {t("phil_idea")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
