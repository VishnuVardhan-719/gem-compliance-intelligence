import React, { useState } from 'react';
import Layout from './components/layout';
import Landing from './screens/Landing';
import Login from './screens/Login';
import Dashboard from './screens/Dashboard';
import Tenders from './screens/Tenders';
import CreateTender from './screens/CreateTender';
import RequirementExtraction from './screens/RequirementExtraction';
import TenderDetails from './screens/TenderDetails';
import BidderProfile from './screens/BidderProfile';
import Documents from './screens/Documents';
import DocumentViewer from './screens/DocumentViewer';
import ComplianceVerification from './screens/ComplianceVerification';
import ReviewQueue from './screens/ReviewQueue';
import ManualReview from './screens/ManualReview';
import FinalDecision from './screens/FinalDecision';
import AuditTrail from './screens/AuditTrail';
import Reports from './screens/Reports';
import Settings from './screens/Settings';
import SourceVerification from './screens/SourceVerification';
import type { Screen } from './data';

const breadcrumbMap: Partial<Record<Screen, string[]>> = {
  dashboard: ['Dashboard'],
  tenders: ['Tenders'],
  'create-tender': ['Tenders', 'Create Tender'],
  'requirement-extraction': ['Tenders', 'Create Tender', 'Requirements'],
  'tender-details': ['Tenders', 'T-2024-0041'],
  'bidder-profile': ['Tenders', 'T-2024-0041', 'Bidder Profile'],
  documents: ['Tenders', 'T-2024-0041', 'Documents'],
  'document-viewer': ['Tenders', 'T-2024-0041', 'Document Viewer'],
  'compliance-verification': ['Tenders', 'T-2024-0041', 'Compliance'],
  'review-queue': ['Review Queue'],
  'manual-review': ['Review Queue', 'Manual Review'],
  'final-decision': ['Review Queue', 'Final Decision'],
  'audit-trail': ['Audit Trail'],
  reports: ['Reports'],
  settings: ['Settings'],
};

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [screen, setScreen] = useState<Screen>('dashboard');

  if (showLanding) {
    return <Landing onExplore={() => setShowLanding(false)} />;
  }

  if (!loggedIn) {
    return (
      <Login
        onLogin={() => {
          setLoggedIn(true);
          setScreen('dashboard');
        }}
      />
    );
  }

  function renderScreen() {
    const props = { setScreen };
    switch (screen) {
      case 'dashboard': return <Dashboard {...props} />;
      case 'tenders': return <Tenders {...props} />;
      case 'create-tender': return <CreateTender {...props} />;
      case 'requirement-extraction': return <RequirementExtraction {...props} />;
      case 'tender-details': return <TenderDetails {...props} />;
      case 'bidder-profile': return <BidderProfile {...props} />;
      case 'documents': return <Documents {...props} />;
      case 'document-viewer': return <DocumentViewer {...props} />;
      case 'compliance-verification': return <ComplianceVerification {...props} />;
      case 'review-queue': return <ReviewQueue {...props} />;
      case 'manual-review': return <ManualReview {...props} />;
      case 'final-decision': return <FinalDecision {...props} />;
      case 'audit-trail': return <AuditTrail {...props} />;
      case 'reports': return <Reports {...props} />;
      case 'settings': return <Settings {...props} />;
      default: return <Dashboard {...props} />;
    }
  }

  return (
    <Layout screen={screen} setScreen={setScreen} onLogout={() => setLoggedIn(false)} onGoHome={() => { setShowLanding(true); setLoggedIn(false); }}>
      {renderScreen()}
    </Layout>
  );
}
