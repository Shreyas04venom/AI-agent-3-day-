"use client"

import React from "react";
import { useEffect } from "react"

export function ViteBlocker() {
  useEffect(() => {
    // Create a global variable to track if we've already applied the patch
    if ((window as any).__VITE_BLOCKED) return;
    (window as any).__VITE_BLOCKED = true;

    // Override fetch to block Vite client requests
    const originalFetch = window.fetch;
    window.fetch = function(input, init) {
      if (typeof input === 'string' && input.includes('/@vite/client')) {
        console.log('Blocked Vite client request');
        return Promise.resolve(new Response('', { status: 200 }));
      }
      return originalFetch.call(this, input as RequestInfo, init as RequestInit | undefined);
    };

    // Also block XMLHttpRequest for Vite client
    const originalOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method: string, url: string | URL, async?: boolean, username?: string | null, password?: string | null) {
      if (typeof url === 'string' && url.includes('/@vite/client')) {
        console.log('Blocked XHR request to Vite client');
        this.abort();
        return;
      }
      return originalOpen.call(this, method, url, async ?? true, username, password);
    };

    // Fix for Recharts activeIndex destructuring error
    const originalCreateElement = React.createElement;
    React.createElement = function(type: any, props: any, ...children: any[]): any {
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
        return originalCreateElement.call(React, type, safeProps, ...children);
      }
      return originalCreateElement.call(React, type, props, ...children);
    };

    console.log('All fixes applied successfully');
  }, []);

  return null;
}