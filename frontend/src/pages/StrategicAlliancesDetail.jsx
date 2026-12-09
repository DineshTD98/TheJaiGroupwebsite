import React from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import OtherServicesGrid from "../components/OtherServicesGrid.jsx";
import bannerImage from "../assets/our-service-banner.jpg";

const PHASES = [
  {
    phase: "Phase 01",
    title: "Deal Sourcing & Target Identification",
    items: [
      {
        heading: "Target Search and Filtering:",
        body: "Establish ideal profiles for distributor candidates, strategic alliance partners, or acquisition targets and establish a search strategy by:",
        bullets: [
          "Identifying segments to search based on the strategic advantages and structural risks of each segment.",
          "Working directly with our local contacts and industry networks across Latin America, India, and the US to execute a proprietary bottom-up search strategy.",
        ],
      },
      {
        heading: "Developing a Tailored Pitch:",
        body: "Develop a customized teaser or confidential information memorandum that communicates your strategic proposition effectively to specific cohorts of sellers, buyers, or channel partners.",
      },
      {
        heading: "Filtering & Prioritization:",
        body: "Rigorously filter potential targets and rank prospects against commercial fit, synergy potential, management stability, and corporate governance standards.",
      },
    ],
  },
  {
    phase: "Phase 02",
    title: "Financial Evaluation & Deal Contours",
    items: [
      {
        heading: "Building a Valuation Model:",
        body: "To establish the financial basis of the transaction, an in-depth valuation and business case model is built to serve as the objective quantitative foundation for negotiations at every stage of the process.",
      },
      {
        heading: "Establishing a Term Sheet & Contours of the Deal:",
        body: "We work with prospects to structure the broad contours of a deal using the valuation model as an aid, documenting terms in a non-binding term sheet or MoU before embarking on an extensive due diligence exercise.",
      },
    ],
  },
  {
    phase: "Phase 03",
    title: "Comprehensive Due Diligence",
    items: [
      {
        heading: "Commercial & Business Due Diligence:",
        body: "Once the non-binding term sheet or MoU defining the broad contours is agreed upon, we execute comprehensive commercial and operational due diligence: verifying customer retention, supplier dependency, pricing power, and competitive differentiation.",
      },
      {
        heading: "Legal & Accounting Partner Oversight:",
        body: "We assist in shortlisting and directing top-tier local legal and accounting firms to conduct forensic financial, statutory, tax, and labor due diligence tailored to host-country regulatory frameworks.",
      },
    ],
  },
  {
    phase: "Phase 04",
    title: "Structuring Partnerships & Deal Closure",
    items: [
      {
        heading: "Negotiation Strategy & Execution:",
        body: "We formulate a tactical negotiation roadmap and actively participate in negotiations, integrating the due diligence findings directly into the valuation model to safeguard purchase price and indemnity terms.",
      },
      {
        heading: "Definitive Agreements & Deal Closure:",
        body: "On deal closure, we work alongside your legal counsel to review the Shareholders' Agreement (SHA), Share Purchase Agreement (SPA), or master distribution contracts, coordinating the administrative and statutory aspects of closing.",
      },
      {
        heading: "Joint Business Plan & Post-Merger Integration:",
        body: "We formally document synergy roadmaps and post-close operational milestones. In distributor searches and strategic alliances, this integration plan serves as the binding operational roadmap.",
      },
    ],
  },
];

