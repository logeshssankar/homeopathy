import Icon, { ICON_PATHS } from "./Icon.jsx";
import { Link } from "react-router-dom";
import footer_logo from "../images/clinic_logo.png";

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/philosophy", label: "Our Philosophy" },
  { to: "/treatments", label: "Treatments" },
  { to: "/doctor", label: "Dr. Bharkath Nisha" },
  { to: "/stories", label: "Patient Stories" },
  { to: "/faq", label: "FAQ" },
];

const SPECIALTIES = [
  "Eczema, Psoriasis & Skin Care",
  "Hair Fall & Alopecia Areata",
  "Asthma, Sinusitis & Allergies",
  "Thyroid, PCOS & Hormonal Care",
  "Pediatric Immunity & Growth",
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__col footer__col--brand">
            <div className="footer__logo">
              <div className="footer__mark">
                <img src={footer_logo} alt="Dr. Nisha's Homoeo Clinic" />
              </div>

              <div>
                <span className="footer__name">Dr.Nisha's</span>
                <span className="footer__tag">Homoeo Clinic</span>
              </div>
            </div>

            <p className="footer__about">
              Dedicated to gentle, individualized constitutional homoeopathy
              that restores health at its root—for children, adults, and
              families worldwide.
            </p>

            <div className="footer__badge">
              <span className="dot dot--sage" />
              <span>CCH Registered Clinic</span>
            </div>
          </div>

          <div className="footer__col footer__col--links">
            <h4 className="footer__heading">Quick Links</h4>

            <ul className="footer__list">
              {QUICK_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--specialties">
            <h4 className="footer__heading">Key Specialties</h4>

            <ul className="footer__list">
              {SPECIALTIES.map((s) => (
                <li key={s}>
                  <Link to="/treatments">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--contact">
            <h4 className="footer__heading">Visit & Connect</h4>

            <ul className="footer__list footer__list--contact">
              <li className="footer__contact footer__contact--top">
                <Icon size={20}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </Icon>

                <span>
                  G.L. Complex,73 C/4,Ramakrishna Nagar, Pudukkottai Main Road,
                  Kallukuzhi, Trichy - 620020.
                </span>
              </li>

              <li className="footer__contact">
                <Icon d={ICON_PATHS.phone} size={20} />
                <a
                  href="tel:+919500792296"
                  className="transition-colors duration-200 hover:text-[#c58b45]"
                >
                  +91 95007 92296 (Clinic & WhatsApp)
                </a>
              </li>

              <li className="footer__contact">
                <Icon d={ICON_PATHS.mail} size={20} />
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=drnishahomoeo92@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer transition-colors hover:text-[#c58b45]"
                >
                  drnishahomoeo92@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} Dr.Nisha's Homoeo Clinic. All rights
            reserved.
          </p>

          <p className="footer__disclaimer">
            Disclaimer: Information on this website is for educational purposes
            and does not replace a personalized medical consultation. Individual
            recovery timelines vary.
          </p>
        </div>
      </div>
    </footer>
  );
}
