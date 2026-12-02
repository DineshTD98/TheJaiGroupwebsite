import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import OurPresence from "./pages/OurPresence.jsx";
import OurTeam from "./pages/OurTeam.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import EmergingMarketsDetail from "./pages/EmergingMarketsDetail.jsx";
import StrategyConsultingDetail from "./pages/StrategyConsultingDetail.jsx";
import MarketEntryDetail from "./pages/MarketEntryDetail.jsx";
import StrategicAlliancesDetail from "./pages/StrategicAlliancesDetail.jsx";
import ContractManagementDetail from "./pages/ContractManagementDetail.jsx";
import DigitalMarketingDetail from "./pages/DigitalMarketingDetail.jsx";

export default function App() {
  return (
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

        {/* Fallback */}
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