export default function StrategicAlliancesDetail() {
  return (
    <ServiceLayout currentService="strategic-alliances">
      {/* Hero Banner */}
      <section className="detail-hero">
        <img src={bannerImage} alt="M&A and Strategic Alliances" className="detail-hero-bg" />
        <div className="detail-hero-overlay" />
        <div className="wrap detail-hero-content">
          <nav className="detail-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/services">Services</Link>
            <span className="sep">/</span>
            <span className="active">M&amp;A and Strategic Alliances</span>
          </nav>

          <span className="detail-badge">Cross-Border Deals</span>

          <h1>M&amp;A and Strategic Alliances</h1>

          <p className="detail-hero-lede">
            Deal-making across borders: identifying acquisition targets, structuring joint ventures,
            and aligning emerging-market capital with high-impact global opportunities.
          </p>

          <div className="detail-hero-actions">
            <a href="#deal-phases" className="btn btn-primary">
              View Deal Lifecycle
            </a>
            <a href="#approach" className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
              Our Client-Centric Approach
            </a>
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="meta-strip">
        <div className="wrap meta-grid">
          <div className="meta-item">
            <h4>Mandate Types</h4>
            <p>Buy-Side &amp; Strategic Alliances</p>
          </div>
          <div className="meta-item">
            <h4>Approach</h4>
            <p>Client-Focused, Not Deal-Driven</p>
          </div>
          <div className="meta-item">
            <h4>Full Lifecycle</h4>
            <p>Search, Diligence, SHA &amp; Integration</p>
          </div>
          <div className="meta-item">
            <h4>Geographies</h4>
            <p>India ⇄ Brazil ⇄ Mexico ⇄ US</p>
          </div>
        </div>
      </section>

      {/* Intro Narrative Section */}
      <section className="section intro-sec" id="approach">
        <div className="wrap">
          <p className="kicker">M&amp;A Advisory Philosophy</p>
          <div className="intro-quote-box">
            <h2>Constructing the ideal strategic choice rather than pushing transactions.</h2>
            <p>
              Sometimes entering a new market makes the most sense through the inorganic acquisition route or through a
              strategic alliance. Even in an organic entry, a distribution or channel partner is usually a decisive element.
              In a foreign market, such maneuvers become even more critical: choices are not easily obvious and evaluation
              is complicated by unfamiliar local business realities.
            </p>
          </div>

          <div className="intro-paras">
            <p>
              The Jai Group is your dedicated partner in navigating these complex processes of search, valuation,
              due diligence, and cross-border negotiations.
            </p>
            <p>
              Our approach is fundamentally different from that of a typical investment banker: we are <strong>client-focused</strong>,
              not deal-focused. For the client, we construct the ideal long-term business outcome rather than being wedded to closing
              any individual deal. Our compensation and engagement structures are aligned strictly with your strategic success.
              Most of our mandates are buy-side advisory, though we also undertake select sell-side mandates where strong cross-border
              strategic value can be unlocked.
            </p>
          </div>

          <div className="corridors-bar">
            <span className="label">Capabilities:</span>
            <span className="pill">Acquisition Target Sourcing</span>
            <span className="pill">Joint Ventures</span>
            <span className="pill">Master Distribution Partners</span>
            <span className="pill">Cross-Border Valuation</span>
            <span className="pill">Post-Merger Integration</span>
          </div>
        </div>
      </section>

      {/* 4 In-Depth Deal Phases */}
      <section className="section steps-sec" id="deal-phases">
        <div className="wrap">
          <div className="steps-head">
            <p className="kicker">The Four Deal Phases</p>
            <h2>End-to-End Cross-Border Transaction Management</h2>
            <p>
              How The Jai Group guides you from preliminary target profiling to contract closing and post-merger integration:
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {PHASES.map((p, idx) => (
              <div key={idx} className="blueprint-card" style={{ marginBottom: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", borderBottom: "1px solid var(--line)", paddingBottom: "14px" }}>
                  <span style={{ fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".12em", color: "var(--map-orange)" }}>
                    {p.phase}
                  </span>
                  <h3 style={{ fontSize: "22px", margin: 0 }}>{p.title}</h3>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  {p.items.map((item, itemIdx) => (
                    <div key={itemIdx} style={{ fontSize: "15px", lineHeight: "1.7", color: "#555" }}>
                      {item.heading && (
                        <strong style={{ color: "var(--heading)", display: "block", marginBottom: "4px" }}>
                          {item.heading}
                        </strong>
                      )}
                      <span>{item.body}</span>
                      {item.bullets && (
                        <ul className="bullet-list" style={{ marginTop: "10px" }}>
                          {item.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-sec">
        <div className="wrap cta-box">
          <h2>Looking for Acquisition Targets or Strategic Partners?</h2>
          <p>
            Connect with our M&amp;A team in São Paulo, Trichy, Mérida, Querétaro, or Silicon Valley for a confidential
            briefing on target availability and corridor dynamics.
          </p>
          <a href="mailto:info@thejaigroup.com" className="btn btn-primary">
            Initiate a M&amp;A Mandate Discussion
          </a>
        </div>
      </section>

      {/* Other Services Section */}
      <OtherServicesGrid currentId="strategic-alliances" />
    </ServiceLayout>
  );
}
