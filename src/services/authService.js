// src/services/authService.js
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth, firebaseConfigError } from './firebase'

function requireAuth() {
  if (!auth || firebaseConfigError) {
    throw new Error(firebaseConfigError || 'Firebase is not configured.')
  }
  return auth
}

export const signUp = async (email, password, displayName) => {
  const userCredential = await createUserWithEmailAndPassword(requireAuth(), email, password)
  await updateProfile(userCredential.user, { displayName })
  return userCredential.user
}

export const logIn = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(requireAuth(), email, password)
  return userCredential.user
}

export const logOut = () => signOut(requireAuth())
