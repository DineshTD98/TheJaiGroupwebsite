import React from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import OtherServicesGrid from "../components/OtherServicesGrid.jsx";
import bannerImage from "../assets/bruno-cervera-923_XGZsOlU-unsplash.jpg";

const MARKETING_PILLARS = [
  {
    num: "01",
    title: "Cross-Border Brand Localization",
    badge: "Branding & Messaging",
    lead: "Adapting your corporate identity and messaging for local cultural resonance and commercial credibility.",
    body: "Direct translation fails when nuance matters. We adapt your value proposition, product messaging, and visual assets into Portuguese, Spanish, or English, ensuring your brand reads like an established local authority rather than an unfamiliar foreign entrant.",
  },
  {
    num: "02",
    title: "Multi-Channel B2B & B2C Inbound Acquisition",
    badge: "Lead Generation",
    lead: "High-intent customer acquisition through localized digital campaigns across target regions.",
    body: "We structure targeted performance advertising campaigns across Google Search, LinkedIn Ads, regional industry directories, and programmatic networks in Latin America to generate a steady stream of qualified inbound buyer inquiries.",
  },
  {
    num: "03",
    title: "Regional SEO & Multilingual Content Architecture",
    badge: "Organic Search",
    lead: "Dominating local search queries and building organic discovery for high-value keywords.",
    body: "Local buyers search differently. We conduct native in-country keyword research, structure search engine optimized landing pages, and author technical whitepapers and industry case studies tailored to enterprise search algorithms in regional languages.",
  },
  {
    num: "04",
    title: "Conversion Architecture & Pipeline Enablement",
    badge: "Sales Alignment",
    lead: "Connecting digital interest directly into commercial conversations and qualified sales pipeline.",
    body: "In Latin American markets, sales cycles often rely on rapid direct communication, including WhatsApp Business in Brazil and Mexico. We implement CRM tracking, automated routing, and lead-scoring workflows that feed directly to your local sales team.",
  },
];

export default function DigitalMarketingDetail() {
  return (
    <ServiceLayout currentService="digital-marketing">
      {/* Hero Banner */}
      <section className="detail-hero">
        <img src={bannerImage} alt="Digital Marketing Support in Latin America" className="detail-hero-bg" />
        <div className="detail-hero-overlay" />
        <div className="wrap detail-hero-content">
          <nav className="detail-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/services">Services</Link>
            <span className="sep">/</span>
            <span className="active">Digital Marketing Support in Latin America</span>
          </nav>

          <span className="detail-badge">Latin America</span>

          <h1>Digital Marketing Support in Latin America</h1>

          <p className="detail-hero-lede">
            Build your brand's digital visibility and generate high-intent customer demand across Latin American markets.
          </p>

          <div className="detail-hero-actions">
            <a href="#marketing-pillars" className="btn btn-primary">
              View Growth Pillars
            </a>
            <Link to="/services/contract-management" className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
              Local Operations
            </Link>
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="meta-strip">
        <div className="wrap meta-grid">
          <div className="meta-item">
            <h4>Core Objective</h4>
            <p>Immediate In-Market Discovery</p>
          </div>
          <div className="meta-item">
            <h4>Languages Supported</h4>
            <p>Portuguese and Spanish</p>
          </div>
          <div className="meta-item">
            <h4>Channels</h4>
            <p>Search, LinkedIn, WhatsApp &amp; Regional Media</p>
          </div>
          <div className="meta-item">
            <h4>Outcome</h4>
            <p>High-Intent Inbound Pipeline</p>
          </div>
        </div>
      </section>

      {/* Intro Narrative Section */}
      <section className="section intro-sec">
        <div className="wrap">
          <p className="kicker">Digital Marketing in Latin America</p>
          <div className="intro-quote-box">
            <h2>Building regional visibility and pipeline before competitors react.</h2>
            <p>
              Entering Latin American markets requires local credibility and customer awareness. We help brands
              build a presence and capture high-intent inquiries by adapting digital strategy to regional platforms,
              languages, and commercial habits.
            </p>
          </div>

          <div className="intro-paras">
            <p>
              Generic international marketing can overlook local platform preferences, search intent, and cultural trust cues.
              Our regional support aligns campaigns, content, and lead follow-up with the way customers and partners discover
              businesses across Latin America.
            </p>
          </div>

          <div className="corridors-bar">
            <span className="label">Growth Capabilities:</span>
            <span className="pill">Localized Brand Positioning</span>
            <span className="pill">B2B Performance Lead Gen</span>
            <span className="pill">Regional SEO Strategy</span>
            <span className="pill">In-Country Conversion Funnels</span>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars Grid */}
      <section className="section steps-sec" id="marketing-pillars">
        <div className="wrap">
          <div className="steps-head">
            <p className="kicker">Strategic Pillars</p>
            <h2>Our Latin America Digital Marketing Support</h2>
            <p>
              Four targeted capabilities that drive measurable inbound commercial interest across Latin America:
            </p>
          </div>

          <div className="steps-grid">
            {MARKETING_PILLARS.map((pillar) => (
              <article key={pillar.num} className="step-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span className="step-num-badge" style={{ margin: 0 }}>{pillar.num}</span>
                  <span style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".1em", color: "var(--map-orange)", background: "rgba(250,100,38,0.1)", padding: "4px 10px", borderRadius: "999px" }}>
                    {pillar.badge}
                  </span>
                </div>
                <h3>{pillar.title}</h3>
                <p style={{ fontWeight: "600", color: "var(--heading)", marginBottom: "10px", fontSize: "15px" }}>
                  {pillar.lead}
                </p>
                <p className="step-body" style={{ margin: 0 }}>{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-sec">
        <div className="wrap cta-box">
          <h2>Accelerate Your Inbound Discovery in New Markets</h2>
          <p>
            Partner with our growth marketing team to architect multilingual campaigns, optimize regional search visibility,
            and fuel your overseas sales pipeline.
          </p>
          <a href="mailto:info@thejaigroup.com" className="btn btn-primary">
            Request a Growth Consultation
          </a>
        </div>
      </section>

      {/* Other Services Section */}
      <OtherServicesGrid currentId="digital-marketing" />
    </ServiceLayout>
  );
}
