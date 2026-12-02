import React, { useState } from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import "./ContactUs.css";
import bannerImage from "../assets/contactusimage.avif";

const API_URL = import.meta.env.VITE_API_URL || "";

const PRESENCE_TABS = [
  {
    key: "brazil",
    label: "Brazil",
    city: "São Paulo",
    lines: [
      "Avenida Brigadeiro Faria Lima, 4900, 4th floor, 412,",
      "São Paulo – SP, Brazil",
    ],
    phone: "+55 11 3254-3524",
    email: "info@thejaigroup.com",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.784695865535!2d-46.6731564853609!3d-23.576174984675433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5761e706467d%3A0x7902fa15ba6c49ec!2sRua+Groenl%C3%A2ndia%2C+808+-+Jardim+America%2C+S%C3%A3o+Paulo+-+SP%2C+01407-000!5e0!3m2!1spt-BR!2sbr!4v1536789712393",
  },
  {
    key: "usa",
    label: "USA",
    city: "Silicon Valley",
    lines: [
      "330, Viscaino Way, San Jose, Silicon Valley",
      "California, USA",
    ],
    phone: "+1 408 483-6517",
    email: "info@thejaigroup.com",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3176.6941719456863!2d-121.80446458499235!3d37.23123437986204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808e2e2cd8274d59%3A0xc6586ee354fa644!2s330+Viscaino+Way%2C+San+Jose%2C+CA+95119%2C+EUA!5e0!3m2!1spt-BR!2sbr!4v1536789786286",
  },
  {
    key: "india",
    label: "India",
    city: "Delhi & Chennai",
    lines: [
      "190B, Ground Floor, Pocket-IV, Garud Apartments, Mayur Vihar-I, Delhi-110091.",
      "Operations Hub: Velachery, Chennai, Tamil Nadu 600042, India",
    ],
    phone: "+91 97 90975245",
    email: "info@thejaigroup.com",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1944.0082954985642!2d80.21597902782317!3d12.970790076157774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d96be710669%3A0x421d72e62d00281f!2sNo.7%2C+Plot%2C+21%2C+7th+Main+Rd%2C+Srinivasa+Nagar%2C+Ram+Nagar%2C+Velachery%2C+Chennai%2C+Tamil+Nadu+600042%2C+%C3%8Dndia!5e0!3m2!1spt-BR!2sbr!4v1536850900525",
  },
  {
    key: "mexico",
    label: "Mexico",
    city: "Mexico City",
    lines: [
      "Calz Acoxpa, 524, Nº 202 – Col. Prado Coapa II,",
      "Mexico City – CDMX, 14327, Mexico",
    ],
    phone: "+52 55 56782127",
    email: "info@thejaigroup.com",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3765.6869351660443!2d-99.13472488544454!3d19.295975886962076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ce01a644c5214f%3A0x5b45cad98b18c06f!2sOf+202%2C+Calz+Acoxpa+524%2C+Prados+Coapa+2da+Secc%2C+14357+Ciudad+de+M%C3%A9xico%2C+CDMX%2C+M%C3%A9xico!5e0!3m2!1spt-BR!2sbr!4v1537385461282",
  },
];

