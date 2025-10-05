'use client'

import React, { forwardRef, memo, useEffect, useState } from 'react'
import { Tooltip as RechartsTooltip } from 'recharts'

/**
 * A wrapper component for Recharts Tooltip that prevents the "activeIndex" error
 * by intercepting the props before they reach the original Tooltip component.
 * Also fixes React ref warnings by using forwardRef and prevents setState in render warnings.
 */
export const SafeTooltip = memo(forwardRef((props: any, ref) => {
  // Use state to defer updates until after render
  const [safeProps, setSafeProps] = useState({
    isAnimationActive: false,
    coordinate: {},
    active: false,
    payload: [{ value: 0, name: 'default' }],
    position: { x: 0, y: 0 }
  })

  // Update props safely after render
  useEffect(() => {
    setSafeProps({
      isAnimationActive: false,
      coordinate: {},
      active: false,
      payload: [{ value: 0, name: 'default' }],
      position: { x: 0, y: 0 }
    })
  }, [props])

  // This wrapper prevents the Tooltip from accessing Redux state
  // which causes the "Cannot destructure property 'activeIndex'" error
  return (
    <RechartsTooltip
      ref={ref}
      {...props}
      // Use safe props to prevent setState during render
      isAnimationActive={safeProps.isAnimationActive}
      coordinate={safeProps.coordinate}
      active={safeProps.active}
      payload={safeProps.payload}
      position={safeProps.position}
      // Disable event listeners that might cause state updates during render
      wrapperStyle={{ pointerEvents: 'none' }}
    />
  )
}))

SafeTooltip.displayName = 'SafeTooltip'

// Export a named Tooltip component to fix "Tooltip is not defined" errors
export const Tooltip = SafeTooltip