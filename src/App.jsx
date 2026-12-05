import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AssessmentPage } from './pages/AssessmentPage';
import { AgentsPage } from './pages/AgentsPage';
import { HealthCheck } from './pages/tools/HealthCheck';
import { PricingPage } from './pages/PricingPage';
import { WhatYouNeedPage } from './pages/WhatYouNeedPage';
import { HowWeWorkPage } from './pages/HowWeWorkPage';
import { ToolsPage } from './pages/ToolsPage';
import { AccessReviewCalculator } from './pages/tools/AccessReviewCalculator';
import { RepeatFindingsTest } from './pages/tools/RepeatFindingsTest';
import { SilentAutomationCheck, EvidenceCheck } from './pages/tools/ChecklistTool';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<Navigate to="/pricing#services" replace />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/health-check" element={<HealthCheck />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/what-you-need" element={<WhatYouNeedPage />} />
          <Route path="/how-we-work" element={<HowWeWorkPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/tools/access-review-calculator" element={<AccessReviewCalculator />} />
          <Route path="/tools/repeat-findings-test" element={<RepeatFindingsTest />} />
          <Route path="/tools/silent-automation-check" element={<SilentAutomationCheck />} />
          <Route path="/tools/evidence-check" element={<EvidenceCheck />} />
          <Route path="/assessment" element={<AssessmentPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
