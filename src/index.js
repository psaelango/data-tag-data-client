import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// GTM Configuration
const GTM_ID = 'GTM-WL97GKBC'; // Your client GTM container ID
const FB_PIXEL_ID = '1804037500198497'; // Your Facebook Pixel ID

// Initialize dataLayer
window.dataLayer = window.dataLayer || [];

// Initialize gtag for consent mode
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}

// Set default consent state (deny all until user decides)
gtag('consent', 'default', {
  ad_storage: 'denied',
  analytics_storage: 'denied',
  personalization_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 2000
});

// Also push as dataLayer event for custom triggers
window.dataLayer.push({
  event: 'consent_default',
  consent_status: 'default'
});

// Initialize Facebook Pixel
function initializeFacebookPixel() {
  // Create fbq function if it doesn't exist
  window.fbq = window.fbq || function() {
    (window.fbq.q = window.fbq.q || []).push(arguments);
  };
  window.fbq.q = [];

  // Load Facebook Pixel script
  const fbScript = document.createElement('script');
  fbScript.async = true;
  fbScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(fbScript);

  // Initialize pixel
  window.fbq('init', FB_PIXEL_ID);
  window.fbq('track', 'PageView');
}

// Call Facebook Pixel initialization
initializeFacebookPixel();

// GTM Script injection
const gtmScript = document.createElement('script');
gtmScript.innerHTML = `
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','${GTM_ID}');
`;
document.head.appendChild(gtmScript);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
