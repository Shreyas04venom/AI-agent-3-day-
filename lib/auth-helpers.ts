"use client"

import { auth, googleProvider, microsoftProvider } from './firebase'
import { signInWithPopup } from 'firebase/auth'

/**
 * Enhanced Google sign-in function that handles popup closed errors gracefully
 */
export async function enhancedGoogleSignIn() {
  try {
    return await signInWithPopup(auth, googleProvider)
  } catch (error: any) {
    // Don't throw error if user closed the popup
    if (error.code === 'auth/popup-closed-by-user') {
      console.log('Sign-in popup was closed by the user')
      return null
    }
    throw error
  }
}

/**
 * Enhanced Microsoft sign-in function that handles popup closed errors gracefully
 */
export async function enhancedMicrosoftSignIn() {
  try {
    return await signInWithPopup(auth, microsoftProvider)
  } catch (error: any) {
    // Don't throw error if user closed the popup
    if (error.code === 'auth/popup-closed-by-user') {
      console.log('Sign-in popup was closed by the user')
      return null
    }
    throw error
  }
}