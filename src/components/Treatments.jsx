import { useMemo, useState, useEffect } from "react";
import Icon, { ICON_PATHS } from "./Icon.jsx";
import TreatmentModal from "./TreatmentModal.jsx";
import { CATEGORIES, treatmentsData } from "../data/treatments.js";

export default function Treatments({ onConsult }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return treatmentsData.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.symptoms.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, query]);

  const tabClass = (active) => `tab${active ? " tab--active" : ""}`;

  const handleConsult = (bookingValue) => {
    setSelected(null);
    onConsult(bookingValue);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="treatments" className="section section--alabaster">
      <div className="container">
        <div className="section-head section-head--tight reveal">
          <span className="eyebrow eyebrow--outline">Clinical Specialties</span>
          <h2 className="section-title">Conditions We Treat Holistically</h2>
          <p className="section-lead">
            Filter by specialty or search your condition. Click any card to
            inspect symptoms addressed and our homoeopathic healing protocol.
          </p>
        </div>

        <div className="treat-controls">
          <div className="search reveal">
            <input
              type="text"
              className="search__input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search conditions (e.g., Eczema, Thyroid, Migraine, Asthma, Hair Fall)..."
              aria-label="Search conditions"
            />
            <Icon d={ICON_PATHS.search} size={20} className="search__icon" />
          </div>

          <div className="tabs reveal">
            <button
              type="button"
              className={tabClass(activeCategory === "all")}
              onClick={() => setActiveCategory("all")}
            >
              All Conditions
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={tabClass(activeCategory === c)}
                onClick={() => setActiveCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="treat-grid reveal">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="treat-card"
                role="button"
                tabIndex={0}
                onClick={() => setSelected(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(item);
                  }
                }}
              >
                <div>
                  <span className="treat-card__cat">{item.category}</span>
                  <h3 className="treat-card__title">{item.title}</h3>
                  <p className="treat-card__desc">{item.shortDesc}</p>
                </div>
                <div className="treat-card__foot">
                  <span>View Protocol</span>
                  <span className="treat-card__arrow">→</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty reveal">
            <p className="empty__title">No matching condition found</p>
            <p className="empty__text">
              We treat over 120+ acute and chronic conditions. Book a direct
              consultation to discuss your symptoms.
            </p>
            <a href="#booking" className="btn btn--primary">
              Consult Dr. Nisha
            </a>
          </div>
        )}
      </div>

      <TreatmentModal
        item={selected}
        onClose={() => setSelected(null)}
        onConsult={handleConsult}
      />
    </section>
  );
}
