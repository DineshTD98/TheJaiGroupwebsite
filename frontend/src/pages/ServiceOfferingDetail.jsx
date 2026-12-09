import React from "react";
import { Link, useParams } from "react-router-dom";
import ServiceLayout from "../components/ServiceLayout.jsx";
import bannerImage from "../assets/our-service-banner.jpg";

const OFFERINGS = {
  workshops: {
    id: "workshops",
    title: "Workshops",
    badge: "Market Intelligence",
    lede: "In-person, interactive market-intelligence workshops for companies exploring a new market.",
    meta: [
      ["Format", "In-person and interactive"],
      ["Audience", "Leadership and cross-functional teams"],
      ["Focus", "A specific target market"],
      ["Outcome", "A shared, evidence-informed market view"],
    ],
    introTitle: "Explore a new market together, with the right information in the room.",
    intro:
      "Our facilitated workshops give your team a structured way to examine a market, discuss opportunities and risks, and align on the questions to resolve before committing resources.",
    points: [
      ["Market context", "Review market structure, customer needs, industry dynamics, and relevant local considerations."],
      ["Opportunity discussion", "Explore where your capabilities, products, and goals could fit in the target market."],
      ["Interactive working session", "Bring decision-makers together to test assumptions, raise questions, and compare perspectives."],
      ["Clear next steps", "Capture key questions and potential follow-up actions for further market evaluation."],
    ],
    cta: "Plan a Market Workshop",
  },
  "guided-visits": {
    id: "guided-visits",
    title: "Guided Visits",
    badge: "First-hand Market View",
    lede:
      "Accompanied visits to specific countries, such as Mexico and Brazil, for top management weighing an investment, with meetings arranged to provide a first-hand view of the market.",
    meta: [
      ["Format", "Accompanied in-country visit"],
      ["Audience", "Top management and investment teams"],
      ["Preparation", "Meeting and itinerary coordination"],
      ["Outcome", "Direct exposure to the market"],
    ],
    introTitle: "Evaluate the market through direct conversations and on-the-ground context.",
    intro:
      "We help plan and accompany market visits for leadership teams considering an investment. Meetings are arranged around the questions that matter to the decision, so visitors can hear from relevant local businesses and stakeholders first-hand.",
    points: [
      ["Visit objectives", "Define the investment questions and local perspectives the team needs to explore."],
      ["Relevant meetings", "Coordinate introductions and meetings with appropriate local companies and stakeholders."],
      ["On-the-ground context", "Accompany the visit and help interpret local business practices and market realities."],
      ["Decision follow-up", "Summarize observations and identify issues for further assessment after the visit."],
    ],
    cta: "Arrange a Guided Visit",
  },
  "deep-tech-pilots": {
    id: "deep-tech-pilots",
    title: "Deep-Tech Use Cases & Pilots",
    badge: "Technology Validation",
    lede:
      "Define practical use cases for new technologies, then set up and run pilots with local partners.",
    meta: [
      ["Focus", "Technology use-case definition"],
      ["Partners", "Local organizations and ecosystems"],
      ["Execution", "Pilot setup and coordination"],
      ["Outcome", "Evidence to guide next-stage decisions"],
    ],
    introTitle: "Move from promising technology to a locally tested use case.",
    intro:
      "We work with technology providers and prospective users to identify relevant local problems, shape a practical use case, and coordinate a pilot with suitable partners in the target market.",
    points: [
      ["Use-case definition", "Connect technology capabilities to a clear local business need and measurable objective."],
      ["Partner identification", "Find and align with local organizations that can participate in or host a pilot."],
      ["Pilot design", "Define scope, roles, success measures, timelines, and operating requirements."],
      ["Pilot coordination", "Support partner coordination and execution, then capture findings to inform next steps."],
    ],
    cta: "Discuss a Technology Pilot",
  },
  "growth-scaling": {
    id: "growth-scaling",
    title: "Growth & Scaling",
    badge: "Market Expansion",
    lede: "Scale up operations after a successful pilot or market entry.",
    meta: [
      ["Starting point", "A successful pilot or market entry"],
      ["Focus", "Repeatable local operations"],
      ["Work", "Growth planning and execution support"],
      ["Outcome", "A stronger foundation for scale"],
    ],
    introTitle: "Build on early market success with a plan for sustainable scale.",
    intro:
      "After a pilot or initial market entry proves promising, we help teams identify what needs to change to grow reliably: operating capacity, partner relationships, commercial processes, and the priorities for the next stage.",
    points: [
      ["Scale-up priorities", "Identify the operational and commercial constraints that need to be addressed first."],
      ["Partner and channel readiness", "Strengthen local relationships and routes to market as activity grows."],
      ["Operating model", "Clarify the capabilities, responsibilities, and processes needed for expansion."],
      ["Growth roadmap", "Set practical milestones to guide the next stage of local operations."],
    ],
    cta: "Plan Your Next Growth Stage",
  },
  "funding-advisory": {
    id: "funding-advisory",
    title: "Funding Advisory",
    badge: "Fundraising Support",
    lede: "Fundraising support, including investor outreach and business plan development.",
    meta: [
      ["Focus", "Fundraising readiness"],
      ["Investor support", "Targeting and outreach"],
      ["Business planning", "Plan development and refinement"],
      ["Outcome", "Clearer fundraising materials and process"],
    ],
    introTitle: "Prepare your fundraising story and connect with relevant investors.",
    intro:
      "We support companies preparing to raise capital by helping develop their business plan, clarify the investment case, and organize targeted investor outreach suited to their business and funding objectives.",
    points: [
      ["Fundraising objectives", "Clarify capital requirements, use of funds, timing, and investor profile."],
      ["Business plan development", "Build or refine the business plan and supporting assumptions."],
      ["Investor outreach", "Identify relevant investor groups and support a focused outreach process."],
      ["Process coordination", "Help organize materials, conversations, and follow-up through the fundraising process."],
    ],
    cta: "Discuss Fundraising Support",
  },
};

