import Icon, { ICON_PATHS } from "./Icon.jsx";
import { useEffect } from "react";
const PILLARS = [
  {
    icon: ICON_PATHS.person,
    title: "1. Individualized Constitutional Care",
    text: "Two patients with the same diagnosis rarely receive the same remedy. We evaluate your physical symptoms, sleep, stress triggers, temperament, and medical history to craft a prescription uniquely yours.",
  },
  {
    icon: ICON_PATHS.sun,
    title: "2. Root-Cause & Miasmatic Healing",
    text: "Chronic illnesses often stem from deeper hereditary and immunological tendencies (miasms). Our remedies gently correct internal imbalances at the cellular and immune levels to prevent relapses.",
  },
  {
    icon: ICON_PATHS.heart,
    title: "3. Gentle & Safe for All Ages",
    text: "Prepared through precise serial potentization, our sweet micro-globules and liquid dilutions are non-toxic, non-habit forming, and completely safe for infants, pregnant mothers, and seniors.",
  },
];

export default function Philosophy() {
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

  return (
    <section
      id="philosophy"
      className="section section--white section--bordered"
    >
      <div className="container">
        <div className="section-head section-head--roomy reveal">
          <span className="eyebrow">Our Healing Philosophy</span>
          <h2 className="section-title">Why Choose Classical Homoeopathy?</h2>
          <p className="section-lead">
            Instead of masking discomfort with temporary suppressants,
            homoeopathy stimulates your body's innate vital force to restore
            deep, lasting equilibrium.
          </p>
        </div>

        <div className="grid-3 reveal">
          {PILLARS.map((p) => (
            <div key={p.title} className="pillar">
              <div className="pillar__icon">
                <Icon d={p.icon} size={28} strokeWidth={1.8} />
              </div>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__text">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
