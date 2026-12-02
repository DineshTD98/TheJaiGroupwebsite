import React from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import OtherServicesGrid from "../components/OtherServicesGrid.jsx";
import bannerImage from "../assets/strategy-1.jpg";

const VALUE_STEPS = [
  {
    number: "1",
    title: "Segmentation of Value",
    questions: ["Who is playing in the market?", "Which problems are more profitable to solve?"],
    body: "This element is a variant of market segmentations that includes and transcends the end customer, examining total industry economics and profit pools.",
    exampleLabel: "Building Materials Case Study",
    example:
      "For a client in the building materials industry, we discovered that he had to focus on do-it-yourself consumers and remodellers rather than builders and architects, completely restructuring their commercial pipeline for higher margins.",
  },
  {
    number: "2",
    title: "Value Extraction Positioning",
    questions: ["How to better extract value in a unique way?", "Where does distinct competitive advantage lie?"],
    body: "This element focuses on the competitive advantage of market positioning against incumbent alternatives in the target territory.",
    exampleLabel: "Cosmetics & Consumer Goods Case Study",
    example:
      "We advised a cosmetics client expanding into Brazil to focus on time-saving options, such as fast-drying makeup, for the rapidly growing working women segment, where daily time constraints were a primary driver of willingness to pay.",
  },
  {
    number: "3",
    title: "Value Contract Design",
    questions: [
      "What to offer to the customer of choice?",
      "How best to price the offering?",
      "Who pays? Who consumes? Who influences? Who collects?",
    ],
    body: "Designing the commercial contract architecture, revenue models, incentive alignment, and pricing mechanisms for sustainable regional monetization.",
    exampleLabel: "Pharmaceutical Licensing Case Study",
    example:
      "For a pharma client executing international licensing deals, we evaluated the quantitative merits of trading off an upfront payment for higher long-term royalties and strategic brand equity ownership.",
  },
  {
    number: "4",
    title: "Value Architecture Delivery",
    questions: ["How best to deliver on the brand promise?", "How should cross-border supply chains be designed?"],
    body: "We assist on critical questions of supply chain design, tariff optimization, manufacturing footprints, and local fulfillment logistics.",
    exampleLabel: "Automotive & Industrial Sourcing Case Study",
    example:
      "For automotive and motorcycle clients in Latin America looking to source engines and components from India, we engineered Completely Knocked Down (CKD) assembly strategies to optimize cross-border tariff and tax impacts.",
  },
];

