import React, { useState } from 'react';
import './EcommerceDemo.css';

const EcommerceDemo = ({ consentGiven }) => {
  const [cartItems, setCartItems] = useState([]);
  const [currentStep, setCurrentStep] = useState('browse');

  const products = [
    { id: 'prod_001', name: 'Wireless Headphones', price: 99.99, category: 'Electronics', brand: 'TechBrand' },
    { id: 'prod_002', name: 'Running Shoes', price: 129.99, category: 'Sports', brand: 'SportsBrand' },
    { id: 'prod_003', name: 'Coffee Maker', price: 79.99, category: 'Home', brand: 'HomeBrand' }
  ];

  const pushDataLayerEvent = (eventName, eventData = {}) => {
    // Always push to dataLayer - let GTM handle consent gating
    window.dataLayer = window.dataLayer || [];
    const event = {
      event: eventName,
      timestamp: Date.now(),
      consent_status: consentGiven ? 'granted' : 'denied',
      ...eventData
    };
    
    console.log('Pushing event to dataLayer (GTM will respect consent):', event);
    window.dataLayer.push(event);

    // Also send direct Facebook events as fallback
    if (window.fbq && typeof window.fbq === 'function') {
      try {
        switch (eventName) {
          case 'view_item':
            window.fbq('track', 'ViewContent', {
              content_ids: [eventData.items?.[0]?.item_id],
              content_type: 'product',
              value: eventData.value,
              currency: eventData.currency
            });
            break;
          case 'add_to_cart':
            window.fbq('track', 'AddToCart', {
              content_ids: [eventData.items?.[0]?.item_id],
              content_type: 'product',
              value: eventData.value,
              currency: eventData.currency
            });
            break;
          case 'begin_checkout':
            window.fbq('track', 'InitiateCheckout', {
              value: eventData.value,
              currency: eventData.currency
            });
            break;
          case 'purchase':
            window.fbq('track', 'Purchase', {
              value: eventData.value,
              currency: eventData.currency
            });
            break;
          case 'generate_lead':
            window.fbq('track', 'Lead', {
              value: eventData.value,
              currency: eventData.currency
            });
            break;
          default:
            console.log('Facebook event not mapped for:', eventName);
        }
      } catch (error) {
        console.warn('Facebook Pixel error:', error);
      }
    }
  };

  const viewProduct = (product) => {
    pushDataLayerEvent('view_item', {
      currency: 'USD',
      value: product.price,
      items: [{
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        item_brand: product.brand,
        price: product.price,
        quantity: 1
      }]
    });
  };

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }

    pushDataLayerEvent('add_to_cart', {
      currency: 'USD',
      value: product.price,
      items: [{
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        item_brand: product.brand,
        price: product.price,
        quantity: 1
      }]
    });
  };

  const beginCheckout = () => {
    const totalValue = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    pushDataLayerEvent('begin_checkout', {
      currency: 'USD',
      value: totalValue,
      items: cartItems.map(item => ({
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
        item_brand: item.brand,
        price: item.price,
        quantity: item.quantity
      }))
    });
    
    setCurrentStep('checkout');
  };

  const completePurchase = () => {
    const totalValue = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const transactionId = 'txn_' + Date.now();
    
    pushDataLayerEvent('purchase', {
      currency: 'USD',
      transaction_id: transactionId,
      value: totalValue,
      items: cartItems.map(item => ({
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
        item_brand: item.brand,
        price: item.price,
        quantity: item.quantity
      }))
    });
    
    setCurrentStep('success');
    setCartItems([]);
  };

  const generateLead = () => {
    pushDataLayerEvent('generate_lead', {
      currency: 'USD',
      value: 10.00
    });
  };

  return (
    <div className="ecommerce-demo">
      <h2>E-commerce Demo</h2>
      
      <div className={`consent-status ${consentGiven ? 'granted' : 'denied'}`}>
        {consentGiven ? 
          '✅ Consent Given - GTM tags will fire' : 
          '⚠️ Consent Denied - GTM will block tracking tags'
        }
      </div>

      {currentStep === 'browse' && (
        <div className="products-section">
          <h3>Products</h3>
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <h4>{product.name}</h4>
                <p>Category: {product.category}</p>
                <p>Brand: {product.brand}</p>
                <p className="price">${product.price}</p>
                <div className="product-actions">
                  <button onClick={() => viewProduct(product)}>View Item</button>
                  <button onClick={() => addToCart(product)}>Add to Cart</button>
                </div>
              </div>
            ))}
          </div>

          <div className="other-actions">
            <button onClick={generateLead} className="lead-btn">Generate Lead</button>
          </div>

          {cartItems.length > 0 && (
            <div className="cart-section">
              <h3>Cart ({cartItems.length} items)</h3>
              <button onClick={beginCheckout} className="checkout-btn">Begin Checkout</button>
            </div>
          )}
        </div>
      )}

      {currentStep === 'checkout' && (
        <div className="checkout-section">
          <h3>Checkout</h3>
          <div className="cart-summary">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="total">
              <strong>Total: ${cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</strong>
            </div>
          </div>
          <button onClick={completePurchase} className="purchase-btn">Complete Purchase</button>
        </div>
      )}

      {currentStep === 'success' && (
        <div className="success-section">
          <h3>✅ Purchase Complete!</h3>
          <button onClick={() => setCurrentStep('browse')} className="continue-btn">Continue Shopping</button>
        </div>
      )}
    </div>
  );
};

export default EcommerceDemo;