export default function ServiceOfferingDetail() {
  const { offeringId } = useParams();
  const offering = Object.hasOwn(OFFERINGS, offeringId) ? OFFERINGS[offeringId] : null;

  if (!offering) {
    return (
      <ServiceLayout>
        <section className="section">
          <div className="wrap">
            <h1>Service not found</h1>
            <Link to="/services">View all services</Link>
          </div>
        </section>
      </ServiceLayout>
    );
  }

  return (
    <ServiceLayout currentService={offering.id}>
      <section className="detail-hero">
        <img src={bannerImage} alt="" className="detail-hero-bg" />
        <div className="detail-hero-overlay" />
        <div className="wrap detail-hero-content">
          <nav className="detail-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <Link to="/services">Services</Link>
            <span className="sep">/</span>
            <span className="active">{offering.title}</span>
          </nav>
          <span className="detail-badge">{offering.badge}</span>
          <h1>{offering.title}</h1>
          <p className="detail-hero-lede">{offering.lede}</p>
          <div className="detail-hero-actions">
            <a href="#service-details" className="btn btn-primary">Explore the Service</a>
            <Link to="/services" className="btn btn-ghost" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
              All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="meta-strip">
        <div className="wrap meta-grid">
          {offering.meta.map(([label, value]) => (
            <div className="meta-item" key={label}>
              <h4>{label}</h4>
              <p>{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section intro-sec" id="service-details">
        <div className="wrap">
          <p className="kicker">{offering.badge}</p>
          <div className="intro-quote-box">
            <h2>{offering.introTitle}</h2>
            <p>{offering.intro}</p>
          </div>
        </div>
      </section>

      <section className="section steps-sec">
        <div className="wrap">
          <div className="steps-head">
            <p className="kicker">What We Do</p>
            <h2>{offering.title}</h2>
          </div>
          <div className="steps-grid">
            {offering.points.map(([title, text], index) => (
              <article className="step-card" key={title}>
                <span className="step-num-badge">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p className="step-body">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-sec">
        <div className="wrap cta-box">
          <h2>Explore how {offering.title} can support your next step.</h2>
          <p>Talk with our team about your objectives, target market, and the support you need.</p>
          <a href={`mailto:info@thejaigroup.com?subject=${encodeURIComponent(offering.cta)}`} className="btn btn-primary">
            {offering.cta}
          </a>
        </div>
      </section>
    </ServiceLayout>
  );
}
