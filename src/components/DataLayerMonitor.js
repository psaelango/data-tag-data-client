import React, { useState, useEffect } from 'react';
import './DataLayerMonitor.css';

const DataLayerMonitor = () => {
  const [events, setEvents] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Initialize dataLayer if it doesn't exist
    window.dataLayer = window.dataLayer || [];
    
    // Store original push method
    const originalPush = window.dataLayer.push;
    
    // Override push method to capture events
    window.dataLayer.push = function(...args) {
      args.forEach(event => {
        if (typeof event === 'object' && event.event) {
          setEvents(prevEvents => [...prevEvents.slice(-9), {
            ...event,
            timestamp: new Date().toLocaleTimeString(),
            id: Date.now() + Math.random()
          }]);
        }
      });
      return originalPush.apply(this, args);
    };

    // Push initial page view event
    window.dataLayer.push({
      event: 'page_view',
      page_title: document.title,
      page_location: window.location.href
    });

    return () => {
      // Restore original push method
      window.dataLayer.push = originalPush;
    };
  }, []);

  const clearEvents = () => {
    setEvents([]);
  };

  const exportEvents = () => {
    const dataStr = JSON.stringify(events, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'datalayer-events.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <>
      <button 
        className="monitor-toggle"
        onClick={() => setIsVisible(!isVisible)}
      >
        {isVisible ? 'Hide' : 'Show'} DataLayer Monitor ({events.length})
      </button>
      
      {isVisible && (
        <div className="datalayer-monitor">
          <div className="monitor-header">
            <h3>DataLayer Events Monitor</h3>
            <div className="monitor-controls">
              <button onClick={clearEvents} className="clear-btn">Clear</button>
              <button onClick={exportEvents} className="export-btn">Export</button>
            </div>
          </div>
          
          <div className="events-list">
            {events.length === 0 ? (
              <div className="no-events">No events captured yet</div>
            ) : (
              events.map(event => (
                <div key={event.id} className="event-item">
                  <div className="event-header">
                    <span className="event-name">{event.event}</span>
                    <span className="event-time">{event.timestamp}</span>
                  </div>
                  <div className="event-details">
                    <pre>{JSON.stringify(event, null, 2)}</pre>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default DataLayerMonitor;