"use client"

import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { DashboardContent } from "@/components/dashboard-content"
import { ErrorBoundary } from "@/components/error-boundary"
import { useEffect } from "react";

// Client-side script to block Vite client requests
export function BlockViteRequests() {
  useEffect(() => {
    // Create a fake response for Vite client requests
    const originalFetch = window.fetch;
    window.fetch = function(input, init) {
      if (typeof input === 'string' && input.includes('/@vite/client')) {
        console.log('Blocked Vite client request');
        return Promise.resolve(new Response('', { status: 200 }));
      }
      return originalFetch.call(this, input, init);
    };
  }, []);
  
  return null;
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <BlockViteRequests />
      <Navbar />
      <ErrorBoundary fallback={<div className="p-8 text-center">Something went wrong loading the dashboard. Please try again.</div>}>
        <Suspense fallback={<div className="p-8 text-center">Loading dashboard...</div>}>
          <DashboardContent />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}
