import { useState } from 'react';
import Icon, { ICON_PATHS } from './Icon.jsx';
import LogoMark from './Logo.jsx';
import { NAV_LINKS } from '../data/content.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container">
        <div className="navbar__inner">
          <a href="#home" className="brand">
            <div className="brand__mark">
              <LogoMark />
            </div>
            <div>
              <span className="brand__name">Nisha</span>
              <span className="brand__tag">Homoeopathy</span>
              {/* <span className="brand__tag">Homoeopathy & Holistic Care</span> */}
            </div>
          </a>

          <nav className="navbar__links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <a href="#booking" className="btn btn--primary navbar__cta">
            <span>Book Consultation</span>
            <Icon d={ICON_PATHS.calendar} size={16} />
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label="Toggle Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon d={open ? ICON_PATHS.close : ICON_PATHS.menu} size={24} />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={close} className="mobile-menu__link">
              {l.label}
            </a>
          ))}
          <a href="#booking" onClick={close} className="mobile-menu__cta">
            Book Consultation
          </a>
        </div>
      )}
    </header>
  );
}
