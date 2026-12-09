import Icon, { ICON_PATHS } from "./Icon.jsx";
import { useEffect } from "react";
import slot_logo from "../images/clinic_logo.png";

const METRICS = [
  { icon: ICON_PATHS.clock, title: "10+ Years", sub: "Clinical Experience" },
  { icon: ICON_PATHS.users, title: "10,000+", sub: "Patients Healed" },
  { icon: ICON_PATHS.shield, title: "100% Natural", sub: "& Side-Effect Free" },
  {
    icon: ICON_PATHS.video,
    title: "Global Care",
    sub: "Online & In-Clinic Visits",
  },
];

export default function Hero() {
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
    <section id="home" className="hero">
      <div className="hero__blob hero__blob--top reveal">
        <svg
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="240" cy="160" r="140" fill="#DAD7C5" />
          <path
            d="M290 60C210 90 170 170 190 260C260 240 310 150 290 60Z"
            fill="#A3B18A"
            fillOpacity="0.45"
          />
          <path
            d="M190 260C220 190 250 130 290 60"
            stroke="#667C45"
            strokeWidth="1.5"
            strokeOpacity="0.3"
          />
        </svg>
      </div>
      <div className="hero__blob hero__blob--bottom reveal">
        <svg
          viewBox="0 0 320 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="130" cy="190" r="115" fill="#DAD7C5" />
          <path
            d="M60 220C110 150 180 140 240 180C200 240 120 260 60 220Z"
            fill="#A3B18A"
            fillOpacity="0.4"
          />
        </svg>
      </div>

      <div className="container">
        <div className="hero__grid">
          <div className="hero__copy reveal">
            <div className="hero__badge">
              <span className="dot" />
              <span>Classical Constitutional Homoeopathy</span>
            </div>

            <h1 className="hero__title">
              Gentle, Root-Cause Healing Through <em>Classical Homoeopathy</em>
            </h1>

            <p className="hero__lead">
              Experience personalized, side-effect-free holistic care tailored
              to your unique physical, emotional, and constitutional
              blueprint—restoring natural vitality from within rather than
              merely suppressing symptoms.
            </p>

            <div className="hero__actions">
              <a href="#booking" className="btn btn--primary btn--lg">
                <span>Book an Appointment</span>
                <Icon d={ICON_PATHS.arrowRight} />
              </a>
              <a href="#treatments" className="btn btn--outline btn--lg">
                <span>Explore Treatments</span>
              </a>
            </div>
          </div>

          <div className="hero__card-wrap">
            <div className="hero-card reveal">
              <div className="hero-card__top">
                <div className="hero-card__dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="hero-card__motto">
                  Similia Similibus Curentur
                </span>
              </div>

              <div className="hero-card__art reveal">
                {/* <svg className="float" viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 230V130C50 69.2487 99.2487 20 160 20C220.751 20 270 69.2487 270 130V230H50Z" fill="#DAD7C5" fillOpacity="0.55" />
                  <path d="M95 195C78 155 82 110 112 75" stroke="#667C45" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M95 155C75 148 65 132 72 118C88 122 96 138 95 155Z" fill="#A3B18A" />
                  <path d="M97 125C116 115 128 98 122 82C106 87 98 105 97 125Z" fill="#667C45" />
                  <path d="M225 195C242 155 238 110 208 75" stroke="#667C45" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M225 155C245 148 255 132 248 118C232 122 224 138 225 155Z" fill="#A3B18A" />
                  <path d="M223 125C204 115 192 98 198 82C214 87 222 105 223 125Z" fill="#667C45" />
                  <rect x="130" y="95" width="60" height="115" rx="14" fill="#FFFFFF" stroke="#667C45" strokeWidth="2.5" />
                  <path d="M144 74H176L173 95H147L144 74Z" fill="#A3B18A" stroke="#667C45" strokeWidth="2" />
                  <rect x="138" y="122" width="44" height="58" rx="6" fill="#F5F1E8" stroke="#A3B18A" strokeWidth="1.5" />
                  <line x1="146" y1="138" x2="174" y2="138" stroke="#667C45" strokeWidth="2" strokeLinecap="round" />
                  <line x1="146" y1="148" x2="168" y2="148" stroke="#A3B18A" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="160" cy="164" r="6" fill="#667C45" />
                  <circle cx="145" cy="196" r="4.5" fill="#DAD7C5" />
                  <circle cx="155" cy="198" r="4.5" fill="#A3B18A" />
                  <circle cx="165" cy="196" r="4.5" fill="#DAD7C5" />
                  <circle cx="175" cy="198" r="4.5" fill="#A3B18A" />
                  <circle cx="150" cy="189" r="4" fill="#A3B18A" />
                  <circle cx="161" cy="189" r="4" fill="#DAD7C5" />
                  <circle cx="171" cy="189" r="4" fill="#A3B18A" />
                  <line x1="35" y1="230" x2="285" y2="230" stroke="#667C45" strokeWidth="2.5" strokeLinecap="round" />
                </svg> */}
                <img src={slot_logo} alt="logo" className="float" />
              </div>

              <div className="next-slot reveal">
                <div>
                  <p className="next-slot__label">Next Available Slot</p>
                  <p className="next-slot__value">
                    Today, 5:30 PM • Clinic & Video
                  </p>
                </div>
                <a href="#booking" className="next-slot__btn">
                  Reserve
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="metrics reveal">
          {METRICS.map((m) => (
            <div key={m.title} className="metric">
              <div className="metric__icon">
                <Icon d={m.icon} size={24} />
              </div>
              <div>
                <p className="metric__title">{m.title}</p>
                <p className="metric__sub">{m.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
