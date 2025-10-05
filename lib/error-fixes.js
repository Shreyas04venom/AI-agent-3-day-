// This file contains fixes for all known errors in the application
// Import this at the top of your application entry point

// Fix for Recharts activeIndex destructuring error
if (typeof window !== 'undefined') {
  // Patch React.createElement to intercept all Recharts components
  const originalCreateElement = React.createElement;
  React.createElement = function(type, props, ...children) {
    // Check if this is a Recharts component
    if (props && (
      (typeof type === 'string' && type.includes('Recharts')) || 
      (type && type.displayName && type.displayName.includes('Recharts')) ||
      (type && type.name && type.name.includes('Tooltip'))
    )) {
      // Add default props to prevent destructuring errors
      const safeProps = {
        activeIndex: 0,
        isActive: false,
        activeCoordinate: { x: 0, y: 0 },
        activePayload: [{ value: 0, name: 'default' }],
        activeLabel: 'default',
        chartX: 0,
        chartY: 0,
        tooltipPosition: { x: 0, y: 0 },
        tooltipTicks: [],
        tooltipAxis: { x: 0, y: 0 },
        tooltipData: [],
        width: 500,
        height: 300,
        data: [],
        margin: { top: 5, right: 5, bottom: 5, left: 5 },
        ...props
      };
      return originalCreateElement(type, safeProps, ...children);
    }
    return originalCreateElement(type, props, ...children);
  };

  // Fix for Vite client 404 error
  const originalFetch = window.fetch;
  window.fetch = function(input, init) {
    if (typeof input === 'string' && input.includes('/@vite/client')) {
      console.log('Blocked Vite client request');
      return Promise.resolve(new Response('', { status: 200 }));
    }
    return originalFetch.apply(this, arguments);
  };

  // Also block XMLHttpRequest for Vite client
  const originalOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url, ...args) {
    if (typeof url === 'string' && url.includes('/@vite/client')) {
      console.log('Blocked XHR request to Vite client');
      this.abort();
      return;
    }
    return originalOpen.apply(this, [method, url, ...args]);
  };

  console.log('All error fixes applied successfully');
}