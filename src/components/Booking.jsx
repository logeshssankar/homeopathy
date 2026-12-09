import { useState } from "react";
import Icon, { ICON_PATHS } from "./Icon.jsx";
import { BOOKING_CONDITIONS, TIME_SLOTS } from "../data/content.js";

const MODES = [
  { value: "In-Clinic Visit", icon: ICON_PATHS.building },
  { value: "Online Video Call", icon: ICON_PATHS.video },
];

const EXPECT = [
  [
    "First-Time Case Evaluation (45–60 Mins)",
    "Comprehensive physical, emotional, and medical history review with Dr. Nisha.",
  ],
  [
    "Digital Prescription & Remedy Kit",
    "Collect medicines at our clinic pharmacy or receive courier delivery within 2–4 days.",
  ],
  [
    "Direct WhatsApp Support",
    "Stay connected with our care team for dosage clarifications between follow-ups.",
  ],
];

const todayString = () => {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
};

export default function Booking({ condition, onConditionChange }) {
  const today = todayString();
  const emptyForm = { name: "", phone: "", email: "", notes: "" };

  const [mode, setMode] = useState("In-Clinic Visit");
  const [date, setDate] = useState(today);
  const [slot, setSlot] = useState("05:30 PM");
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const setField = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !date) {
      setError(true);
      return;
    }
    setError(false);
    setConfirmation({
      ref: "NISHA-" + Math.floor(1000 + Math.random() * 9000),
      name: form.name.trim(),
      mode,
      condition,
      datetime: `${date} at ${slot}`,
      phone: form.phone.trim(),
    });
  };

  const reset = () => {
    setForm(emptyForm);
    setDate(today);
    setSlot("05:30 PM");
    setMode("In-Clinic Visit");
    setConfirmation(null);
  };

  return (
    <section id="booking" className="section section--white">
      <div className="container container--md">
        <div className="section-head reveal">
          <span className="eyebrow">Schedule Your Visit</span>
          <h2 className="section-title">Book a Holistic Consultation</h2>
          <p className="section-lead">
            Choose between a serene in-person clinic visit or a convenient HD
            video consultation from anywhere in the world.
          </p>
        </div>

        <div className="booking__grid">
          <div className="booking__info reveal">
            <h3 className="info__title">What to Expect</h3>
            <div className="expect">
              {EXPECT.map(([title, text], i) => (
                <div key={title} className="expect__item">
                  <div className="expect__num">{i + 1}</div>
                  <div>
                    <p className="expect__title">{title}</p>
                    <p className="expect__text">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="fees">
              <p className="fees__label">Consultation Fees</p>
              <div className="fees__row">
                <span className="fees__name">First Holistic Consultation</span>
                <span className="fees__price">₹600</span>
              </div>
              {/* <div className="fees__row">
                <span className="fees__name">Follow-up Review (Incl. 2 Wks Meds)</span>
                <span className="fees__price">₹500</span>
              </div> */}
            </div>
          </div>

          <div className="booking__panel reveal">
            {!confirmation ? (
              <form className="form" onSubmit={handleSubmit} noValidate>
                <div>
                  <span className="field-label field-label--group">
                    Consultation Mode *
                  </span>
                  <div className="mode">
                    {MODES.map((m) => (
                      <button
                        key={m.value}
                        type="button"
                        className={`mode__btn${mode === m.value ? " mode__btn--active" : ""}`}
                        onClick={() => setMode(m.value)}
                      >
                        <Icon d={m.icon} size={16} />
                        <span>{m.value}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row">
                  <div>
                    <label htmlFor="booking-condition" className="field-label">
                      Primary Health Concern *
                    </label>
                    <select
                      id="booking-condition"
                      className="field"
                      required
                      value={condition}
                      onChange={(e) => onConditionChange(e.target.value)}
                    >
                      {BOOKING_CONDITIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="booking-date" className="field-label">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      id="booking-date"
                      className="field"
                      required
                      min={today}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <span className="field-label field-label--group">
                    Preferred Time Slot *
                  </span>
                  <div className="slots">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`slot-btn${slot === t ? " slot-btn--active" : ""}`}
                        onClick={() => setSlot(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row">
                  <div>
                    <label htmlFor="patient-name" className="field-label">
                      Patient Full Name *
                    </label>
                    <input
                      type="text"
                      id="patient-name"
                      className="field"
                      required
                      placeholder="e.g., Your Name"
                      value={form.name}
                      onChange={setField("name")}
                    />
                  </div>
                  <div>
                    <label htmlFor="patient-phone" className="field-label">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      id="patient-phone"
                      className="field"
                      required
                      placeholder="+91 98765 43210"
                      maxLength={10}
                      value={form.phone}
                      onChange={setField("phone")}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="patient-email" className="field-label">
                    Email Address (For Prescription & Link)
                  </label>
                  <input
                    type="email"
                    id="patient-email"
                    className="field"
                    placeholder="aarav@example.com"
                    value={form.email}
                    onChange={setField("email")}
                  />
                </div>

                <div>
                  <label htmlFor="patient-notes" className="field-label">
                    Brief Symptom Notes & Duration
                  </label>
                  <textarea
                    id="patient-notes"
                    className="field"
                    rows={3}
                    placeholder="Tell us briefly about your main symptoms, how long you've had them, and any ongoing medications..."
                    value={form.notes}
                    onChange={setField("notes")}
                  />
                </div>

                {error && (
                  <div role="alert" className="form-error">
                    Please fill in all required fields (Name, Phone Number, and
                    Preferred Date).
                  </div>
                )}

                <button type="submit" className="btn btn--primary btn--block">
                  Confirm Appointment Request
                </button>
              </form>
            ) : (
              <div className="confirm">
                <div className="confirm__check">
                  <Icon d={ICON_PATHS.check} size={32} strokeWidth={2.5} />
                </div>
                <div>
                  <span className="confirm__ref">
                    Ref ID: {confirmation.ref}
                  </span>
                  <h3 className="confirm__title">Consultation Reserved!</h3>
                  <p className="confirm__text">
                    Thank you, <strong>{confirmation.name}</strong>. Our clinic
                    coordinator has sent your appointment details via WhatsApp &
                    Email.
                  </p>
                </div>

                <div className="summary">
                  {[
                    ["Mode:", confirmation.mode],
                    ["Condition:", confirmation.condition],
                    ["Date & Time:", confirmation.datetime],
                    ["Contact:", confirmation.phone],
                  ].map(([k, v]) => (
                    <div key={k} className="summary__row">
                      <span className="summary__key">{k}</span>
                      <span className="summary__val">{v}</span>
                    </div>
                  ))}
                </div>

                <div className="confirm__actions">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={reset}
                  >
                    Book Another Appointment
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
