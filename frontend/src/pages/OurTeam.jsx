import React, { useState } from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import "./OurTeam.css";
import bannerImage from "../assets/bruno-cervera-923_XGZsOlU-unsplash.jpg";
import rakeshPhoto from "../assets/ourteampictures/Rakesh.jpeg";
import giancarloPhoto from "../assets/ourteampictures/Giancarlos.jpeg";
import sandorPhoto from "../assets/ourteampictures/Sandor.png";
import brunoPhoto from "../assets/ourteampictures/Bruno.png";
import volkerPhoto from "../assets/ourteampictures/Volker.jpeg";
import sivaPhoto from "../assets/ourteampictures/Siva.jpeg";

const TEAM = [
  {
    name: "Rakesh Vaidyanathan",
    title: "Co-Founder and Managing Partner",
    photo: rakeshPhoto,
    initials: "RV",
    academic: [
      "Graduated from prestigious IIM (Indian Institute of Management) and MBA at Wharton.",
      "Electrical Engineer from the College of Engineering, Guindy (Chennai).",
      "Specialization in International Affairs focused on Latin America from the University of Pennsylvania.",
    ],
    experience: [
      "Extensive senior management consulting experience with McKinsey & Company and The Boston Consulting Group across the United States, Mexico, Madrid, and São Paulo.",
      "Advises multinational enterprises and regional challengers on cross-border market entry, M&A transactions, and local operating models.",
      "Industry expertise spans steel, automotive, industrial components, pharmaceuticals, consumer goods, healthcare, and logistics.",
    ],
    languages: "Fluent in Portuguese, Spanish, English, Tamil, and Hindi.",
  },
  {
    name: "Giancarlo Oliveira",
    title: "Brazilian Partner",
    photo: giancarloPhoto,
    initials: "GO",
    academic: ["MBA from University of Chicago Booth School of Business."],
    experience: [
      "Over 20 years of leadership experience in Management Consulting, Technology, and Family Enterprise advisory.",
      "Led numerous cross-border M&A transactions, joint ventures, and distribution networks, including major agrochemical multinationals of European origin expanding into Brazil and South America.",
    ],
    languages: "Fluent in Portuguese, Spanish, and English.",
  },
  {
    name: "Sandor De Alba",
    title: "Runs Mexico for Jai Group",
    photo: sandorPhoto,
    initials: "SD",
    academic: [
      "Mexican National - MBA from UNC Kenan-Flagler Business School & a Mechanical Engineering degree from Tecnológico de Monterrey",
    ],
    experience: [
      "Ex - Director of Strategy at MABE/GE Appliances & corporate head of New Business Development.",
    ],
    languages: "Fluent in English, Spanish",
  },
  {
    name: "Bruno Carvajal",
    title: "",
    photo: brunoPhoto,
    initials: "BC",
    academic: [
      "MBA degree from the IE and a Ms. Industrial Engineering from the Georgia Institute of Technology.",
    ],
    experience: [
      "20 + years of experience in Consulting, technology and family business.",
      "Until 2021, he was President Family Council for Organización Carvajal, a 100+ year-old family business.",
    ],
    languages: "",
  },
  {
    name: "Volker Adam",
    title: "Health & Life Sciences Specialist",
    photo: volkerPhoto,
    initials: "VA",
    academic: [
      "Chemistry degree from Universidad de Buenos Aires.",
      "MBA at IHK in Leverkusen, Germany.",
      "Postgraduate MBA from Fundação Getulio Vargas (FGV) in Brazil.",
    ],
    experience: [
      "Over 45 years of executive experience across business development, global sales, and multinational leadership in healthcare and pharmaceuticals.",
      "Career includes senior regional roles at Bayer AG (Germany, Argentina, Brazil) and Boehringer Mannheim (Regional Business Development Latin America, Pharma, Diagnostics).",
      "Served as technical and corporate advisor for international plant installations, regulatory clearances, and market feasibility studies.",
    ],
    languages: "Fluent in Spanish, English, German, and Portuguese.",
  },
  {
    name: "Siva Selvam",
    title: "Senior Associate, Business Operations & Strategic Initiatives",
    photo: sivaPhoto,
    initials: "SS",
    academic: [
      "Holds a B.Tech in Mechanical Engineering from SASTRA Deemed University, South India.",
    ],
    experience: [
      "Prior experience in procurement and business analysis.",
      "At Jai Group, supports a broad range of activities spanning M&A, business development, executive assistance, and business operations.",
      "Responsibilities include acquisition target research, strategic project coordination, executive support, and managing the administrative and operational activities of the India office.",
      "Plays an integral role in coordinating and driving organizational initiatives from planning through execution.",
    ],
    languages: "Fluent in English and Tamil.",
  },
];

const ALUMNI = [
  {
    name: "Shyam Sridhar",
    role: "Former Consultant · Strategy & Analytics",
    academic: [
      "B.Tech in Engineering from Indian Institute of Technology (BHU) Varanasi.",
      "Head of Marketing and Co-Convenor of the institute festival.",
      "Specialized simulation modeling on queueing theory and operations.",
    ],
    experience: [
      "Six Sigma process optimization and industrial diagnostic frameworks.",
      "Contributed to digital marketing, commercial strategies, data analytics, and market research across The Jai Group corridors.",
    ],
    languages: "Fluent in English, Hindi, Kannada, and Tamil.",
  },
  {
    name: "João Rangel",
    role: "Former Associate · Healthcare & Finance",
    academic: [
      "Graduated in Economics from PUC-SP with specialization in fundamental analysis from BM&F.",
    ],
    experience: [
      "Supported life science (pharmaceuticals and medical devices) engagements across South American territories.",
      "Prior corporate experience at Shell (risk mapping, compliance, internal audit) and Clariant (Business Controller for South America & Mexico).",
    ],
    languages: "Fluent in Portuguese, Spanish, and English.",
  },
];

