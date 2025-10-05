'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { ErrorBoundary } from './error-boundary'

interface SafeSVGImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
}

/**
 * A component that safely renders SVG images with error handling
 * to prevent net::ERR_ABORTED errors for SVG images
 */
export function SafeSVGImage({ src, alt, width = 24, height = 24, className = '' }: SafeSVGImageProps) {
  const [error, setError] = useState(false)
  const [loaded, setLoaded] = useState(false)

  // Reset error state if src changes
  useEffect(() => {
    setError(false)
    setLoaded(false)
  }, [src])

  // Fallback for SVG images that fail to load
  if (error) {
    return (
      <div 
        className={`flex items-center justify-center bg-gray-100 ${className}`}
        style={{ width, height }}
      >
        <span className="text-xs text-gray-500">Image</span>
      </div>
    )
  }

  return (
    <ErrorBoundary
      fallback={
        <div 
          className={`flex items-center justify-center bg-gray-100 ${className}`}
          style={{ width, height }}
        >
          <span className="text-xs text-gray-500">Image</span>
        </div>
      }
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        onError={() => setError(true)}
        onLoad={() => setLoaded(true)}
        style={{ opacity: loaded ? 1 : 0 }}
      />
    </ErrorBoundary>
  )
}