import { useEffect } from "react";
import Icon, { ICON_PATHS } from "./Icon.jsx";

export default function TreatmentModal({ item, onClose, onConsult }) {
  useEffect(() => {
    if (!item) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="modal"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal__panel">
        <button
          type="button"
          className="modal__close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <Icon d={ICON_PATHS.close} size={20} />
        </button>

        <span className="modal__cat">{item.category}</span>
        <h3 id="modal-title" className="modal__title">
          {item.title}
        </h3>
        <p className="modal__summary">{item.shortDesc}</p>

        <div className="modal__box">
          <h4 className="modal__box-title">Common Symptoms Addressed</h4>
          <ul className="symptoms">
            {item.symptoms.map((s) => (
              <li key={s}>
                <span className="bullet" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal__box modal__box--approach">
          <h4 className="modal__box-title">Our Homoeopathic Approach</h4>
          <p className="modal__approach">{item.approach}</p>
        </div>

        <div className="modal__actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => onConsult(item.bookingValue)}
          >
            Consult for this Condition
          </button>
        </div>
      </div>
    </div>
  );
}
