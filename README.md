# GTM Consent & Facebook Conversion API POC

This React application demonstrates consent gating and data flow from Client Google Tag Manager to Server Google Tag Manager via Stape.io to Facebook Events Manager.

## 🎯 POC Overview

This proof-of-concept showcases:

- **Consent Management**: Cookie consent banner that gates data collection
- **DataLayer Events**: E-commerce tracking events (view_item, add_to_cart, purchase, etc.)
- **GTM Integration**: Client GTM container processes events based on consent
- **Server-Side Tracking**: Events forwarded to Server GTM via Stape.io
- **Facebook Conversion API**: Server GTM sends events to Facebook Events Manager
- **Real-time Monitoring**: Live DataLayer event monitoring and debugging

## 🏗️ Architecture

```
User Actions → DataLayer → Client GTM → Server GTM (Stape.io) → Facebook Events Manager
```

### Components:
- **Client GTM**: `GTM-WL97GKBC` - Handles consent and client-side events
- **Server GTM**: `GTM-MD2ZND8X` - Processes server-side events
- **Facebook Pixel**: `1804037500198497` - Receives conversion events
- **Stape.io**: `xmacozfs.eul.stape.io` - Server-side GTM hosting

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm
- Access to Google Tag Manager workspace
- Facebook Business Manager access

### Installation

1. Clone and install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🧪 Testing the POC

### 1. Consent Flow Testing
- Visit the app - consent banner appears
- **Without consent**: Click e-commerce buttons - events are blocked
- **With consent**: Accept cookies and retry - events flow through

### 2. E-commerce Event Testing
- **View Item**: Click "View Item" on products
- **Add to Cart**: Add products to cart
- **Begin Checkout**: Start checkout process
- **Purchase**: Complete a test purchase
- **Generate Lead**: Test lead generation event

### 3. Monitoring Events
- Use the "DataLayer Monitor" (top-right button) to see real-time events
- Check browser console for event logs
- Export events as JSON for analysis

### 4. Verification Points

**Client-Side (Browser)**:
- Open browser DevTools → Console
- Look for GTM debug messages
- Check `window.dataLayer` contents

**Server-Side (Stape.io)**:
- Check Stape.io dashboard for incoming requests
- Verify Server GTM debug mode

**Facebook Events Manager**:
- Go to [Facebook Events Manager](https://business.facebook.com/events_manager)
- Check for events from Pixel ID: `1804037500198497`
- Look for test events with code: `TEST64679`

## 📊 Events Tracked

| Event Name | Trigger | Data Included |
|------------|---------|---------------|
| `page_view` | Page load | URL, title |
| `consent_ready` | Consent given/denied | Consent status |
| `view_item` | Product view | Item details, value |
| `add_to_cart` | Add to cart | Item details, value |
| `begin_checkout` | Start checkout | Cart contents, total value |
| `purchase` | Complete purchase | Transaction details, items |
| `generate_lead` | Lead form | Lead value |

## 🔧 Configuration

### GTM Configuration Files
- `public/clientGTM.json` - Client GTM container export
- `public/serverGTM.json` - Server GTM container export

### Key Configuration Points
- **Consent Triggers**: Events fire only after consent
- **Enhanced E-commerce**: Full GA4/Facebook event parameter mapping
- **Server-Side Forwarding**: Client events → Server GTM → Facebook
- **Test Event Codes**: All events tagged for Facebook testing

## 📁 Project Structure

```
src/
├── components/
│   ├── ConsentBanner.js        # Cookie consent management
│   ├── ConsentBanner.css
│   ├── EcommerceDemo.js        # E-commerce interaction demo
│   ├── EcommerceDemo.css
│   ├── DataLayerMonitor.js     # Real-time event monitoring
│   └── DataLayerMonitor.css
├── App.js                      # Main application component
├── App.css                     # Main styles
├── index.js                    # GTM initialization & app bootstrap
└── index.css                   # Global styles

public/
├── clientGTM.json              # Client GTM container configuration
├── serverGTM.json              # Server GTM container configuration
└── index.html                  # GTM noscript tags
```

## 🐛 Debugging

### Common Issues:
1. **Events not firing**: Check consent status and browser console
2. **GTM not loading**: Verify GTM ID in `src/index.js`
3. **Server events missing**: Check Stape.io configuration
4. **Facebook events missing**: Verify Pixel ID and Conversion API setup

### Debug Tools:
- GTM Preview Mode
- Facebook Pixel Helper browser extension
- Browser DevTools → Network tab
- DataLayer Monitor (built into app)

## 🔒 Privacy & Compliance

- Consent is properly gated - no tracking without user permission
- Events are blocked client-side when consent is denied
- Users can withdraw consent (clear localStorage to reset)
- GDPR/CCPA compliant consent collection

## 🌐 Deployment

For production deployment:

1. Build the app:
```bash
npm run build
```

2. Deploy the `build/` folder to your hosting provider

3. Update GTM containers with production domain

4. Configure Facebook Conversion API with production settings

## 📞 Support

For issues with this POC:
- Check the browser console for errors
- Verify GTM and Facebook configurations
- Test with GTM Preview Mode
- Use the built-in DataLayer Monitor for debugging

---

**Note**: This is a demonstration POC. For production use, implement proper error handling, user authentication, and additional privacy controls.

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
