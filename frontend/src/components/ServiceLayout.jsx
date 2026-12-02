import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LanguageSelector from "./LanguageSelector.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import "../pages/ServiceDetail.css";

export default function ServiceLayout({ children, currentService = "" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);

    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isService = Boolean(
    currentService &&
    currentService !== "presence" &&
    currentService !== "team" &&
    currentService !== "contact" &&
    currentService !== "blog"
  );

  return (
    <div className="service-detail-page">
      {/* Site Header */}
      <header className={`site-header ${scrolled ? "solid" : ""}`}>
        <Link className="logo" to="/" aria-label="The Jai Group home">
          <b>The Jai Group</b>
          <small>{t("nav", "tagline", "We help you build your international growth")}</small>
        </Link>

        <nav className={`nav ${menuOpen ? "open" : ""}`} aria-label="Main">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            {t("nav", "home", "Home")}
          </Link>
          <Link to="/about-us" onClick={() => setMenuOpen(false)}>
            {t("nav", "about", "About Us")}
          </Link>
          <Link
            to="/services"
            aria-current={isService ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {t("nav", "services", "Services")}
          </Link>
          <Link
            to="/our-presence"
            aria-current={currentService === "presence" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {t("nav", "ourPresence", "Our Presence")}
          </Link>
          <Link
            to="/blog"
            aria-current={currentService === "blog" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {t("nav", "blog", "Blog")}
          </Link>
          <Link
            to="/our-team"
            aria-current={currentService === "team" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {t("nav", "ourTeam", "Our Team")}
          </Link>
          <Link
            to="/contact-us"
            aria-current={currentService === "contact" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {t("nav", "contactUs", "Contact Us")}
          </Link>
        </nav>

        <button
          className="menu-btn"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? t("nav", "close", "Close") : t("nav", "menu", "Menu")}
        </button>

        {/* Dynamic Language Selector: Brazil -> Portuguese, Spain -> Spanish, Global -> English */}
        <LanguageSelector />
      </header>

      {/* Main Page Content */}
      <main id="top">
        {children}
      </main>

      {/* Site Footer */}
      <footer className="site-footer" id="contact">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Link className="logo" to="/">
                <b style={{ color: "var(--logo-orange)" }}>The Jai Group</b>
                <small style={{ color: "#a3a6ad" }}>
                  {t("nav", "tagline", "We help you build your international growth")}
                </small>
              </Link>
              <p style={{ margin: "20px 0 0" }}>
                <a href="mailto:info@thejaigroup.com">info@thejaigroup.com</a>
              </p>
            </div>

            <div>
              <h4>{t("common", "company", "Company")}</h4>
              <ul>
                <li><Link to="/about-us">{t("nav", "about", "About Us")}</Link></li>
                <li><Link to="/services">{t("nav", "services", "Services")}</Link></li>
                <li><Link to="/our-presence">{t("nav", "ourPresence", "Our Presence")}</Link></li>
                <li><a href="/#accelerator">LATAM Accelerator</a></li>
                <li><Link to="/blog">{t("nav", "blog", "Blog")}</Link></li>
                <li><Link to="/our-team">{t("nav", "ourTeam", "Our Team")}</Link></li>
                <li><Link to="/contact-us">{t("nav", "contactUs", "Contact Us")}</Link></li>
              </ul>
            </div>

            <div>
              <h4>{t("home", "permOffices", "Permanent Offices")}</h4>
              <ul>
                <li>Chennai, India</li>
                <li>São Paulo, Brazil</li>
                <li>Mexico City, Mexico</li>
                <li>Silicon Valley, USA</li>
              </ul>
            </div>

            <div>
              <h4>{t("home", "partnerNetwork", "Partner Network")}</h4>
              <ul>
                <li>South America</li>
                <li>Central America</li>
                <li>Caribbean</li>
                <li>Turkey</li>
                <li>South Africa</li>
              </ul>
            </div>
          </div>

          <div className="footer-meta">
            <span>© {new Date().getFullYear()} The Jai Group. {t("common", "rights", "All rights reserved.")}</span>
            <div style={{ display: "flex", gap: "20px" }}>
              <Link to="/services">{t("common", "allServices", "All Services")}</Link>
              <a href="#top">{t("common", "backToTop", "Back to top ↑")}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
