// src/services/firebase.js
// ⚠️  REPLACE these values with your own Firebase project config
// Get them from: https://console.firebase.google.com → Project Settings → Your Apps

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyA-WOSDx0r8BbiLJ6Bh2Pxnfmqu7vdDD_w",
  authDomain: "intern-track-bf64e.firebaseapp.com",
  projectId: "intern-track-bf64e",
  storageBucket: "intern-track-bf64e.firebasestorage.app",
  messagingSenderId: "762167528437",
  appId: "1:762167528437:web:d1aa30cdd06aa0d60deebc",
  measurementId: "G-N9V4TBS7JY"
};


const missingFirebaseEnvVars = Object.entries({
  VITE_FIREBASE_API_KEY: firebaseConfig.apiKey,
  VITE_FIREBASE_AUTH_DOMAIN: firebaseConfig.authDomain,
  VITE_FIREBASE_PROJECT_ID: firebaseConfig.projectId,
  VITE_FIREBASE_MESSAGING_SENDER_ID: firebaseConfig.messagingSenderId,
  VITE_FIREBASE_APP_ID: firebaseConfig.appId,
})
  .filter(([, value]) => !value)
  .map(([key]) => key)

export const firebaseConfigError = missingFirebaseEnvVars.length
  ? `Missing Firebase environment variables: ${missingFirebaseEnvVars.join(', ')}`
  : null

const app = firebaseConfigError ? null : initializeApp(firebaseConfig)

export const auth = app ? getAuth(app) : null
export const db = app ? getFirestore(app) : null
export default app
