import React from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import OtherServicesGrid from "../components/OtherServicesGrid.jsx";
import bannerImage from "../assets/iStock-637367232-1.jpg";

const SERVICE_AREAS = [
  {
    num: "01",
    title: "Sales and Marketing Execution",
    badge: "Commercial",
    lead: "We not only structure channels and appoint regional distributors, but also manage and oversee them daily.",
    body: "In high-value B2B enterprise negotiations, our local senior directors double up as your on-site sales force, leading key customer meetings, managing localized pricing negotiations, and driving pipeline conversion on the ground.",
  },
  {
    num: "02",
    title: "Local Operations & Logistics Management",
    badge: "Operations",
    lead: "From factory site selection to warehousing and logistics, ensuring day-to-day operations launch smoothly.",
    body: "We assist client managers based at headquarters by providing dedicated in-country operational execution: identifying suitable warehouse and industrial sites, negotiating 3PL contracts, clearing customs bottlenecks, and setting up after-sales service centers.",
  },
  {
    num: "03",
    title: "Talent Acquisition & Team Building",
    badge: "Talent",
    lead: "Attracting quality executive talent in a distant, competitive market for an expanding global brand.",
    body: "Hiring top performers in a foreign market without an established local brand footprint is notoriously challenging. Our regional reputation, established presence, and network of trusted executives help attract and inspire elite local professionals to join your team.",
  },
  {
    num: "04",
    title: "Tax Structures, Accounting & Regulatory Oversight",
    badge: "Governance",
    lead: "Navigating complex local regulatory environments and tax regimes across emerging economies.",
    body: "Regulations, import duties, and tax planning (such as Brazilian ICMS or Indian GST) are pivotal to protecting gross margins. We rigorously vet, select, and manage local accounting, tax, and legal professionals to ensure complete statutory compliance without overpaying.",
  },
];

const ADVANTAGES = [
  {
    title: "A Multidisciplinary Firm, Not a Single Hire",
    desc: "Single country managers are rarely both deeply analytical and creative, detail-oriented and visionary, operational and strategic. Hiring The Jai Group gives you access to a complete multi-skilled advisory team for the price of one manager.",
  },
  {
    title: "Immediate Operational Readiness",
    desc: "Bypass the 6-12 month lag of setting up foreign legal entities, leasing commercial premises, and navigating statutory incorporation before generating a single dollar of sales revenue.",
  },
  {
    title: "Bilingual & Bicultural Bridges",
    desc: "Our directors operate seamlessly between headquarters culture and target territory business customs in English, Portuguese, Spanish, Hindi, and Tamil.",
  },
  {
    title: "Pay-for-Performance Flexibility",
    desc: "Scale your local commitment up or down as revenues materialize. Transition smoothly to a permanent internal subsidiary once scale is achieved.",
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

          <span className="detail-badge">Local Operating Partner</span>

          <h1>Contract Management &amp; Operations</h1>

          <p className="detail-hero-lede">
            Acting as your dedicated in-country operating partner: managing sales, distribution channels,
            logistics, talent recruitment, and regulatory compliance on the ground.
          </p>

          <div className="detail-hero-actions">
            <a href="#operating-model" className="btn btn-primary">
              The Firm As Country Manager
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
            <h4>Operating Model</h4>
            <p>Firm-as-a-Country-Manager</p>
          </div>
          <div className="meta-item">
            <h4>Functional Scope</h4>
            <p>Sales, Ops, Logistics &amp; Legal</p>
          </div>
          <div className="meta-item">
            <h4>On-The-Ground Base</h4>
            <p>São Paulo, Mérida, Querétaro, Trichy</p>
          </div>
          <div className="meta-item">
            <h4>Client Value</h4>
            <p>Immediate Local Operational Scale</p>
          </div>
        </div>
      </section>

      {/* Intro Narrative Section */}
      <section className="section intro-sec" id="operating-model">
        <div className="wrap">
          <p className="kicker">The Operating Dilemma</p>
          <div className="intro-quote-box">
            <h2>Solving the 'Chicken-or-Egg' dilemma of establishing foreign operations.</h2>
            <p>
              Because many of our clients are market challengers, they operate like start-ups in a new geography despite
              being prominent leaders in their domestic market. Deciding whether to set up a full local presence is almost
              always a chicken-or-egg problem: how do you justify expensive recruitment, overseas entity incorporation,
              and multinational compliance before establishing proven revenue from the country?
            </p>
          </div>

          <div className="intro-paras">
            <p>
              The Jai Group offers an agile, battle-tested solution: <strong>You hire our company to become your local Country Manager.</strong>
            </p>
            <p>
              Instead of relying on an isolated individual, you hire an entire firm. This unlocks immense advantages: how often
              do executive teams wish their foreign managers possessed all the opposing qualities—analytical and creative,
              detail-oriented and visionary, people-driven and task-oriented, deeply local yet intuitively aligned with corporate HQ?
            </p>
            <p>
              Hiring us makes those paradoxical demands logical. Not only are our managers well-rounded, but we deploy specialists
              across sales, regulatory, supply chain, and talent functions to get the entire job done, while you pay for a single engagement.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Core Service Areas */}
      <section className="section steps-sec" id="core-areas">
        <div className="wrap">
          <div className="steps-head">
            <p className="kicker">Functional Capabilities</p>
            <h2>What We Manage as Your Local Country Operating Partner</h2>
            <p>
              Four foundational operational pillars we handle in-market on your behalf:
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
            <h2>Why Leading Corporates Hire The Jai Group As Country Manager</h2>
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
          <h2>Need an Immediate On-The-Ground Team in Latin America or India?</h2>
          <p>
            Discover how The Jai Group can serve as your turnkey country operating team, managing operations,
            sales pipelines, and compliance from day one.
          </p>
          <a href="mailto:info@thejaigroup.com" className="btn btn-primary">
            Discuss Country Management Engagement
          </a>
        </div>
      </section>

      {/* Other Services Section */}
      <OtherServicesGrid currentId="contract-management" />
    </ServiceLayout>
  );
}
