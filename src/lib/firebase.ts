import { initializeApp, getApps, type FirebaseApp } from "firebase/app"
import { getAuth, type Auth } from "firebase/auth"
import { getFirestore, type Firestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string,
}

const requiredConfigValues = Object.values(firebaseConfig)

export const isFirebaseConfigured = requiredConfigValues.every(
  (value) => typeof value === "string" && value.trim().length > 0,
)

function createFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured) return null
  if (getApps().length) return getApps()[0]!
  return initializeApp(firebaseConfig)
}

export const app = createFirebaseApp()
export const auth: Auth | null = app ? getAuth(app) : null
export const db: Firestore | null = app ? getFirestore(app) : null
