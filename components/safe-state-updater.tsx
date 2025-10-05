'use client'

import React, { useEffect, useState } from 'react'

/**
 * A utility component that safely updates state outside of render
 * to prevent "Cannot update a component while rendering a different component" warnings
 */
export function useSafeState<T>(initialState: T): [T, (value: T) => void] {
  const [state, setState] = useState<T>(initialState)
  
  const setSafeState = (value: T) => {
    // Use setTimeout to ensure state updates happen after render is complete
    setTimeout(() => {
      setState(value)
    }, 0)
  }
  
  return [state, setSafeState]
}

/**
 * A utility component that safely updates state after component mounts
 * to prevent "Cannot update a component while rendering a different component" warnings
 */
export function useAfterMountEffect(callback: () => void, deps: React.DependencyList = []) {
  useEffect(() => {
    // Use setTimeout to ensure effect runs after render is complete
    const timeoutId = setTimeout(() => {
      callback()
    }, 0)
    
    return () => clearTimeout(timeoutId)
  }, deps)
}