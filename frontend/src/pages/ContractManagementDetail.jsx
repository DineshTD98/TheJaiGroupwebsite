import React from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import OtherServicesGrid from "../components/OtherServicesGrid.jsx";
import bannerImage from "../assets/iStock-637367232-1.jpg";

const SERVICE_AREAS = [
  {
    num: "01",
    title: "Commercial Contract Coordination",
    badge: "Contracts",
    lead: "Keep commercial commitments, responsibilities, and delivery milestones clear in the target market.",
    body: "We help coordinate contract obligations between your company and local partners, track key milestones, and surface issues that need timely attention.",
  },
  {
    num: "02",
    title: "Partner Relationship Management",
    badge: "Relationships",
    lead: "Maintain effective working relationships with distributors, suppliers, and other commercial partners.",
    body: "We support regular partner communication, align expectations, and help coordinate decisions between your headquarters and local counterparties.",
  },
  {
    num: "03",
    title: "Performance and Compliance Tracking",
    badge: "Oversight",
    lead: "Monitor partner performance against agreed commercial terms and local requirements.",
    body: "We help keep responsibilities, reporting, and relevant compliance obligations visible, escalating gaps and coordinating follow-up with the appropriate local specialists.",
  },
  {
    num: "04",
    title: "Changes, Renewals, and Issue Resolution",
    badge: "Continuity",
    lead: "Prepare for contract changes and renewals before they disrupt commercial relationships.",
    body: "We coordinate routine reviews, document follow-up actions, and help parties address operating issues early, involving legal counsel when specialist advice is required.",
  },
];

const ADVANTAGES = [
  {
    title: "A Clear Local Point of Coordination",
    desc: "We keep communication moving between your team and local commercial partners, helping responsibilities and follow-up stay clear.",
  },
  {
    title: "Consistent Contract Oversight",
    desc: "Track milestones, obligations, and open issues throughout the commercial relationship rather than only at signing.",
  },
  {
    title: "Local Relationship Context",
    desc: "Understand local business practices and partner expectations while keeping your commercial objectives in view.",
  },
  {
    title: "Practical Follow-Through",
    desc: "Coordinate timely responses, reviews, and escalations so issues can be addressed before they affect delivery.",
  },
];

export default function ContractManagementDetail() {
  return (
    <ServiceLayout currentService="contract-management">
      {/* Hero Banner */}
      <section className="detail-hero">
        <img src={bannerImage} alt="Contract Management and Operations" className="detail-hero-bg" />
        <div className="detail-hero-overlay" />
        <div className="wrap detail-hero-content">
          <nav className="detail-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/services">Services</Link>
            <span className="sep">/</span>
            <span className="active">Contract Management &amp; Operations</span>
          </nav>

          <span className="detail-badge">Commercial Contracts &amp; Partnerships</span>

          <h1>Contract Management</h1>

          <p className="detail-hero-lede">
            Managing commercial contracts and partner relationships in the target market, from day-to-day coordination to performance tracking and renewals.
          </p>

          <div className="detail-hero-actions">
            <a href="#operating-model" className="btn btn-primary">
              Contract and Partner Oversight
            </a>
            <a href="#core-areas" className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
              Core Functional Areas
            </a>
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="meta-strip">
        <div className="wrap meta-grid">
          <div className="meta-item">
            <h4>Focus</h4>
            <p>Commercial Contract Management</p>
          </div>
          <div className="meta-item">
            <h4>Relationships</h4>
            <p>Local Commercial Partners</p>
          </div>
          <div className="meta-item">
            <h4>On-The-Ground Base</h4>
            <p>São Paulo, Mérida, Querétaro, Trichy</p>
          </div>
          <div className="meta-item">
            <h4>Client Value</h4>
            <p>Clearer Obligations and Follow-Through</p>
          </div>
        </div>
      </section>

      {/* Intro Narrative Section */}
      <section className="section intro-sec" id="operating-model">
        <div className="wrap">
          <p className="kicker">Commercial Contract Management</p>
          <div className="intro-quote-box">
            <h2>Keep local contracts and partner relationships on track.</h2>
            <p>
              Commercial agreements need active coordination after signing. We help companies manage responsibilities,
              milestones, partner communication, and follow-up in the target market.
            </p>
          </div>

          <div className="intro-paras">
            <p>
              Our team provides local coordination for commercial contracts and partner relationships.
            </p>
            <p>
              We help keep both sides aligned on agreed terms and commercial objectives, coordinating communication between
              your headquarters and local counterparties.
            </p>
            <p>
              When legal or regulatory advice is needed, we coordinate with the appropriate local specialists while keeping
              routine contract administration and partner follow-up moving.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Core Service Areas */}
      <section className="section steps-sec" id="core-areas">
        <div className="wrap">
          <div className="steps-head">
            <p className="kicker">Functional Capabilities</p>
            <h2>What We Manage in the Target Market</h2>
            <p>
              Four practical areas of commercial contract and partner relationship management:
            </p>
          </div>

          <div className="steps-grid">
            {SERVICE_AREAS.map((area) => (
              <article key={area.num} className="step-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span className="step-num-badge" style={{ margin: 0 }}>{area.num}</span>
                  <span style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".1em", color: "var(--map-orange)", background: "rgba(250,100,38,0.1)", padding: "4px 10px", borderRadius: "999px" }}>
                    {area.badge}
                  </span>
                </div>
                <h3>{area.title}</h3>
                <p style={{ fontWeight: "600", color: "var(--heading)", marginBottom: "10px", fontSize: "15px" }}>
                  {area.lead}
                </p>
                <p className="step-body" style={{ margin: 0 }}>{area.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Hire A Firm vs An Individual */}
      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <div className="steps-head">
            <p className="kicker">Strategic Advantage</p>
            <h2>Why Work With The Jai Group on Local Contracts?</h2>
          </div>

          <div className="steps-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            {ADVANTAGES.map((adv, idx) => (
              <div key={idx} className="blueprint-card" style={{ marginBottom: 0 }}>
                <h3 style={{ fontSize: "20px", marginBottom: "12px" }}>{adv.title}</h3>
                <p style={{ fontSize: "15px", lineHeight: "1.7", color: "#555", margin: 0 }}>{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-sec">
        <div className="wrap cta-box">
          <h2>Need Support Managing Local Contracts and Partners?</h2>
          <p>
            Talk to our team about coordinating commercial contracts and partner relationships in your target market.
          </p>
          <a href="mailto:info@thejaigroup.com" className="btn btn-primary">
            Discuss Contract Management
          </a>
        </div>
      </section>

      {/* Other Services Section */}
      <OtherServicesGrid currentId="contract-management" />
    </ServiceLayout>
  );
}