function TeamMemberCard({ member }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="team-card">
      <div className="team-card-photo-wrap">
        <div className="team-avatar-frame">
          {member.photo ? (
            <img src={member.photo} alt={member.name} className="team-card-photo" />
          ) : (
            <div className="team-card-photo-placeholder">{member.initials}</div>
          )}
        </div>
      </div>

      <div className="team-card-main">
        <span className="team-card-role" aria-hidden={!member.title}>
          {member.title}
        </span>
        <h3 className="team-card-name">{member.name}</h3>

        {member.languages && (
          <div className="team-card-languages">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>{member.languages}</span>
          </div>
        )}

        <button
          type="button"
          className={`team-expand-btn ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          <span>{open ? "Hide Bio & Credentials" : "View Bio & Credentials"}</span>
          <span>{open ? "−" : "+"}</span>
        </button>

        {open && (
          <div className="team-card-details">
            <div className="team-detail-block">
              <h4>Academic Background</h4>
              <ul>
                {member.academic.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="team-detail-block">
              <h4>Relevant Experience</h4>
              <ul>
                {member.experience.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function OurTeam() {
  return (
    <ServiceLayout currentService="team">
      {/* Hero Banner */}
      <section className="team-hero">
        <img src={bannerImage} alt="Our Team" className="team-hero-bg" />
        <div className="team-hero-overlay" />
        <div className="wrap team-hero-content">
          <nav className="team-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <span className="active">Our Team</span>
          </nav>

          <span className="region-badge" style={{ color: "#ffb191", background: "rgba(250, 100, 38, 0.22)", border: "1px solid rgba(250, 100, 38, 0.45)" }}>
            Leadership &amp; Advisory Bench
          </span>

          <h1>Our Leadership &amp; Advisory Team</h1>

          <p className="team-hero-lede">
            Our team includes seasoned consultants, cross-border negotiators, and industry specialists
            with decades of collective on-the-ground experience across India, Latin America, and the United States.
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a href="#leadership-team" className="btn btn-primary">
              View Team Members
            </a>
            <a href="#alumni-network" className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
              Alumni Network
            </a>
          </div>
        </div>
      </section>

      {/* Leadership Team Grid */}
      <section className="section" id="leadership-team" style={{ background: "#fff" }}>
        <div className="wrap">
          <p className="kicker">Core Leadership &amp; Experts</p>
          <div style={{ maxWidth: "800px", marginBottom: "40px" }}>
            <h2>Seasoned Executives with In-Market Experience</h2>
            <p style={{ fontSize: "17px", color: "var(--nav-grey)", margin: "14px 0 0" }}>
              Our senior advisors combine rigorous Tier-1 management consulting methodologies with deep operational fluency in regional hubs:
            </p>
          </div>

          <div className="team-grid">
            {TEAM.map((member) => (
              <TeamMemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Alumni Network */}
      <section className="section alumni-sec" id="alumni-network">
        <div className="wrap">
          <p className="kicker">Alumni Network</p>
          <div style={{ maxWidth: "800px", marginBottom: "40px" }}>
            <h2>Former Consultants &amp; Specialists</h2>
            <p style={{ fontSize: "16.5px", color: "var(--nav-grey)", margin: "12px 0 0" }}>
              Professionals who contributed significantly to our client engagements across healthcare, manufacturing, and analytics:
            </p>
          </div>

          <div className="alumni-grid">
            {ALUMNI.map((alum) => (
              <article key={alum.name} className="alumni-card">
                <span style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".1em", color: "var(--map-orange)", marginBottom: "8px" }}>
                  {alum.role}
                </span>
                <h3>{alum.name}</h3>

                <div style={{ fontSize: "14px", lineHeight: "1.7", color: "#555", display: "flex", flexDirection: "column", gap: "14px", marginTop: "12px" }}>
                  <div>
                    <strong style={{ color: "var(--heading)", display: "block", marginBottom: "4px" }}>Background:</strong>
                    <ul style={{ paddingLeft: "18px", margin: 0 }}>
                      {alum.academic.map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <strong style={{ color: "var(--heading)", display: "block", marginBottom: "4px" }}>Experience:</strong>
                    <ul style={{ paddingLeft: "18px", margin: 0 }}>
                      {alum.experience.map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <p style={{ fontStyle: "italic", color: "#777", margin: 0 }}>{alum.languages}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-sec">
        <div className="wrap cta-box">
          <h2>Partner with Our Advisory Leaders</h2>
          <p>
            Connect directly with Rakesh, Giancarlo, Sandor, Bruno, Volker, and our specialized regional teams for strategic advice on your cross-border roadmap.
          </p>
          <a href="mailto:info@thejaigroup.com" className="btn btn-primary">
            Schedule a Leadership Discussion
          </a>
        </div>
      </section>
    </ServiceLayout>
  );
}
