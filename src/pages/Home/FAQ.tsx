/**
 * @fileoverview FAQ section — accordion with smooth CSS grid expansion.
 */

import { useState } from "react";
import { useSite } from "../../context/SiteContext";

interface FAQItemData {
  id: string;
  qKey: string;
  aKey: string;
}

const FAQ_ITEMS: FAQItemData[] = [
  { id: "faq-item-1", qKey: "faq_q1", aKey: "faq_a1" },
  { id: "faq-item-2", qKey: "faq_q2", aKey: "faq_a2" },
  { id: "faq-item-3", qKey: "faq_q3", aKey: "faq_a3" },
  { id: "faq-item-4", qKey: "faq_q4", aKey: "faq_a4" },
  { id: "faq-item-5", qKey: "faq_q5", aKey: "faq_a5" },
  { id: "faq-item-6", qKey: "faq_q6", aKey: "faq_a6" },
];

/**
 * FAQ component.
 */
export default function FAQ() {
  const { t } = useSite();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section fade" data-od-id="faq" id="faq">
      <div className="container">
        <div className="section-head centered reveal">
          <p className="eyebrow eyebrow-center">{t("faq_eyebrow")}</p>
          <h2 className="h2">{t("faq_h2")}</h2>
        </div>
        <div className="faq reveal">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.id}
                className={`faq-item${isOpen ? " open" : ""}`}
                data-od-id={item.id}
              >
                <button
                  className="faq-q"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(index)}
                >
                  <span>{t(item.qKey)}</span>
                  <svg
                    className="chev"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div className="faq-a">
                  <div>
                    <p>{t(item.aKey)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
