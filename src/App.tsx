import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AccessibilityProvider } from '@/contexts/accessibility-context';
import { AccessibilityControls } from '@/components/accessibility-controls';
import HomePage from '@/pages/HomePage';
import ServicesPage from '@/pages/ServicesPage';
import ContactPage from '@/pages/ContactPage';
import ResourcesPage from '@/pages/ResourcesPage';
import CaseTrackingPage from '@/pages/CaseTrackingPage';

function App() {
  return (
    <HelmetProvider>
      <AccessibilityProvider>
        <BrowserRouter>
          <a href="#main-content" className="skip-to-main">
            Skip to main content
          </a>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/case-tracking" element={<CaseTrackingPage />} />
            {/* Placeholder routes for links that don't have pages yet */}
            <Route path="/file-case" element={<HomePage />} />
            <Route path="/legal-aid" element={<ServicesPage />} />
            <Route path="/mediation" element={<ServicesPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
          <AccessibilityControls />
        </BrowserRouter>
      </AccessibilityProvider>
    </HelmetProvider>
  );
}

export default App;
