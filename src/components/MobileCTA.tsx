/**
 * @fileoverview MobileCTA — Sticky CTA bar that slides up on mobile
 * when user scrolls past the hero section and hides when inside the booking form.
 */

import { useEffect, useState } from "react";
import { useSite } from "../context/SiteContext";

/**
 * MobileCTA component — fixed bottom button on small screens.
 */
export default function MobileCTA() {
  const { t } = useSite();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const bookingSection = document.getElementById("booking");
      const journeySection = document.getElementById("journey");

      const pastHero =
        journeySection !== null &&
        journeySection.getBoundingClientRect().top < window.innerHeight * 0.9;

      let inForm = false;
      if (bookingSection) {
        const r = bookingSection.getBoundingClientRect();
        inForm = r.bottom > 0 && r.top < window.innerHeight;
      }

      setShow(pastHero && !inForm);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`mobcta${show ? " show" : ""}`}
      id="mobCta"
      data-od-id="mobile-cta"
    >
      <a className="btn btn-primary btn-lg" href="#booking">
        {t("mob_cta")}
      </a>
    </div>
  );
}
