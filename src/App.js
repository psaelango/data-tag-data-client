import React, { useState, useEffect } from 'react';
import './App.css';
import ConsentBanner from './components/ConsentBanner';
import EcommerceDemo from './components/EcommerceDemo';
import DataLayerMonitor from './components/DataLayerMonitor';
import { initializeFacebookPixel, enableFacebookTestMode } from './utils/facebookPixel';

function App() {
  const [consentGiven, setConsentGiven] = useState(false);

  useEffect(() => {
    // Initialize GTM dataLayer
    window.dataLayer = window.dataLayer || [];
    
    // Push initial GTM event
    window.dataLayer.push({
      'gtm.start': new Date().getTime(),
      event: 'gtm.js'
    });

    // Initialize Facebook Pixel with proper error handling
    try {
      initializeFacebookPixel('1804037500198497');
      // Enable test mode for debugging
      setTimeout(() => enableFacebookTestMode(), 1000);
    } catch (error) {
      console.warn('Facebook Pixel initialization failed:', error);
    }

    // Check for existing consent
    const savedConsent = localStorage.getItem('userConsent');
    if (savedConsent) {
      const consent = JSON.parse(savedConsent);
      setConsentGiven(consent.analytics);
    }
  }, []);

  const handleConsentChange = (consent) => {
    setConsentGiven(consent);
  };

  const resetConsent = () => {
    localStorage.removeItem('userConsent');
    setConsentGiven(false);
    // Reload the page to show the consent banner again
    window.location.reload();
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>GTM Consent & Facebook Conversion API POC</h1>
        <p>Demonstrating consent gating and data flow from Client GTM → Server GTM → Facebook</p>
      </header>

      <main className="App-main">
        <div className="poc-info">
          <h2>POC Overview</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>🍪 Consent Management</h3>
              <p>Consent banner controls data collection. Events are blocked until consent is given.</p>
              <p><strong>Status:</strong> {consentGiven ? '✅ Consent Given' : '❌ Consent Not Given'}</p>
              <button onClick={resetConsent} className="reset-consent-btn">
                Reset Consent Preferences
              </button>
            </div>
            
            <div className="info-card">
              <h3>📊 Data Flow</h3>
              <p>Client GTM → Server GTM (Stape.io) → Facebook Events Manager</p>
              <p><strong>Client GTM:</strong> GTM-WL97GKBC</p>
              <p><strong>Server GTM:</strong> GTM-MD2ZND8X</p>
            </div>
            
            <div className="info-card">
              <h3>🎯 Events Tracked</h3>
              <ul>
                <li>page_view</li>
                <li>view_item</li>
                <li>add_to_cart</li>
                <li>begin_checkout</li>
                <li>purchase</li>
                <li>generate_lead</li>
              </ul>
            </div>
          </div>
        </div>

        <EcommerceDemo consentGiven={consentGiven} />
      </main>

      <ConsentBanner onConsentChange={handleConsentChange} />
      <DataLayerMonitor />
    </div>
  );
}

export default App;
