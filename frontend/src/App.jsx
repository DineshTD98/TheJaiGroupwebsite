import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import OurPresence from "./pages/OurPresence.jsx";
import OurTeam from "./pages/OurTeam.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Blog from "./pages/Blog.jsx";
import Admin from "./pages/Admin.jsx";
import EmergingMarketsDetail from "./pages/EmergingMarketsDetail.jsx";
import StrategyConsultingDetail from "./pages/StrategyConsultingDetail.jsx";
import MarketEntryDetail from "./pages/MarketEntryDetail.jsx";
import StrategicAlliancesDetail from "./pages/StrategicAlliancesDetail.jsx";
import ContractManagementDetail from "./pages/ContractManagementDetail.jsx";
import DigitalMarketingDetail from "./pages/DigitalMarketingDetail.jsx";
import ServiceOfferingDetail from "./pages/ServiceOfferingDetail.jsx";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          {/* Core Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/about-us/" element={<About />} />
          <Route path="/about.html" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/" element={<Services />} />
          <Route path="/services.html" element={<Services />} />

          {/* Blog Page & Admin Portal */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/" element={<Blog />} />
          <Route path="/blog/:id" element={<Blog />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/" element={<Admin />} />
          <Route path="/pt-br/admin" element={<Admin />} />
          <Route path="/es/admin" element={<Admin />} />

          {/* Our Presence */}
          <Route path="/our-presence" element={<OurPresence />} />
          <Route path="/our-presence/" element={<OurPresence />} />
          <Route path="/our-presence.html" element={<OurPresence />} />
          <Route path="/presence" element={<OurPresence />} />

          {/* Our Team */}
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/our-team/" element={<OurTeam />} />
          <Route path="/our-team.html" element={<OurTeam />} />
          <Route path="/team" element={<OurTeam />} />

          {/* Contact Us */}
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/contact-us/" element={<ContactUs />} />
          <Route path="/contact-us.html" element={<ContactUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/contact/" element={<ContactUs />} />

          {/* Capability 01: Emerging Markets Opportunity Scan */}
          <Route path="/services/emerging-markets" element={<EmergingMarketsDetail />} />
          <Route path="/services/emerging-markets/" element={<EmergingMarketsDetail />} />
          <Route path="/emerging-markets-research" element={<EmergingMarketsDetail />} />
          <Route path="/emerging-markets-research/" element={<EmergingMarketsDetail />} />

          {/* Capability 02: Strategy Consulting */}
          <Route path="/services/strategy-consulting" element={<StrategyConsultingDetail />} />
          <Route path="/services/strategy-consulting/" element={<StrategyConsultingDetail />} />
          <Route path="/strategy-consulting" element={<StrategyConsultingDetail />} />
          <Route path="/strategy-consulting/" element={<StrategyConsultingDetail />} />

          {/* Capability 03: Market Entry & Setup */}
          <Route path="/services/market-entry" element={<MarketEntryDetail />} />
          <Route path="/services/market-entry/" element={<MarketEntryDetail />} />
          <Route path="/market-strategy" element={<MarketEntryDetail />} />
          <Route path="/market-strategy/" element={<MarketEntryDetail />} />

          {/* Capability 04: M&A and Strategic Alliances */}
          <Route path="/services/strategic-alliances" element={<StrategicAlliancesDetail />} />
          <Route path="/services/strategic-alliances/" element={<StrategicAlliancesDetail />} />
          <Route path="/services/ma-advisory" element={<StrategicAlliancesDetail />} />
          <Route path="/strategic-alliances" element={<StrategicAlliancesDetail />} />
          <Route path="/strategic-alliances/" element={<StrategicAlliancesDetail />} />

          {/* Capability 05: Contract Management & Operations */}
          <Route path="/services/contract-management" element={<ContractManagementDetail />} />
          <Route path="/services/contract-management/" element={<ContractManagementDetail />} />
          <Route path="/contract-management" element={<ContractManagementDetail />} />
          <Route path="/contract-management/" element={<ContractManagementDetail />} />

          {/* Capability 06: Digital Marketing & Growth */}
          <Route path="/services/digital-marketing" element={<DigitalMarketingDetail />} />
          <Route path="/services/digital-marketing/" element={<DigitalMarketingDetail />} />
          <Route path="/digital-marketing" element={<DigitalMarketingDetail />} />
          <Route path="/digital-marketing/" element={<DigitalMarketingDetail />} />
          <Route path="/services/:offeringId" element={<ServiceOfferingDetail />} />

          {/* Localized Prefixes (/pt, /pt-br, /es) */}
          <Route path="/pt" element={<Home />} />
          <Route path="/pt/" element={<Home />} />
          <Route path="/pt-br" element={<Home />} />
          <Route path="/pt-br/" element={<Home />} />
          <Route path="/es" element={<Home />} />
          <Route path="/es/" element={<Home />} />
          <Route path="/pt-br/about-us" element={<About />} />
          <Route path="/es/about-us" element={<About />} />
          <Route path="/pt-br/services" element={<Services />} />
          <Route path="/es/services" element={<Services />} />
          <Route path="/pt-br/our-presence" element={<OurPresence />} />
          <Route path="/es/our-presence" element={<OurPresence />} />
          <Route path="/pt-br/blog" element={<Blog />} />
          <Route path="/es/blog" element={<Blog />} />
          <Route path="/pt-br/contact-us" element={<ContactUs />} />
          <Route path="/es/contact-us" element={<ContactUs />} />

          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
