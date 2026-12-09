import React, { useState } from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import OtherServicesGrid from "../components/OtherServicesGrid.jsx";
import bannerImage from "../assets/market-strategy-banner.jpg";

const SCAN_BULLETS = [
  {
    title: "Prioritizing the Right Market First",
    text: "Often the first step to engaging with new markets and/or opportunities is to decide which ones make sense for your company. This may be more important in an emerging market scenario or when you are evaluating opportunities in new technologies.",
  },
  {
    title: "Uncovering Growth via Conglomerate & Diversified Models",
    text: "Emerging markets such as India, Brazil, and Mexico provide new ways of growing your business, sometimes through related/unrelated diversification. For example, conglomerates with very diversified businesses are common even among multinationals in countries such as India (e.g. ITC – subsidiary of British American Tobacco who is in the Hotel business).",
  },
  {
    title: "Accounting for Local Market Nuances & Industry Realities",
    text: "Even for your core business, a straightforward evaluation may not make sense due to the local dynamics of the industry and country-specific realities/risks. A large middle class and a breakfast-eating culture have not resulted in the success of cornflakes in India. Despite being a more advanced country, building products have a much smaller market in the United States as a proportion of the total market compared to a country like Brazil.",
  },
  {
    title: "Avoiding the Cultural & Geographical Proximity Trap",
    text: "Our opportunity scan provides you with a quick analysis of where the real opportunities exist and in which market, ensuring your leadership team doesn’t spread itself too thin analyzing all emerging market opportunities or make the wrong choice because of superficial cultural or geographical proximity.",
  },
  {
    title: "Fact-Based Country-Industry-Opportunity Matrix",
    text: "This standard consulting offering from The Jai Group allows you to arrive at a fact-based and consensual answer working as a team with your senior executives, tempered by our seasoned judgment from years of doing business in these geographies. Our process combines an outside-in perspective of rapid industry metrics across multiple markets with an inside-out audit of your organization’s capabilities and readiness. The result is a country–industry–opportunity matrix that delivers a high-conviction shortlist of markets to pursue.",
  },
  {
    title: "Top-Down Landscaping for New Technologies & IoT",
    text: "This top-down opportunity scan also works while navigating businesses built around new technologies. Imagine a manufacturing company wanting to enter the IoT space through a connected partner. Quick top-down landscaping of the technology space around IoT along with business models will provide a broad estimate of where it is possible to find white space or an attractive market segment.",
  },
];

const MODULES = [
  {
    id: "guided-visit",
    title: "Guided Visit: Experiential Look-and-Feel",
    badge: "Module 01",
    summary:
      "In addition to getting an analytical perspective on new markets, most clients also want an immersive experience to get a look-and-feel perspective.",
    detail:
      "This follow-up module involves arranging an executive visit to a new emerging market geography or a technology cluster where client leaders are exposed directly to prospective customers, partners, suppliers, industry experts, and government regulators to provide experiential inputs on real-world opportunities. In select cases, we also offer this as a stand-alone advisory project.",
  },
  {
    id: "synthesis-workshop",
    title: "Synthesis Workshop: Shortlisting & Consensus",
    badge: "Module 02",
    summary:
      "Synthesizing the analytical and experiential learnings of the opportunity scan and guided visit into one coherent, actionable worldview.",
    detail:
      "The end output of our synthesis workshop is to shortlist the most viable markets and specific commercial opportunities, while formally identifying regulatory, distribution, and structural challenges that need to be systematically addressed in follow-on deep dives.",
  },
  {
    id: "deep-dive",
    title: "Deep Dive: Techno-Economic Feasibility",
    badge: "Module 03",
    summary:
      "Building a high-conviction business case and evaluating the techno-economic feasibility of prioritized country-industry combinations.",
    detail:
      "Once prioritized country–industry–technology combinations are determined, we delve deeper to build robust unit economics, examine local competitive moats, formulate regulatory pathways, and outline feasibility models. This module establishes the concrete foundation upon which your overarching market entry strategy is executed.",
  },
];

