// Enhanced mock implementation of useAppSelector for Recharts
export const useAppSelector = (selector) => {
  // Create a comprehensive default state to prevent various destructuring errors
  const defaultState = {
    // Recharts Tooltip required properties
    activeIndex: 0,
    isActive: false,
    activeCoordinate: { x: 0, y: 0 },
    activePayload: [{ value: 0, name: 'default' }],
    activeLabel: 'default',
    chartX: 0,
    chartY: 0,
    // Additional Recharts properties
    tooltipPosition: { x: 0, y: 0 },
    tooltipTicks: [],
    tooltipAxis: { x: 0, y: 0 },
    tooltipData: [],
    // Animation properties
    isAnimationActive: false,
    animationDuration: 0,
    // Chart properties
    width: 500,
    height: 300,
    // Legend properties
    legendItems: [],
    // Axis properties
    xAxisMap: {},
    yAxisMap: {},
    // Other common properties
    data: [],
    layout: 'horizontal',
    margin: { top: 5, right: 5, bottom: 5, left: 5 }
  };
  
  try {
    // Always return a valid object with required properties
    if (!selector) return defaultState;
    
    // Apply selector and ensure it returns a valid object
    let selectedState;
    try {
      selectedState = selector(defaultState);
    } catch (selectorError) {
      console.warn('Selector function error:', selectorError);
      return defaultState;
    }
    
    // Handle all possible undefined/null cases
    if (selectedState === undefined || selectedState === null) {
      return defaultState;
    }
    
    // Ensure we always have the critical properties
    return {
      ...defaultState,
      ...selectedState,
      // Force these critical properties to always be defined
      activeIndex: selectedState.activeIndex ?? defaultState.activeIndex,
      activeCoordinate: selectedState.activeCoordinate ?? defaultState.activeCoordinate,
      activePayload: selectedState.activePayload ?? defaultState.activePayload
    };
  } catch (error) {
    console.warn('Error in useAppSelector:', error);
    return defaultState;
  }
};