export default function ContactUs() {
  const [activeTab, setActiveTab] = useState("brazil");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    corridor: "Brazil & Latin America",
    subject: "",
    message: "",
  });

  const selectedOffice = PRESENCE_TABS.find((t) => t.key === activeTab) || PRESENCE_TABS[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to send your inquiry. Please try again.");
      }
      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to send your inquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ServiceLayout currentService="contact">
      {/* Hero Banner */}
      <section className="contact-hero">
        <img src={bannerImage} alt="Contact The Jai Group" className="contact-hero-bg" />
        <div className="contact-hero-overlay" />
        <div className="wrap contact-hero-content">
          <nav className="contact-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <span className="active">Contact Us</span>
          </nav>

          <span className="region-badge" style={{ color: "#ffb191", background: "rgba(250, 100, 38, 0.22)", border: "1px solid rgba(250, 100, 38, 0.45)" }}>
            Direct Engagement &amp; Global Inquiries
          </span>

          <h1>Contact The Jai Group</h1>

          <p className="contact-hero-lede">
            We help you build your international growth across India, Latin America, and the United States.
            Reach out to our partners for strategic advisory or transactional discussions.
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a href="#inquiry-form" className="btn btn-primary">
              Send an Inquiry
            </a>
            <a href="#office-locations" className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
              View Office Locations &amp; Maps
            </a>
          </div>
        </div>
      </section>

      {/* Main Contact Section: Info + Form */}
      <section className="section" id="inquiry-form" style={{ background: "#fff" }}>
        <div className="wrap">
          <div className="contact-main-grid">
            {/* Left: Contact Information & Hubs */}
            <div className="contact-info-col">
              <div className="contact-info-card">
                <p className="kicker">Get In Touch</p>
                <h3>Strategic Discussions &amp; Advisory</h3>
                <p>
                  Whether you are planning market entry, sourcing joint venture partners, or setting up
                  local corporate subsidiaries, our leadership team provides direct senior guidance.
                </p>

                <div style={{ marginTop: "20px" }}>
                  <span style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: ".1em", color: "#888", fontWeight: "700", display: "block", marginBottom: "6px" }}>
                    General &amp; Advisory Email
                  </span>
                  <a href="mailto:info@thejaigroup.com" className="contact-direct-link">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    info@thejaigroup.com
                  </a>
                </div>
              </div>

              <div className="contact-info-card">
                <h3>Regional Anchor Hubs</h3>
                <p>Direct telephone lines to our principal regional offices:</p>

                <div className="contact-offices-mini">
                  <div className="office-mini-item">
                    <strong>São Paulo, Brazil</strong>
                    <span>South America Headquarters</span>
                    <a href="tel:+551132543524">+55 11 3254-3524</a>
                  </div>

                  <div className="office-mini-item">
                    <strong>Silicon Valley, USA</strong>
                    <span>Technology &amp; Capital Hub</span>
                    <a href="tel:+14084836517">+1 408 483-6517</a>
                  </div>

                  <div className="office-mini-item">
                    <strong>Delhi &amp; Chennai, India</strong>
                    <span>India &amp; Corridors</span>
                    <a href="tel:+919790975245">+91 97 90975245</a>
                  </div>

                  <div className="office-mini-item">
                    <strong>Mexico City, Mexico</strong>
                    <span>North &amp; Central Latin America</span>
                    <a href="tel:+525556782127">+52 55 56782127</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Inquiry Form */}
            <div className="contact-form-box">
              <h2>Send Us a Message</h2>
              <p className="form-intro">
                Fill in the details below and a managing partner will respond within 24 business hours.
              </p>

              {submitted ? (
                <div className="contact-success-box">
                  <div className="success-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="24" height="24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3>Thank you for reaching out!</h3>
                  <p>
                    Your message has been received. Our leadership team will review your inquiry
                    and get back to you shortly at <strong>{form.email || "your email"}</strong>.
                  </p>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitError("");
                      setForm({
                        name: "",
                        email: "",
                        company: "",
                        corridor: "Brazil & Latin America",
                        subject: "",
                        message: "",
                      });
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  {submitError && (
                    <p className="form-field-full" role="alert">
                      {submitError}
                    </p>
                  )}
                  <div className="form-group">
                    <label htmlFor="name">
                      Full Name <span className="req">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">
                      Corporate Email <span className="req">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="john.doe@company.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="company">Company / Organization</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="e.g. Acme Industrial Group"
                      value={form.company}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="corridor">Corridor of Interest</label>
                    <select
                      id="corridor"
                      name="corridor"
                      value={form.corridor}
                      onChange={handleChange}
                    >
                      <option value="Brazil & Latin America">Brazil &amp; South America</option>
                      <option value="Mexico & Central America">Mexico &amp; Central America</option>
                      <option value="India Market Entry">India Market Entry &amp; Operations</option>
                      <option value="Silicon Valley & US">Silicon Valley &amp; USA</option>
                      <option value="Cross-Border M&A">Cross-Border M&amp;A / Joint Ventures</option>
                      <option value="General Strategic Inquiry">General Strategic Inquiry</option>
                    </select>
                  </div>

                  <div className="form-group form-field-full">
                    <label htmlFor="subject">Subject</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="e.g. Market Expansion Feasibility Assessment"
                      value={form.subject}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group form-field-full">
                    <label htmlFor="message">
                      Your Message <span className="req">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      placeholder="Tell us about your organization's goals, geographic interest, and timeline..."
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-submit-row">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ padding: "14px 32px" }}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message →"}
                    </button>
                    <span className="privacy-note">
                      We treat all corporate communications under strict confidentiality standards.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations & Interactive Maps */}
      <section className="section contact-maps-sec" id="office-locations">
        <div className="wrap">
          <p className="kicker">Permanent Offices &amp; Locations</p>
          <div style={{ maxWidth: "800px", marginBottom: "32px" }}>
            <h2>Find Us in Key Economic Centers</h2>
            <p style={{ fontSize: "17px", color: "var(--nav-grey)", margin: "14px 0 0" }}>
              Explore our permanent regional presence across Brazil, the United States, India, and Mexico:
            </p>
          </div>

          <div className="map-tabs-nav" role="tablist" aria-label="Offices">
            {PRESENCE_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`map-tab-btn ${activeTab === tab.key ? "active" : ""}`}
                onClick={() => setActiveTab(tab.key)}
              >
                <span>{tab.label}</span>
                <small style={{ opacity: 0.8, fontSize: "11px" }}>({tab.city})</small>
              </button>
            ))}
          </div>

          <div className="map-card-grid">
            <div className="map-card-info">
              <span className="region-tag">{selectedOffice.label} Office</span>
              <h3>{selectedOffice.city}</h3>

              <div className="address-block">
                {selectedOffice.lines.map((line, idx) => (
                  <p key={idx} style={{ margin: "0 0 4px" }}>{line}</p>
                ))}
              </div>

              <div className="contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href={`tel:${selectedOffice.phone.replace(/\s+/g, "")}`} style={{ color: "inherit", textDecoration: "none", fontWeight: "600" }}>
                  {selectedOffice.phone}
                </a>
              </div>

              <div className="contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href={`mailto:${selectedOffice.email}`} style={{ color: "inherit", textDecoration: "none" }}>
                  {selectedOffice.email}
                </a>
              </div>
            </div>

            <div className="map-card-frame">
              <iframe
                title={`${selectedOffice.label} office map`}
                src={selectedOffice.mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
