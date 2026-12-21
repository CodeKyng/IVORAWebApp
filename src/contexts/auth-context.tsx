import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  getAdditionalUserInfo,
  updateProfile,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth"
import { doc, getDoc, setDoc, writeBatch, serverTimestamp } from "firebase/firestore"
import { auth, db } from "@/lib/firebase"
import {
  clearStoredReferralRef,
  referralFields,
  signupUrlWithStoredRef,
} from "@/lib/referral-attribution"

export type UserGender = "male" | "female"

type AuthContextValue = {
  user: User | null
  gender: UserGender
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  signUp: (name: string, email: string, password: string, gender: UserGender) => Promise<void>
  updateDisplayName: (name: string) => Promise<void>
  updateAvatarGender: (gender: UserGender) => Promise<void>
  signOut: () => Promise<void>
}

/**
 * Create users/{uid} and, when attributed, referralSignups/{uid}.
 * referralSignups must include referrerUid; optional email/displayName/createdAt
 * are allowed by the published rules in firestore.rules.example.
 */
async function createSignupProfile(uid: string, signupUrl: string, profile: Record<string, unknown>) {
  if (!db) throw new Error("Firestore is not configured.")
  const attribution = referralFields(uid, signupUrl)
  const batch = writeBatch(db)
  batch.set(doc(db, "users", uid), { ...profile, ...attribution })
  if (attribution.referredBy) {
    batch.set(doc(db, "referralSignups", uid), {
      referrerUid: attribution.referredBy,
      email: profile.email ?? null,
      displayName: profile.displayName ?? null,
      createdAt: serverTimestamp(),
    })
  }
  try {
    await batch.commit()
  } catch {
    await setDoc(doc(db, "users", uid), { ...profile, ...attribution }, { merge: true })
    if (attribution.referredBy) {
      try {
        await setDoc(doc(db, "referralSignups", uid), {
          referrerUid: attribution.referredBy,
          email: profile.email ?? null,
          displayName: profile.displayName ?? null,
          createdAt: serverTimestamp(),
        })
      } catch {
        await setDoc(doc(db, "referralSignups", uid), {
          referrerUid: attribution.referredBy,
        })
      }
    } else {
      throw new Error("Could not create user profile.")
    }
  }
  if (attribution.referredBy) clearStoredReferralRef()
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [gender, setGender] = useState<UserGender>("male")
  const [loading, setLoading] = useState(true)
  const [profileRevision, setProfileRevision] = useState(0)

  useEffect(() => {
    if (!auth) {
      setLoading(false)
      return
    }

    let requestId = 0
    const unsub = onAuthStateChanged(auth, async (next) => {
      const currentRequestId = ++requestId
      setUser(next)
      setLoading(true)
      let profileGender: UserGender = "male"
      if (next && db) {
        try {
          const profile = await getDoc(doc(db, "users", next.uid))
          profileGender =
            String(profile.data()?.gender ?? "").toLowerCase() === "female" ? "female" : "male"
        } catch {
          profileGender = "male"
        }
      }
      if (currentRequestId === requestId) {
        setGender(profileGender)
        setLoading(false)
      }
    })
    return unsub
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      gender,
      loading,
      async signIn(email, password) {
        if (!auth)
          throw new Error(
            "Authentication is not configured. Add your Firebase settings to a local .env file.",
          )
        await signInWithEmailAndPassword(auth, email, password)
      },
      async signInWithGoogle() {
        if (!auth)
          throw new Error(
            "Authentication is not configured. Add your Firebase settings to a local .env file.",
          )
        const signupUrl = signupUrlWithStoredRef(window.location.href)
        const result = await signInWithPopup(auth, new GoogleAuthProvider())
        if (db && getAdditionalUserInfo(result)?.isNewUser) {
          await createSignupProfile(result.user.uid, signupUrl, {
            uid: result.user.uid,
            email: result.user.email,
            displayName: result.user.displayName,
            gender: "male",
            createdAt: serverTimestamp(),
          })
        }
      },
      async signUp(name, email, password, selectedGender) {
        if (!auth || !db)
          throw new Error(
            "Authentication is not configured. Add your Firebase settings to a local .env file.",
          )
        if (password.length < 8) {
          throw new Error("Password must be at least 8 characters.")
        }
        const signupUrl = signupUrlWithStoredRef(window.location.href)
        const cred = await createUserWithEmailAndPassword(auth, email, password)
        if (name.trim()) {
          await updateProfile(cred.user, { displayName: name.trim() })
        }
        await createSignupProfile(cred.user.uid, signupUrl, {
          uid: cred.user.uid,
          email: cred.user.email,
          displayName: name.trim() || null,
          gender: selectedGender,
          createdAt: serverTimestamp(),
        })
      },
      async updateAvatarGender(nextGender) {
        if (!user || !db)
          throw new Error("Could not save the avatar preference. Please sign in again.")
        await setDoc(doc(db, "users", user.uid), { gender: nextGender }, { merge: true })
        setGender(nextGender)
      },
      async updateDisplayName(name) {
        const displayName = name.trim()
        if (!user || !db || !displayName) throw new Error("Enter a name and try again.")
        await updateProfile(user, { displayName })
        await setDoc(doc(db, "users", user.uid), { displayName }, { merge: true })
        setProfileRevision((revision) => revision + 1)
      },
      async signOut() {
        if (!auth)
          throw new Error(
            "Authentication is not configured. Add your Firebase settings to a local .env file.",
          )
        await firebaseSignOut(auth)
      },
    }),
    [user, gender, loading, profileRevision],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
