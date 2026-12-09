import { useState } from "react";
import Icon, { ICON_PATHS } from "./Icon.jsx";
import { FAQS } from "../data/content.js";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section section--white">
      <div className="container container--sm">
        <div className="section-head reveal">
          <span className="eyebrow">Common Questions</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-lead">
            Everything you need to know about starting your classical
            homoeopathy journey.
          </p>
        </div>

        <div className="faq-list reveal">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q} className={`faq${isOpen ? " faq--open" : ""}`}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                >
                  <span>{item.q}</span>
                  <Icon
                    d={ICON_PATHS.chevronDown}
                    size={20}
                    strokeWidth={2.2}
                    className="faq__icon"
                  />
                </button>
                <div className="faq__a">{item.a}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
