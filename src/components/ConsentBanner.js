import React, { useState, useEffect } from 'react';
import './ConsentBanner.css';

const ConsentBanner = ({ onConsentChange }) => {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [currentConsent, setCurrentConsent] = useState(null);

  useEffect(() => {
    // Check if consent was previously given
    const savedConsent = localStorage.getItem('userConsent');
    if (savedConsent) {
      const consent = JSON.parse(savedConsent);
      setCurrentConsent(consent);
      onConsentChange(consent.analytics);
      setShowPreferences(true);
    } else {
      setShowBanner(true);
    }
  }, [onConsentChange]);

  const handleAccept = () => {
    const consent = { analytics: true, marketing: true };
    localStorage.setItem('userConsent', JSON.stringify(consent));
    setCurrentConsent(consent);
    setShowBanner(false);
    setShowPreferences(true);
    
    // Push GTM consent update using gtag format (only once)
    window.dataLayer = window.dataLayer || [];
    
    // Update consent using gtag
    if (window.gtag) {
      window.gtag('consent', 'update', {
        ad_storage: 'granted',
        analytics_storage: 'granted',
        functionality_storage: 'granted',
        personalization_storage: 'granted',
        security_storage: 'granted'
      });
    }
    
    // Push consent_update for Analytics trigger
    window.dataLayer.push({
      event: 'consent_update',
      consent_analytics: true,
      consent_marketing: true
    });
    
    // Custom consent event for triggers (with setup flag)
    window.dataLayer.push({
      event: 'consent_ready',
      consent_given: true,
      consent_analytics: true,
      consent_marketing: true,
      fb_setup_needed: true  // Flag for one-time FB setup
    });
    
    onConsentChange(true);
  };

  const handleDecline = () => {
    const consent = { analytics: false, marketing: false };
    localStorage.setItem('userConsent', JSON.stringify(consent));
    setCurrentConsent(consent);
    setShowBanner(false);
    setShowPreferences(true);
    
    // Push GTM consent update using gtag format
    window.dataLayer = window.dataLayer || [];
    
    // Update consent using gtag
    if (window.gtag) {
      window.gtag('consent', 'update', {
        ad_storage: 'denied',
        analytics_storage: 'denied',
        functionality_storage: 'granted',  // Keep functional cookies
        personalization_storage: 'denied',
        security_storage: 'granted'        // Keep security cookies
      });
    }
    
    // Push consent_update for Analytics trigger  
    window.dataLayer.push({
      event: 'consent_update',
      consent_analytics: false,
      consent_marketing: false
    });
    
    // Custom consent event for triggers
    window.dataLayer.push({
      event: 'consent_ready',
      consent_given: false,
      consent_analytics: false,
      consent_marketing: false
    });
    
    onConsentChange(false);
  };

  const openPreferences = () => {
    setShowBanner(true);
    setShowPreferences(false);
  };

  const resetConsent = () => {
    localStorage.removeItem('userConsent');
    setCurrentConsent(null);
    setShowBanner(true);
    setShowPreferences(false);
    onConsentChange(false);
  };

  return (
    <>
      {showBanner && (
        <div className="consent-banner">
          <div className="consent-content">
            <h3>Cookie Consent</h3>
            <p>We use cookies to improve your experience and for analytics. Do you consent to our use of cookies?</p>
            <div className="consent-buttons">
              <button onClick={handleAccept} className="accept-btn">Accept All</button>
              <button onClick={handleDecline} className="decline-btn">Decline</button>
            </div>
          </div>
        </div>
      )}
      
      {showPreferences && currentConsent && (
        <div className="consent-preferences">
          <div className="preferences-content">
            <span className="consent-status">
              Consent: {currentConsent.analytics ? '✅ Accepted' : '❌ Declined'}
            </span>
            <button onClick={openPreferences} className="manage-btn">Manage Preferences</button>
            <button onClick={resetConsent} className="reset-btn">Reset</button>
          </div>
        </div>
      )}
    </>
  );
};

export default ConsentBanner;
