import React from "react";
import { Link } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import OtherServicesGrid from "../components/OtherServicesGrid.jsx";
import bannerImage from "../assets/strategy-1.jpg";
import graphicImage from "../assets/marketstrategy/mstrategy.jpg";
import client1 from "../assets/marketstrategy/1.png";
import client2 from "../assets/marketstrategy/2.png";
import client3 from "../assets/marketstrategy/3.png";
import client4 from "../assets/marketstrategy/4.png";

const OPERATIONAL_CHOICES = [
  {
    num: "01",
    title: "Product Portfolio & Feature Architecture",
    text: "Which specific products and configurations to launch first, and which tailored local features or certifications are necessary for immediate product-market fit.",
  },
  {
    num: "02",
    title: "Warranty & After-Sales Service Standards",
    text: "What warranty commitments, replacement timelines, and servicing infrastructure to establish to meet local buyer expectations without ballooning contingent liabilities.",
  },
  {
    num: "03",
    title: "Regulatory Norms & Statutory Compliance",
    text: "What specific regulatory norms, import clearances, environmental approvals, and local labeling guidelines need to be methodically satisfied prior to entry.",
  },
  {
    num: "04",
    title: "Sales Headcount & Compensation Models",
    text: "How many sales executives to hire in-market, how much to pay them in base versus performance incentives, and how to structure localized reporting hierarchies.",
  },
  {
    num: "05",
    title: "Warehousing, Logistics & Channel Strategy",
    text: "Whether to partner with third-party logistics (3PL) warehouses with direct dispatch, build regional storage, or engage master distributors for turnkey distribution.",
  },
  {
    num: "06",
    title: "Local Parts Sourcing & Assembly Models",
    text: "Which sub-components to source or manufacture locally versus importing from headquarters, optimizing duty structures like CKD/SKD while meeting local content rules.",
  },
];

const CLIENT_CASES = [
  {
    img: client1,
    title: "Indian Pharma in Mexico",
    desc: "Market entry strategy, COFEPRIS regulatory advisory, and distribution establishment in Mérida and Querétaro.",
  },
  {
    img: client2,
    title: "Colombian Conglomerate",
    desc: "Evaluation and business case development for entering the motorcycle manufacturing sector sourcing from India.",
  },
  {
    img: client3,
    title: "Brazilian Sportswear in India",
    desc: "Retail distribution channels, consumer value proposition, and Indian market entry feasibility.",
  },
  {
    img: client4,
    title: "US Coking Coal in India",
    desc: "Commercial entry model, industrial steel plant buyer relationships, and long-term supply contract structuring.",
  },
];

export default function MarketEntryDetail() {
  return (
    <ServiceLayout currentService="market-entry">
      {/* Hero Banner */}
      <section className="detail-hero">
        <img src={bannerImage} alt="Market Entry and Setup" className="detail-hero-bg" />
        <div className="detail-hero-overlay" />
        <div className="wrap detail-hero-content">
          <nav className="detail-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/services">Services</Link>
            <span className="sep">/</span>
            <span className="active">Market Entry &amp; Setup</span>
          </nav>

          <span className="detail-badge">Market Entry &amp; Operations</span>

          <h1>Market Entry &amp; Setup</h1>

          <p className="detail-hero-lede">
            Translating strategic ambition into concrete operational plans, techno-economic feasibility studies,
            and successful on-the-ground market launch.
          </p>

          <div className="detail-hero-actions">
            <a href="#business-plan" className="btn btn-primary">
              View Operational Plan
            </a>
            <a href="#client-cases" className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
              Client Case Studies
            </a>
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="meta-strip">
        <div className="wrap meta-grid">
          <div className="meta-item">
            <h4>Deliverable</h4>
            <p>Full-Fledged Business Plan</p>
          </div>
          <div className="meta-item">
            <h4>Financial Modeling</h4>
            <p>Sales, Cost &amp; Investment Projections</p>
          </div>
          <div className="meta-item">
            <h4>Governance</h4>
            <p>Board Communication Packages</p>
          </div>
          <div className="meta-item">
            <h4>Execution</h4>
            <p>Channel Setup &amp; Regulatory Path</p>
          </div>
        </div>
      </section>

      {/* Intro Narrative Section */}
      <section className="section intro-sec" id="business-plan">
        <div className="wrap">
          <p className="kicker">Operational Blueprint</p>
          <div className="intro-quote-box">
            <h2>Developing a rigorous Business Case and Techno-Economic Feasibility Plan.</h2>
            <p>
              Once the market opportunity and value architecture are ready, we partner with you to create an actionable
              operational plan for market entry. We develop a full-fledged business plan combining all commercial elements
              and establishing sales, cost, and investment projections with full sensitivity analysis.
            </p>
          </div>

          <div className="intro-paras">
            <p>
              This involves converting each strategic element into clear, concrete operational decisions and modeling how each choice
              directly influences sales velocity, gross margins, capital requirements, and payback timelines.
            </p>
            <p>
              We also work directly with executive sponsors to create board communications and investment committee presentations,
              securing the approvals and alignment required to advance with conviction.
            </p>
          </div>

          {/* Strategy Graphic if available */}
          <div style={{ marginTop: "40px", marginBottom: "20px", textAlign: "center" }}>
            <img
              src={graphicImage}
              alt="The Jai Group Market Strategy Architecture"
              style={{ maxWidth: "100%", borderRadius: "8px", border: "1px solid var(--line)", boxShadow: "0 6px 24px rgba(0,0,0,0.06)" }}
            />
          </div>
        </div>
      </section>

      {/* Operational Choices Grid */}
      <section className="section steps-sec">
        <div className="wrap">
          <div className="steps-head">
            <p className="kicker">Actionable Blueprint</p>
            <h2>Converting Strategy Into Concrete Operational Choices</h2>
            <p>
              Six critical decisions every company must resolve before deploying capital in a new geographic market:
            </p>
          </div>

          <div className="steps-grid">
            {OPERATIONAL_CHOICES.map((choice) => (
              <article key={choice.num} className="step-card">
                <span className="step-num-badge">{choice.num}</span>
                <h3>{choice.title}</h3>
                <p className="step-body" style={{ margin: 0 }}>{choice.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Client Cases from Deleted Site */}
      <section className="section clients-sec" id="client-cases">
        <div className="wrap">
          <div className="steps-head">
            <p className="kicker">Proven Track Record</p>
            <h2>Representative Market Entry Engagements</h2>
            <p>
              An illustrative selection of cross-border market entry business plans and techno-economic feasibility studies delivered by The Jai Group:
            </p>
          </div>

          <div className="client-cards-grid">
            {CLIENT_CASES.map((item, idx) => (
              <div key={idx} className="client-case-card">
                <img src={item.img} alt={item.title} />
                <h4 style={{ fontSize: "16px", marginBottom: "8px", color: "var(--heading)" }}>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-sec">
        <div className="wrap cta-box">
          <h2>Ready to Build Your Market Entry Business Case?</h2>
          <p>
            Leverage our operational templates, vetted local supplier networks, and financial models to ensure seamless
            market entry with zero guesswork.
          </p>
          <a href="mailto:info@thejaigroup.com" className="btn btn-primary">
            Speak to an Entry Advisor
          </a>
        </div>
      </section>

      {/* Other Services Section */}
      <OtherServicesGrid currentId="market-entry" />
    </ServiceLayout>
  );
}
