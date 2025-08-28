"use client"

import { initializeApp } from "firebase/app"
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
} from "firebase/auth"
import { getFirestore } from "firebase/firestore"
import { getStorage } from "firebase/storage"

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
}


// Initialize Firebase
// const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()
const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
const storage = getStorage(app)

// Google provider
const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({
  prompt: "select_account",
})

// Authentication functions
export const signUpWithEmail = async (email: string, password: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    return { user: userCredential.user, error: null }
  } catch (error: any) {
    let errorMessage = "An error occurred during signup"

    switch (error.code) {
      case "auth/email-already-in-use":
        errorMessage = "This email is already registered. Please sign in instead."
        break
      case "auth/weak-password":
        errorMessage = "Password is too weak. Please use at least 6 characters."
        break
      case "auth/invalid-email":
        errorMessage = "Please enter a valid email address."
        break
      default:
        errorMessage = error.message
    }

    return { user: null, error: errorMessage }
  }
}

export const signInWithEmail = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return { user: userCredential.user, error: null }
  } catch (error: any) {
    let errorMessage = "Invalid email or password"

    switch (error.code) {
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        errorMessage = "Invalid email or password. Please check your credentials."
        break
      case "auth/invalid-email":
        errorMessage = "Please enter a valid email address."
        break
      case "auth/too-many-requests":
        errorMessage = "Too many failed attempts. Please try again later."
        break
      default:
        errorMessage = "Login failed. Please try again."
    }

    return { user: null, error: errorMessage }
  }
}

export const signInWithGoogle = async () => {
  try {
    const userCredential = await signInWithPopup(auth, googleProvider)
    return { user: userCredential.user, error: null }
  } catch (error: any) {
    let errorMessage = "Google sign-in failed"

    switch (error.code) {
      case "auth/unauthorized-domain":
        errorMessage = "This domain is not authorized for Google sign-in. Please contact support."
        break
      case "auth/popup-closed-by-user":
        errorMessage = "Sign-in was cancelled. Please try again."
        break
      case "auth/popup-blocked":
        errorMessage = "Pop-up was blocked. Please allow pop-ups and try again."
        break
      default:
        errorMessage = "Google sign-in failed. Please try again."
    }

    return { user: null, error: errorMessage }
  }
}

export const resetPassword = async (email: string) => {
  try {
    await sendPasswordResetEmail(auth, email)
    return { error: null }
  } catch (error: any) {
    let errorMessage = "Failed to send reset email"

    switch (error.code) {
      case "auth/user-not-found":
        errorMessage = "No account found with this email address."
        break
      case "auth/invalid-email":
        errorMessage = "Please enter a valid email address."
        break
      default:
        errorMessage = "Failed to send reset email. Please try again."
    }

    return { error: errorMessage }
  }
}

export const signOut = async () => {
  try {
    await firebaseSignOut(auth)
    return { error: null }
  } catch (error: any) {
    return { error: error.message }
  }
}

export const getCurrentUser = () => {
  return auth.currentUser
}

// Helper functions for compatibility
export const getFirebaseAuth = () => auth
export const getFirebaseDb = () => db
export const getFirebaseStorage = () => storage

// Export Firebase instances
// export { auth, db, storage, app, googleProvider }
export { storage, googleProvider }
export default app
