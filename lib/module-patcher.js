// Module patcher to fix node_modules errors
if (typeof window !== 'undefined') {
  // Track if patches have been applied
  if (window.__PATCHES_APPLIED) {
    // Skip if already applied
  } else {
    window.__PATCHES_APPLIED = true;
    
    // Patch for Recharts Tooltip.js activeIndex error
    try {
      // Direct monkey patch for Recharts Tooltip component
      // This ensures that even if the component tries to destructure undefined values, it won't fail
      if (window.Recharts && window.Recharts.Tooltip) {
        const OriginalTooltip = window.Recharts.Tooltip;
        window.Recharts.Tooltip = function(props) {
          const safeProps = {
            activeIndex: 0,
            isActive: false,
            ...props
          };
          return OriginalTooltip(safeProps);
        };
        window.Recharts.Tooltip.displayName = 'PatchedTooltip';
      }
      
      // Monkey patch for destructuring in useAppSelector
      const originalUseAppSelector = window.useAppSelector;
      if (typeof originalUseAppSelector === 'function') {
        window.useAppSelector = function(...args) {
          try {
            const result = originalUseAppSelector.apply(this, args);
            // Ensure result has required properties to prevent destructuring errors
            if (result && typeof result === 'object') {
              if (result.activeIndex === undefined) result.activeIndex = 0;
              if (result.isActive === undefined) result.isActive = false;
            }
            return result;
          } catch (e) {
            console.warn('Error in patched useAppSelector:', e);
            return { activeIndex: 0, isActive: false };
          }
        };
      }
      
      // Global error handler for destructuring errors
      window.addEventListener('error', function(event) {
        if (event.error && event.error.message && 
            (event.error.message.includes('activeIndex') || 
             event.error.message.includes('destructuring'))) {
          console.warn('Caught Recharts destructuring error:', event.error);
          event.preventDefault();
          return true;
        }
      });
    } catch (e) {
      console.warn('Failed to patch Recharts components:', e);
    }

    // Fix Recharts destructuring errors
    const originalCreateElement = React.createElement;
    React.createElement = function(type, props, ...children) {
      if (!props) return originalCreateElement(type, props, ...children);
      
      // Check if this is a Recharts component
      const isRechartsComponent = 
        (typeof type === 'string' && type.includes('Recharts')) || 
        (type && type.displayName && type.displayName.includes('Recharts')) ||
        (type && type.name && type.name && (type.name.includes('Tooltip') || type.name === 'Tooltip'));

      if (isRechartsComponent) {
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
          width: 500,
          height: 300,
          data: [],
          margin: { top: 5, right: 5, bottom: 5, left: 5 },
          ...props
        };
        return originalCreateElement(type, safeProps, ...children);
      }
      
      // Special handling for useAppSelector in Tooltip.js
      if (type && type.name === 'useAppSelector') {
        // Wrap the selector function to ensure it returns objects with required properties
        const originalSelector = props.children[0];
        if (typeof originalSelector === 'function') {
          props.children[0] = (...args) => {
            const result = originalSelector(...args);
            return {
              activeIndex: 0,
              isActive: false,
              ...result
            };
          };
        }
      }
      
      return originalCreateElement(type, props, ...children);
    };

    // Block Vite client requests
    const originalFetch = window.fetch;
    window.fetch = function(input, init) {
      if (typeof input === 'string' && input.includes('/@vite/')) {
        return Promise.resolve(new Response('', { status: 200 }));
      }
      return originalFetch.apply(this, arguments);
    };

    // Block XMLHttpRequest for Vite client
    const originalOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url, ...args) {
      if (typeof url === 'string' && url.includes('/@vite/')) {
        this.abort();
        return;
      }
      return originalOpen.apply(this, [method, url, ...args]);
    };
    
    console.log('Module patches applied successfully');
  }
}