import { useState } from "react";
import { Link } from "react-router-dom";

import Icon, { ICON_PATHS } from "./Icon.jsx";
import logo from "../images/clinic_logo.png";
import { NAV_LINKS } from "../data/content.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container">
        <div className="navbar__inner">
          <Link to="/" className="brand" onClick={close}>
            <div className="brand__mark">
              <img src={logo} alt="Dr. Nisha's Homoeo Clinic" />
            </div>

            <div>
              <span className="brand__name">Dr.Nisha's</span>
              <span className="brand__tag">Homoeo clinic</span>
            </div>
          </Link>

          <nav className="navbar__links">
            {NAV_LINKS.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </nav>

          <Link to="/booking" className="btn btn--primary navbar__cta">
            <span>Book Consultation</span>
            <Icon d={ICON_PATHS.calendar} size={16} />
          </Link>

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
            <Link
              key={l.to}
              to={l.to}
              onClick={close}
              className="mobile-menu__link"
            >
              {l.label}
            </Link>
          ))}

          <Link to="/booking" onClick={close} className="mobile-menu__cta">
            Book Consultation
          </Link>
        </div>
      )}
    </header>
  );
}
