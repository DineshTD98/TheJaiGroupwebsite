import React from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import "./OurPresence.css";
import bannerImage from "../assets/juliana-kozoski-733679-unsplash-1.jpg";
import brazilImage from "../assets/ourpresence/saopaulo.avif";
import usaImage from "../assets/ourpresence/USA.webp";
import mexicoImage from "../assets/ourpresence/mexico.jpeg";
import indiaImage from "../assets/ourpresence/mumbai.jpg";
import { OFFICES } from "../data/site.js";
import { presenceCopy } from "../data/translations.js";

export default function OurPresence() {
  const { locale, t } = useLanguage();
  const copy = presenceCopy[locale] || presenceCopy.en;

  const regions = [
    {
      country: copy.countryBrazil || "Brazil",
      heading: copy.brazilHeading,
      image: brazilImage,
      paragraphs: [copy.brazilP1, copy.brazilP2],
    },
    {
      country: copy.countryUSA || "United States",
      heading: copy.usaHeading,
      image: usaImage,
      paragraphs: [copy.usaP1, copy.usaP2],
    },
    {
      country: copy.countryMexico || "Mexico",
      heading: copy.mexicoHeading,
      image: mexicoImage,
      paragraphs: [copy.mexicoP1, copy.mexicoP2],
    },
    {
      country: copy.countryIndia || "India",
      heading: copy.indiaHeading,
      image: indiaImage,
      paragraphs: [copy.indiaP1, copy.indiaP2],
    },
  ];

  return (
    <ServiceLayout currentService="presence">
      {/* Hero Banner */}
      <section className="presence-hero">
        <img src={bannerImage} alt="Our Presence" className="presence-hero-bg" />
        <div className="presence-hero-overlay" />
        <div className="wrap presence-hero-content">
          <nav className="presence-crumbs" aria-label="Breadcrumb">
            <Link to="/">{t("nav", "home", "Home")}</Link>
            <span className="sep">/</span>
            <span className="active">{copy.banner}</span>
          </nav>

          <span
            className="region-badge"
            style={{
              color: "#ffb191",
              background: "rgba(250, 100, 38, 0.22)",
              border: "1px solid rgba(250, 100, 38, 0.45)",
            }}
          >
            {copy.badge}
          </span>

          <h1>{copy.heroHeading}</h1>

          <p className="presence-hero-lede">{copy.heroLede}</p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a href="#regional-offices" className="btn btn-primary">
              {copy.viewHubs}
            </a>
            <a
              href="#permanent-offices"
              className="btn btn-ghost"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.4)",
              }}
            >
              {copy.viewOffices}
            </a>
          </div>
        </div>
      </section>

      {/* 4 Regional Hubs */}
      <section className="section" id="regional-offices" style={{ background: "#fff" }}>
        <div className="wrap">
          <p className="kicker">{copy.hubsKicker}</p>
          <div style={{ maxWidth: "800px", marginBottom: "40px" }}>
            <h2>{copy.hubsHeading}</h2>
            <p style={{ fontSize: "17px", color: "var(--nav-grey)", margin: "14px 0 0" }}>
              {copy.hubsIntro}
            </p>
          </div>

          <div className="regions-list">
            {regions.map((region, idx) => (
              <article key={idx} className={`region-card ${idx % 2 === 1 ? "reversed" : ""}`}>
                <div className="region-image-wrap">
                  <img src={region.image} alt={region.heading} className="region-image" />
                </div>
                <div className="region-content">
                  <span className="region-badge">{region.country}</span>
                  <h2>{region.heading}</h2>
                  {region.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Permanent Offices Details */}
      <section className="section offices-sec" id="permanent-offices">
        <div className="wrap">
          <p className="kicker">{copy.officesKicker}</p>
          <h2>{copy.officesHeading}</h2>
          <p style={{ fontSize: "16.5px", color: "var(--nav-grey)", margin: "10px 0 0" }}>
            {copy.officesSub}
          </p>

          <div className="offices-grid">
            {OFFICES.map((off, idx) => (
              <div key={idx} className="office-card">
                <span className="country-flag-label">{off.country}</span>
                <h3>
                  {off.country === "India"
                    ? "Trichy, India"
                    : off.country === "Brazil"
                    ? "São Paulo"
                    : "Mérida & Querétaro"}
                </h3>
                <div className="address-lines">
                  {off.lines.map((l, lIdx) => (
                    <span key={lIdx} style={{ display: "block" }}>
                      {l}
                    </span>
                  ))}
                </div>
                {off.telHref && (
                  <a href={off.telHref} className="phone-link">
                    <span>📞</span>
                    <span>{off.phone}</span>
                  </a>
                )}
              </div>
            ))}

            <div className="office-card">
              <span className="country-flag-label">United States</span>
              <h3>Silicon Valley</h3>
              <div className="address-lines">
                <span style={{ display: "block" }}>California, USA</span>
                <span style={{ display: "block" }}>Technology &amp; Venture Advisory Desk</span>
                <span style={{ display: "block" }}>Angel &amp; Tech Ecosystem Hub</span>
              </div>
              <a href="mailto:info@thejaigroup.com" className="phone-link">
                <span>✉️</span>
                <span>info@thejaigroup.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Network */}
      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <div style={{ maxWidth: "880px", margin: "0 auto", textAlign: "center" }}>
            <p className="kicker">{copy.networkKicker}</p>
            <h2>{copy.networkHeading}</h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: "1.7",
                color: "#555",
                marginTop: "16px",
                marginBottom: "32px",
              }}
            >
              {copy.networkDesc}
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
              <span
                className="pill"
                style={{
                  background: "#fff7f2",
                  border: "1px solid #f2b99c",
                  color: "var(--map-orange)",
                  padding: "6px 16px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                South America
              </span>
              <span
                className="pill"
                style={{
                  background: "#fff7f2",
                  border: "1px solid #f2b99c",
                  color: "var(--map-orange)",
                  padding: "6px 16px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                Central America
              </span>
              <span
                className="pill"
                style={{
                  background: "#fff7f2",
                  border: "1px solid #f2b99c",
                  color: "var(--map-orange)",
                  padding: "6px 16px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                Caribbean
              </span>
              <span
                className="pill"
                style={{
                  background: "#fff7f2",
                  border: "1px solid #f2b99c",
                  color: "var(--map-orange)",
                  padding: "6px 16px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                Turkey
              </span>
              <span
                className="pill"
                style={{
                  background: "#fff7f2",
                  border: "1px solid #f2b99c",
                  color: "var(--map-orange)",
                  padding: "6px 16px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                South Africa
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-sec">
        <div className="wrap cta-box">
          <h2>{copy.ctaHeading}</h2>
          <p>{copy.ctaSub}</p>
          <a href="mailto:info@thejaigroup.com" className="btn btn-primary">
            {copy.ctaButton}
          </a>
        </div>
      </section>
    </ServiceLayout>
  );
}