export default function EmergingMarketsDetail() {
  const [openAccordion, setOpenAccordion] = useState(0);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <ServiceLayout currentService="emerging-markets">
      {/* Hero Banner */}
      <section className="detail-hero">
        <img src={bannerImage} alt="Emerging Markets" className="detail-hero-bg" />
        <div className="detail-hero-overlay" />
        <div className="wrap detail-hero-content">
          <nav className="detail-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/services">Services</Link>
            <span className="sep">/</span>
            <span className="active">Emerging Markets Opportunity Scan</span>
          </nav>

          <span className="detail-badge">Market Intelligence &amp; Advisory</span>

          <h1>Emerging Markets Opportunity Scan</h1>

          <p className="detail-hero-lede">
            A structured, analytical scan across emerging markets and technology frontiers to identify where your products,
            services, or capital have the highest probability of outsized success.
          </p>

          <div className="detail-hero-actions">
            <a href="#scan-details" className="btn btn-primary">
              Explore The Methodology
            </a>
            <Link to="/services" className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
              All Services Overview
            </Link>
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="meta-strip">
        <div className="wrap meta-grid">
          <div className="meta-item">
            <h4>Primary Corridors</h4>
            <p>India ⇄ Brazil ⇄ Mexico ⇄ US</p>
          </div>
          <div className="meta-item">
            <h4>Typical Engagement</h4>
            <p>4 – 8 Weeks Structured Scan</p>
          </div>
          <div className="meta-item">
            <h4>Key Deliverable</h4>
            <p>Country-Industry-Opportunity Matrix</p>
          </div>
          <div className="meta-item">
            <h4>Core Objective</h4>
            <p>De-Risk Entry &amp; Identify White Spaces</p>
          </div>
        </div>
      </section>

      {/* Executive Overview Section */}
      <section className="section intro-sec" id="scan-details">
        <div className="wrap">
          <p className="kicker">Strategic Overview</p>
          <div className="intro-quote-box">
            <h2>Finding the right market before committing capital and organizational focus.</h2>
            <p>
              Whether you are a diversified conglomerate or a focused, single-business-line enterprise, The Jai Group
              provides a proprietary diagnostic product line to quickly scan opportunities across multiple verticals and
              geographies to pinpoint highest-potential avenues for sustainable international growth.
            </p>
          </div>

          <div className="intro-paras">
            <p>
              Entering emerging markets is rarely a simple copy-paste exercise. Growth requires an nuanced understanding
              of local industry value chains, channel economics, customer habits, and regulatory realities that rarely reflect
              traditional Western or domestic paradigms.
            </p>
            <p>
              We combine a top-down, fact-and-analysis-oriented opportunity scan module with an experiential guided visit
              to produce an evidence-backed synthesis for executive boards and strategy leadership.
            </p>
          </div>

          <div className="corridors-bar">
            <span className="label">Active Corridors:</span>
            <span className="pill">India</span>
            <span className="pill">Brazil</span>
            <span className="pill">Mexico</span>
            <span className="pill">Silicon Valley &amp; USA</span>
            <span className="pill">Latin America Region</span>
          </div>
        </div>
      </section>

      {/* 6 Rapid Opportunity Scan Pillars */}
      <section className="section steps-sec">
        <div className="wrap">
          <div className="steps-head">
            <p className="kicker">Core Diagnostic Framework</p>
            <h2>The Rapid Opportunity Scan Process</h2>
            <p>
              Six critical analytical dimensions we evaluate to ensure your company avoids costly trial-and-error in emerging economies:
            </p>
          </div>

          <div className="steps-grid">
            {SCAN_BULLETS.map((item, idx) => (
              <article key={idx} className="step-card">
                <span className="step-num-badge">{idx + 1}</span>
                <h3>{item.title}</h3>
                <p className="step-body">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Follow-up Modules (Accordion) */}
      <section className="section accordion-sec">
        <div className="wrap">
          <div className="steps-head" style={{ marginBottom: "32px" }}>
            <p className="kicker">Engagement Modules</p>
            <h2>From Rapid Scan to Actionable Execution</h2>
            <p>
              Follow-on project modules that take clients from analytical data to boots-on-the-ground certainty:
            </p>
          </div>

          <div className="accordion-list">
            {MODULES.map((mod, idx) => {
              const isOpen = openAccordion === idx;
              return (
                <div key={mod.id} className="accordion-item">
                  <button
                    type="button"
                    className={`accordion-btn ${isOpen ? "open" : ""}`}
                    onClick={() => toggleAccordion(idx)}
                    aria-expanded={isOpen}
                  >
                    <div className="accordion-title">
                      <span className="accordion-idx">{mod.badge}</span>
                      <span>{mod.title}</span>
                    </div>
                    <span className="accordion-icon">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="accordion-content">
                      <p style={{ fontWeight: 600, color: "var(--heading)", marginBottom: "10px" }}>
                        {mod.summary}
                      </p>
                      <p>{mod.detail}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-sec">
        <div className="wrap cta-box">
          <h2>Ready to Evaluate Your Emerging Market Opportunities?</h2>
          <p>
            Schedule a confidential discovery session with our cross-border advisory partners in Trichy, São Paulo,
            Mérida, Querétaro, or Silicon Valley.
          </p>
          <a href="mailto:info@thejaigroup.com" className="btn btn-primary">
            Initiate an Opportunity Scan
          </a>
        </div>
      </section>

      {/* Other Services Section */}
      <OtherServicesGrid currentId="emerging-markets" />
    </ServiceLayout>
  );
}
