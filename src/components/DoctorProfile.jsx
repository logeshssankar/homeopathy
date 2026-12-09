import Icon, { ICON_PATHS } from "./Icon.jsx";

const CREDENTIALS = [
  "Member, Liga Medicorum Homoeopathica",
  "Specialist in Chronic & Pediatric Care",
  "Global Tele-Homoeopathy Consultations",
  "Doorstep Remedy Courier Worldwide",
];

export default function DoctorProfile() {
  return (
    <section id="doctor" className="section section--alabaster">
      <div className="container">
        <div className="doctor">
          <div className="doctor__side">
            <div className="reveal">
              <span className="doctor__tag">Chief Homoeopathic Consultant</span>
              <div className="doctor__portrait">
                <div className="doctor__avatar">
                  <svg
                    width="96"
                    height="96"
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="50"
                      cy="36"
                      r="16"
                      fill="#A3B18A"
                      fillOpacity="0.45"
                      stroke="#667C45"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M24 82C24 67.6406 35.6406 56 50 56C64.3594 56 76 67.6406 76 82"
                      fill="#DAD7C5"
                      stroke="#667C45"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M42 58L50 68L58 58"
                      stroke="#667C45"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M74 26C67 28 63 34 64 41C71 39 75 33 74 26Z"
                      fill="#667C45"
                    />
                  </svg>
                </div>
                <h3 className="doctor__name">Dr. Bharkath Nisha</h3>
                <p className="doctor__quals">BHMS (Homoeopathy)</p>
                <p className="doctor__reg">10+ Yrs Practice</p>
              </div>
            </div>

            <div className="hours reveal">
              <h4 className="hours__title">
                <Icon d={ICON_PATHS.clock} size={20} />
                <span>Consultation Hours</span>
              </h4>
              <ul className="hours__list">
                <li className="hours__row">
                  <span>Mon – Sat (In-Clinic)</span>
                  <span className="hours__time">10:00 AM - 01:00 PM</span>
                  <span className="hours__time">06:00 PM - 09:00 PM</span>
                </li>
                <li className="hours__row">
                  <span>Mon - Sat (In-Video)</span>
                  <span className="hours__time">10:00 AM – 9:00 PM</span>
                </li>
                <li className="hours__row">
                  <span>Sunday</span>
                  <span className="hours__time hours__time--muted">
                    Prior Online Appointment
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="doctor__bio reveal">
            <h2 className="doctor__title">
              Compassionate Listening Meets Evidence-Informed Classical Practice
            </h2>
            <p className="doctor__text">
              Dr.Bharkath Nisha founded <strong>Nisha's Homoeo clinic</strong>{" "}
              with a singular mission: to offer unhurried, deeply personalized
              homoeopathic healthcare that treats the whole human being rather
              than isolated lab reports.
            </p>
            <p className="doctor__text">
              Having successfully guided over 10,000 patients across India and
              internationally through chronic skin disorders, autoimmune thyroid
              imbalances, respiratory allergies, and pediatric immunity
              challenges, she blends Hahnemannian principles with modern
              diagnostic clarity.
            </p>

            <blockquote className="quote">
              <p className="quote__text">
                “True healing is gentle, rapid, and permanent. When we listen
                carefully to what the body is expressing, the right
                constitutional remedy awakens its own extraordinary power to
                self-heal.”
              </p>
              <footer className="quote__by">— Dr. Bharkath Nisha (Hom.)</footer>
            </blockquote>

            <div className="creds">
              {CREDENTIALS.map((c) => (
                <div key={c} className="cred">
                  <span className="cred__dot" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
