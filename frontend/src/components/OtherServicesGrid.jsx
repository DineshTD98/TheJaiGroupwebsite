import React from "react";
import { Link } from "react-router-dom";

export const ALL_SERVICES = [
  {
    id: "workshops",
    title: "Workshops",
    badge: "Market Intelligence",
    path: "/services/workshops",
    desc: "In-person, interactive market-intelligence workshops for companies exploring a new market.",
    tags: ["In-person", "Interactive"],
  },
  {
    id: "guided-visits",
    title: "Guided Visits",
    badge: "First-hand Market View",
    path: "/services/guided-visits",
    desc: "Accompanied visits to specific countries for top management weighing an investment, with meetings arranged for first-hand market insight.",
    tags: ["Accompanied", "Meetings arranged"],
  },
  {
    id: "contract-management",
    title: "Contract Management",
    badge: "Commercial Contracts",
    path: "/services/contract-management",
    desc: "Managing commercial contracts and partner relationships in the target market.",
    tags: ["Contracts", "Partner relationships"],
  },
  {
    id: "ma-advisory",
    title: "M&A Advisory",
    badge: "Cross-Border Deals",
    path: "/services/ma-advisory",
    desc: "Support with identifying, structuring and executing mergers and acquisitions.",
    tags: ["Target identification", "Structuring", "Execution"],
  },
  {
    id: "deep-tech-pilots",
    title: "Deep-Tech Use Cases & Pilots",
    badge: "Technology Validation",
    path: "/services/deep-tech-pilots",
    desc: "Defining use cases for new technologies, then setting up and running pilots with local partners.",
    tags: ["Use cases", "Local pilots"],
  },
  {
    id: "growth-scaling",
    title: "Growth & Scaling",
    badge: "Market Expansion",
    path: "/services/growth-scaling",
    desc: "Scaling up operations after a successful pilot or market entry.",
    tags: ["Scale-up", "Operations"],
  },
  {
    id: "funding-advisory",
    title: "Funding Advisory",
    badge: "Fundraising Support",
    path: "/services/funding-advisory",
    desc: "Fundraising support, including investor outreach and business plan development.",
    tags: ["Investor outreach", "Business plans"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Support in Latin America",
    badge: "Latin America",
    path: "/services/digital-marketing",
    desc: "Digital marketing support to build visibility and demand in Latin American markets.",
    tags: ["Regional marketing", "Digital growth"],
  },
  {
    id: "strategy-consulting",
    title: "Strategy Consulting",
    badge: "On request",
    path: "/services/strategy-consulting",
    desc: "Available as a secondary or on-request service for tailored international growth strategy.",
    tags: ["Secondary service", "On request"],
  },
];

export default function OtherServicesGrid({ currentId = "" }) {
  const others = ALL_SERVICES.filter((s) => s.id !== currentId);

  return (
    <section className="section other-services-sec">
      <div className="wrap">
        <p className="kicker">How We Help Companies</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "16px", marginBottom: "36px" }}>
          <h2>Other Service Capabilities</h2>
          <Link to="/services" style={{ color: "var(--map-orange)", fontWeight: "600", fontSize: "14px", textDecoration: "none" }}>
            View Full Services Overview →
          </Link>
        </div>

        <div className="other-services-grid">
          {others.slice(0, 3).map((item) => (
            <Link key={item.id} to={item.path} className="other-card">
              <span className="badge">{item.badge}</span>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
              <div className="action">
                <span>Explore capability</span>
                <span aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
