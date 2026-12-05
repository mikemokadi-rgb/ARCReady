import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ConsentBanner } from './components/Consent';
import { useConsent } from './lib/consent';
import { HomePage } from './pages/HomePage';
import { ServicesPricingPage } from './pages/ServicesPricingPage';
import { HowWeWorkPage } from './pages/HowWeWorkPage';
import { AgentsSecurityPage } from './pages/AgentsSecurityPage';
import { FreeToolsPage } from './pages/FreeToolsPage';
import { WhatYouNeedPage } from './pages/WhatYouNeedPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { NotFoundPage } from './pages/NotFoundPage';
const AssessmentPage = lazy(() => import('./pages/AssessmentPage').then((m) => ({ default: m.AssessmentPage })));
const HealthCheck = lazy(() => import('./pages/tools/HealthCheck').then((m) => ({ default: m.HealthCheck })));
const AccessReviewCalculator = lazy(() => import('./pages/tools/AccessReviewCalculator').then((m) => ({ default: m.AccessReviewCalculator })));
const RepeatFindingsTest = lazy(() => import('./pages/tools/RepeatFindingsTest').then((m) => ({ default: m.RepeatFindingsTest })));
const SilentAutomationCheck = lazy(() => import('./pages/tools/ChecklistTool').then((m) => ({ default: m.SilentAutomationCheck })));
const EvidenceCheck = lazy(() => import('./pages/tools/ChecklistTool').then((m) => ({ default: m.EvidenceCheck })));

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

const REDIRECTS = [
  ['/pricing', '/services-and-pricing'],
  ['/services', '/services-and-pricing#services'],
  ['/agents', '/agents-and-security'],
  ['/tools', '/free-tools'],
  ['/what-you-need', '/what-you-need-to-provide'],
  ['/health-check', '/free-tools/itgc-health-check'],
  ['/tools/access-review-calculator', '/free-tools/access-review-calculator'],
  ['/tools/repeat-findings-test', '/free-tools/repeat-findings-test'],
  ['/tools/silent-automation-check', '/free-tools/silent-automation-check'],
  ['/tools/evidence-check', '/free-tools/evidence-check'],
];

export default function App() {
  const consent = useConsent();
  return (
    <BrowserRouter>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="container" style={{ padding: 'var(--arc-s8) var(--arc-gutter)' }}>Loading</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services-and-pricing" element={<ServicesPricingPage />} />
          <Route path="/how-we-work" element={<HowWeWorkPage />} />
          <Route path="/agents-and-security" element={<AgentsSecurityPage />} />
          <Route path="/free-tools" element={<FreeToolsPage />} />
          <Route path="/what-you-need-to-provide" element={<WhatYouNeedPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/free-tools/itgc-health-check" element={<HealthCheck />} />
          <Route path="/free-tools/access-review-calculator" element={<AccessReviewCalculator />} />
          <Route path="/free-tools/repeat-findings-test" element={<RepeatFindingsTest />} />
          <Route path="/free-tools/silent-automation-check" element={<SilentAutomationCheck />} />
          <Route path="/free-tools/evidence-check" element={<EvidenceCheck />} />
          <Route path="/assessment" element={<AssessmentPage />} />
          {REDIRECTS.map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </main>
      <Footer onCookieSettings={() => consent.setOpen(true)} />
      <ConsentBanner open={consent.open} decide={consent.decide} />
    </BrowserRouter>
  );
}
