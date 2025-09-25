// Facebook Pixel utility functions
export const initializeFacebookPixel = (pixelId) => {
  // Ensure fbq is available
  if (!window.fbq) {
    window.fbq = function() {
      (window.fbq.q = window.fbq.q || []).push(arguments);
    };
    window.fbq.q = [];
  }

  // Load Facebook Pixel script if not already loaded
  if (!document.querySelector('script[src*="fbevents.js"]')) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }

  // Initialize pixel
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
  
  console.log('Facebook Pixel initialized with ID:', pixelId);
};

export const trackFacebookEvent = (eventName, eventData = {}) => {
  if (window.fbq && typeof window.fbq === 'function') {
    try {
      window.fbq('track', eventName, eventData);
      console.log('Facebook event tracked:', eventName, eventData);
    } catch (error) {
      console.warn('Facebook Pixel tracking error:', error);
    }
  } else {
    console.warn('Facebook Pixel not available for event:', eventName);
  }
};

export const setFacebookUserData = (userData) => {
  if (window.fbq && typeof window.fbq === 'function') {
    try {
      window.fbq('init', '1804037500198497', userData);
      console.log('Facebook user data set:', userData);
    } catch (error) {
      console.warn('Facebook user data error:', error);
    }
  }
};

export const enableFacebookTestMode = () => {
  if (window.fbq && typeof window.fbq === 'function') {
    window.fbq('track', 'PageView', {}, { eventID: 'test_' + Date.now() });
    console.log('Facebook Pixel test mode enabled');
  }
};