export default function StrategyConsultingDetail() {
  return (
    <ServiceLayout currentService="strategy-consulting">
      {/* Hero Banner */}
      <section className="detail-hero">
        <img src={bannerImage} alt="Strategy Consulting" className="detail-hero-bg" />
        <div className="detail-hero-overlay" />
        <div className="wrap detail-hero-content">
          <nav className="detail-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/services">Services</Link>
            <span className="sep">/</span>
            <span className="active">Strategy Consulting</span>
          </nav>

          <span className="detail-badge">Strategy &amp; Advisory</span>

          <h1>Strategy Consulting: Value Architecture</h1>

          <p className="detail-hero-lede">
            Maximizing returns while minimizing cross-border risks through proprietary value architecture,
            tailored go-to-market strategies, and an overarching internationalization vision.
          </p>

          <div className="detail-hero-actions">
            <a href="#value-framework" className="btn btn-primary">
              View Value Architecture
            </a>
            <Link to="/services/market-entry" className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
              Market Entry Execution
            </Link>
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="meta-strip">
        <div className="wrap meta-grid">
          <div className="meta-item">
            <h4>Methodology</h4>
            <p>Proprietary Value Architecture</p>
          </div>
          <div className="meta-item">
            <h4>Advisory Horizon</h4>
            <p>Go-to-Market &amp; 3-5 Year Vision</p>
          </div>
          <div className="meta-item">
            <h4>Key Output</h4>
            <p>Commercial Positioning &amp; Pricing Model</p>
          </div>
          <div className="meta-item">
            <h4>Core Corridors</h4>
            <p>India ⇄ US ⇄ Latin America</p>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section intro-sec">
        <div className="wrap">
          <p className="kicker">Strategic Advisory</p>
          <div className="intro-quote-box">
            <h2>Crafting the strategic vision that drives your internationalization effort.</h2>
            <p>
              Once you have narrowed down on which markets to enter, we work alongside your board and executive leadership
              to develop a bulletproof strategy for entering and winning in the market. We follow our own proprietary value
              architecture methodology, broadly adapted from cutting-edge academic research on global competitive advantage.
            </p>
          </div>

          <div className="intro-paras">
            <p>
              Entering foreign markets without a differentiated value architecture often leads to margin erosion, channel friction,
              and prolonged payback horizons. Our advisory engagements help companies clearly define where they will play,
              how they will win, and how value will be captured and protected against local and multinational incumbents.
            </p>
            <p>
              Our process aligns corporate aspirations with operational feasibility, establishing clear risk-mitigation parameters
              and quantitative targets for global expansion.
            </p>
          </div>

          <div className="corridors-bar">
            <span className="label">Focus Capabilities:</span>
            <span className="pill">Go-to-market Design</span>
            <span className="pill">Value Architecture Delivery</span>
            <span className="pill">Internationalization Vision</span>
            <span className="pill">Risk &amp; Return Optimization</span>
          </div>
        </div>
      </section>

      {/* 4 Value Architecture Steps */}
      <section className="section steps-sec" id="value-framework">
        <div className="wrap">
          <div className="steps-head">
            <p className="kicker">Proprietary Framework</p>
            <h2>The Four Elements of Value Architecture</h2>
            <p>
              Our four-step methodology ensures every aspect of your cross-border strategy is cohesive, defensible, and profitable:
            </p>
          </div>

          <div className="steps-grid">
            {VALUE_STEPS.map((step) => (
              <article key={step.number} className="step-card">
                <span className="step-num-badge">{step.number}</span>
                <h3>{step.title}</h3>

                <ul className="step-questions">
                  {step.questions.map((q, idx) => (
                    <li key={idx}>{q}</li>
                  ))}
                </ul>

                {step.body && <p className="step-body">{step.body}</p>}

                <div className="step-example">
                  <strong>{step.exampleLabel}</strong>
                  {step.example}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Synergy Box */}
      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <div className="blueprint-card" style={{ maxWidth: "900px", margin: "0 auto", background: "#fbf9f6" }}>
            <p className="kicker" style={{ marginBottom: "10px" }}>Bridging Strategy with Implementation</p>
            <h3>From Value Architecture to Operational Execution</h3>
            <p style={{ fontSize: "16px", lineHeight: "1.7", color: "#555", marginBottom: "24px" }}>
              A strategy document is only as effective as the operational choices it empowers. Once your Value Architecture
              is established, our team bridges the gap to market entry execution—translating high-level positioning into detailed
              business cases, headcount planning, partner selection, and governance approval models.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <Link to="/services/market-entry" className="btn btn-primary">
                Explore Market Entry &amp; Setup →
              </Link>
              <Link to="/services/strategic-alliances" className="btn btn-ghost">
                Explore M&amp;A &amp; Strategic Alliances
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-sec">
        <div className="wrap cta-box">
          <h2>Shape Your International Strategy With Proven Advisors</h2>
          <p>
            Partner with senior advisors who combine rigorous corporate strategy backgrounds with decades of on-the-ground
            execution across India, Latin America, and North America.
          </p>
          <a href="mailto:info@thejaigroup.com" className="btn btn-primary">
            Request a Strategy Consultation
          </a>
        </div>
      </section>

      {/* Other Services Section */}
      <OtherServicesGrid currentId="strategy-consulting" />
    </ServiceLayout>
  );
}
