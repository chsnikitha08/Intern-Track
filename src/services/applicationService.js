// src/services/applicationService.js
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'
import { db, firebaseConfigError } from './firebase'

const COLLECTION = 'applications'

function requireDb() {
  if (!db || firebaseConfigError) {
    throw new Error(firebaseConfigError || 'Firebase is not configured.')
  }
  return db
}

export const addApplication = async (userId, data) => {
  const docRef = await addDoc(collection(requireDb(), COLLECTION), {
    ...data,
    userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return docRef.id
}

export const updateApplication = async (id, data) => {
  const ref = doc(requireDb(), COLLECTION, id)
  await updateDoc(ref, { ...data, updatedAt: serverTimestamp() })
}

export const deleteApplication = async (id) => {
  await deleteDoc(doc(requireDb(), COLLECTION, id))
}

export const getUserApplications = async (userId) => {
  const q = query(
    collection(requireDb(), COLLECTION),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  )
  const snapshot = await getDocs(q)
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
}
