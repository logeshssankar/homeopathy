import Icon, { ICON_PATHS } from './Icon.jsx';
import LogoMark from './Logo.jsx';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#philosophy', label: 'Our Philosophy' },
  { href: '#treatments', label: 'Treatments' },
  { href: '#doctor', label: 'Dr. Nisha' },
  { href: '#stories', label: 'Patient Stories' },
  { href: '#faq', label: 'FAQ' },
];

const SPECIALTIES = [
  'Eczema, Psoriasis & Skin Care',
  'Hair Fall & Alopecia Areata',
  'Asthma, Sinusitis & Allergies',
  'Thyroid, PCOS & Hormonal Care',
  'Pediatric Immunity & Growth',
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__col footer__col--brand">
            <div className="footer__logo">
              <div className="footer__mark">
                <LogoMark withBase={false} />
              </div>
              <div>
                <span className="footer__name">Nisha</span>
                <span className="footer__tag">Homoeopathy</span>
              </div>
            </div>
            <p className="footer__about">
              Dedicated to gentle, individualized constitutional homoeopathy that restores health at
              its root—for children, adults, and families worldwide.
            </p>
            <div className="footer__badge">
              <span className="dot dot--sage" />
              <span>CCH Registered Clinic • Est. 2011</span>
            </div>
          </div>

          <div className="footer__col footer__col--links">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__list">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--specialties">
            <h4 className="footer__heading">Key Specialties</h4>
            <ul className="footer__list">
              {SPECIALTIES.map((s) => (
                <li key={s}>
                  <a href="#treatments">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--contact">
            <h4 className="footer__heading">Visit & Connect</h4>
            <ul className="footer__list footer__list--contact">
              <li className="footer__contact footer__contact--top">
                <Icon size={20}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </Icon>
                <span>204, Aranya Wellness Arcade, Green Glen Layout, Bengaluru 560103</span>
              </li>
              <li className="footer__contact">
                <Icon d={ICON_PATHS.phone} size={20} />
                <span>+91 98450 72190 (Clinic & WhatsApp)</span>
              </li>
              <li className="footer__contact">
                <Icon d={ICON_PATHS.mail} size={20} />
                <span>care@nishahomoeopathy.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Nisha Homoeopathy . All rights reserved.</p>
          <p className="footer__disclaimer">
            Disclaimer: Information on this website is for educational purposes and does not replace
            a personalized medical consultation. Individual recovery timelines vary.
          </p>
        </div>
      </div>
    </footer>
  );
}
