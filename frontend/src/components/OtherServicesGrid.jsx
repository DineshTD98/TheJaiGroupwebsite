import React from "react";
import { Link } from "react-router-dom";

export const ALL_SERVICES = [
  {
    id: "emerging-markets",
    title: "Emerging Markets Opportunity Scan",
    badge: "Market Intelligence",
    path: "/services/emerging-markets",
    desc: "A structured scan of emerging markets to find where your products, services or capital have the strongest opportunity, before you commit to a market.",
    tags: ["India", "Brazil", "Mexico", "Latin America"],
  },
  {
    id: "strategy-consulting",
    title: "Strategy Consulting",
    badge: "Strategy & Advisory",
    path: "/services/strategy-consulting",
    desc: "We help your company maximize returns while minimizing risks, design innovative go-to-market approaches, and create the vision driving internationalization.",
    tags: ["Go-to-market", "Vision", "Risk & returns"],
  },
  {
    id: "market-entry",
    title: "Market Entry & Setup",
    badge: "Market Entry",
    path: "/services/market-entry",
    desc: "We analyse and prioritise new market opportunities, guide immersive visits, synthesise findings and run deep-dive studies for robust market entry.",
    tags: ["Business plan", "Immersive visits", "Deep-dive"],
  },
  {
    id: "strategic-alliances",
    title: "M&A and Strategic Alliances",
    badge: "Cross-Border Deals",
    path: "/services/strategic-alliances",
    desc: "Deal-making across borders: finding acquisition targets and alliance partners, and connecting emerging-market capital with opportunities.",
    tags: ["Acquisitions", "Joint ventures", "Partner search"],
  },
  {
    id: "contract-management",
    title: "Contract Management & Operations",
    badge: "Local Operations",
    path: "/services/contract-management",
    desc: "Country management for companies entering a new geography. We act as your local operating team managing sales, logistics, talent and compliance.",
    tags: ["Local operations", "Sales", "Talent", "Compliance"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Growth",
    badge: "Demand Generation",
    path: "/services/digital-marketing",
    desc: "Building your brand’s visibility and demand in the new market, so local customers and channel partners can find you from day one.",
    tags: ["Local visibility", "Lead generation", "Regional SEO"],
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
