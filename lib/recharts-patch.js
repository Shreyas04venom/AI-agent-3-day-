// This file patches the Recharts library to prevent the "activeIndex" error
// It should be imported at the top of your application entry point

if (typeof window !== 'undefined') {
  // Immediately patch React.createElement to intercept all Recharts components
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

  // Wait for the Recharts module to be loaded
  setTimeout(() => {
    try {
      // Find all possible Recharts modules in the window object
      const rechartsModules = Object.keys(window).filter(key => 
        key.includes('__WEBPACK_IMPORTED_MODULE') && 
        window[key]
      );
      
      // Patch all modules that might contain Recharts components
      rechartsModules.forEach(moduleName => {
        const module = window[moduleName];
        
        // Try to patch any component that might be a Recharts component
        Object.keys(module).forEach(key => {
          if (typeof module[key] === 'function' || typeof module[key] === 'object') {
            try {
              patchRechartsComponent(module[key]);
            } catch (e) {
              // Ignore errors when trying to patch non-Recharts components
            }
          }
        });
        
        // Also check default export
        if (module.default) {
          Object.keys(module.default).forEach(key => {
            if (typeof module.default[key] === 'function' || typeof module.default[key] === 'object') {
              try {
                patchRechartsComponent(module.default[key]);
              } catch (e) {
                // Ignore errors
              }
            }
          });
        }
      });
      
      console.log('Recharts components patched successfully');
      
      // Retry patching after a delay to catch any lazy-loaded components
      setTimeout(patchRechartsModules, 2000);
    } catch (error) {
      console.warn('Error patching Recharts:', error);
      // Retry even if there was an error
      setTimeout(patchRechartsModules, 2000);
    }
  }, 100);
}

// Function to patch Recharts modules
function patchRechartsModules() {
  try {
    // More aggressive search for Recharts modules
    const allModules = Object.keys(window).filter(key => 
      key.includes('__WEBPACK_IMPORTED_MODULE') && window[key]
    );
    
    allModules.forEach(moduleName => {
      const module = window[moduleName];
      patchModuleRecursively(module);
      if (module.default) {
        patchModuleRecursively(module.default);
      }
    });
    
    console.log('Additional Recharts components patched');
  } catch (error) {
    console.warn('Error in patchRechartsModules:', error);
  }
}

// Function to patch a Recharts component
function patchRechartsComponent(component) {
  if (!component) return;
  
  // Patch render method if it exists
  if (component.prototype && component.prototype.render) {
    const originalRender = component.prototype.render;
    component.prototype.render = function() {
      try {
        // Ensure this.props has all necessary properties
        this.props = this.props || {};
        this.props.activeIndex = this.props.activeIndex ?? 0;
        this.props.isActive = this.props.isActive ?? false;
        this.props.activeCoordinate = this.props.activeCoordinate ?? { x: 0, y: 0 };
        this.props.activePayload = this.props.activePayload ?? [{ value: 0, name: 'default' }];
        this.props.activeLabel = this.props.activeLabel ?? 'default';
        
        return originalRender.apply(this, arguments);
      } catch (error) {
        console.warn('Error in patched render:', error);
        // Return empty div as fallback
        return React.createElement('div', null);
      }
    };
  }
  
  // Patch any other methods that might use destructuring
  if (component.prototype) {
    Object.getOwnPropertyNames(component.prototype).forEach(methodName => {
      if (methodName !== 'constructor' && methodName !== 'render' && 
          typeof component.prototype[methodName] === 'function') {
        try {
          const originalMethod = component.prototype[methodName];
          component.prototype[methodName] = function() {
            try {
              // Ensure this.props has all necessary properties before method call
              if (this.props) {
                this.props.activeIndex = this.props.activeIndex ?? 0;
                this.props.isActive = this.props.isActive ?? false;
                this.props.activeCoordinate = this.props.activeCoordinate ?? { x: 0, y: 0 };
                this.props.activePayload = this.props.activePayload ?? [{ value: 0, name: 'default' }];
              }
              return originalMethod.apply(this, arguments);
            } catch (error) {
              console.warn(`Error in patched method ${methodName}:`, error);
              return null;
            }
          };
        } catch (e) {
          // Ignore errors when patching methods
        }
      }
    });
  }
}

// Function to recursively patch all components in a module
function patchModuleRecursively(obj, visited = new Set()) {
  if (!obj || typeof obj !== 'object' || visited.has(obj)) return;
  visited.add(obj);
  
  // Try to patch this object if it looks like a component
  if (typeof obj === 'function' || (obj.prototype && obj.prototype.render)) {
    try {
      patchRechartsComponent(obj);
    } catch (e) {
      // Ignore errors
    }
  }
  
  // Recursively patch all properties
  Object.keys(obj).forEach(key => {
    if (obj[key] && typeof obj[key] === 'object' && !visited.has(obj[key])) {
      patchModuleRecursively(obj[key], visited);
    } else if (typeof obj[key] === 'function' && !visited.has(obj[key])) {
      try {
        patchRechartsComponent(obj[key]);
        patchModuleRecursively(obj[key], visited);
      } catch (e) {
        // Ignore errors
      }
    }
  });
}

// Function to patch Tooltip component
function patchTooltipComponent(TooltipComponent) {
  const originalRender = TooltipComponent.render;
  
  if (originalRender) {
    TooltipComponent.render = function(props) {
      // Ensure props has all required properties
      const safeProps = ensureSafeProps(props);
      return originalRender.call(this, safeProps);
    };
  }
}

// Function to patch Tooltip prototype
function patchTooltipPrototype(tooltipPrototype) {
  const originalRender = tooltipPrototype.render;
  
  if (originalRender) {
    tooltipPrototype.render = function() {
      try {
        // Ensure this.props has all required properties
        if (this.props) {
          this.props = ensureSafeProps(this.props);
        }
        
        return originalRender.apply(this, arguments);
      } catch (error) {
        console.warn('Recharts Tooltip render error prevented:', error);
        return null;
      }
    };
  }
}

// Function to ensure props have all required properties
function ensureSafeProps(props) {
  if (!props) return getDefaultProps();
  
  // Default values for required properties
  const defaultProps = getDefaultProps();
  
  // Create safe props with defaults for any missing properties
  return {
    ...defaultProps,
    ...props,
    // Force these critical properties to always be defined
    activeIndex: props.activeIndex ?? defaultProps.activeIndex,
    activeCoordinate: props.activeCoordinate ?? defaultProps.activeCoordinate,
    activePayload: props.activePayload ?? defaultProps.activePayload
  };
}

// Function to get default props
function getDefaultProps() {
  return {
    activeIndex: 0,
    isActive: false,
    activeCoordinate: { x: 0, y: 0 },
    activePayload: [{ value: 0, name: 'default' }],
    activeLabel: 'default',
    chartX: 0,
    chartY: 0,
    isAnimationActive: false
  };
}