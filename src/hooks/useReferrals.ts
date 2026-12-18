import { useEffect, useMemo, useState } from "react"
import {
  collection,
  onSnapshot,
  query,
  where,
  type Timestamp,
} from "firebase/firestore"
import { useAuth } from "@/contexts/auth-context"
import { db } from "@/lib/firebase"
import { commissionFromPaid, summarizeReferrals } from "@/lib/referral-metrics"
import type { ReferralPurchase, ReferralSignup } from "@/types/referral"

function toMillis(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value
  if (value && typeof (value as Timestamp).toMillis === "function") {
    return (value as Timestamp).toMillis()
  }
  return undefined
}

function parsePurchase(id: string, data: Record<string, unknown>): ReferralPurchase | null {
  const automation = data.automation
  const paidCents = data.paidCents
  if (typeof automation !== "string" || !automation.trim()) return null
  if (!Number.isSafeInteger(paidCents) || (paidCents as number) < 0) return null
  const commissionCents =
    Number.isSafeInteger(data.commissionCents) && (data.commissionCents as number) >= 0
      ? (data.commissionCents as number)
      : commissionFromPaid(paidCents as number)
  return {
    id,
    referrerUid: String(data.referrerUid ?? ""),
    buyerUid: typeof data.buyerUid === "string" ? data.buyerUid : undefined,
    buyerEmail: typeof data.buyerEmail === "string" ? data.buyerEmail : undefined,
    automation: automation.trim(),
    productId: typeof data.productId === "string" ? data.productId : undefined,
    paidCents: paidCents as number,
    commissionCents,
    status:
      data.status === "pending" ||
      data.status === "paid" ||
      data.status === "reversed" ||
      data.status === "confirmed"
        ? data.status
        : "confirmed",
    createdAt: toMillis(data.createdAt),
  }
}

function parseSignup(id: string, data: Record<string, unknown>): ReferralSignup {
  return {
    id,
    referrerUid: String(data.referrerUid ?? ""),
    email: typeof data.email === "string" ? data.email : undefined,
    displayName: typeof data.displayName === "string" ? data.displayName : undefined,
    createdAt: toMillis(data.createdAt),
  }
}

export function useReferrals() {
  const { user } = useAuth()
  const uid = user?.uid
  const [signups, setSignups] = useState<ReferralSignup[] | null>(null)
  const [purchases, setPurchases] = useState<ReferralPurchase[] | null>(null)
  const [signupError, setSignupError] = useState(false)
  const [purchaseError, setPurchaseError] = useState(false)

  useEffect(() => {
    setSignups(null)
    setPurchases(null)
    setSignupError(false)
    setPurchaseError(false)

    if (!db || !uid) {
      setSignupError(true)
      setPurchaseError(true)
      return
    }

    const unsubSignups = onSnapshot(
      query(collection(db, "referralSignups"), where("referrerUid", "==", uid)),
      (snapshot) => {
        setSignups(snapshot.docs.map((d) => parseSignup(d.id, d.data())))
        setSignupError(false)
      },
      () => setSignupError(true),
    )

    const unsubPurchases = onSnapshot(
      query(collection(db, "referralPurchases"), where("referrerUid", "==", uid)),
      (snapshot) => {
        const rows: ReferralPurchase[] = []
        for (const docSnap of snapshot.docs) {
          const row = parsePurchase(docSnap.id, docSnap.data())
          if (!row) {
            setPurchaseError(true)
            return
          }
          rows.push(row)
        }
        setPurchaseError(false)
        setPurchases(rows)
      },
      () => setPurchaseError(true),
    )

    return () => {
      unsubSignups()
      unsubPurchases()
    }
  }, [uid])

  const metrics = useMemo(
    () =>
      summarizeReferrals(
        signupError ? null : signups === null ? null : signups.length,
        purchaseError ? null : purchases,
      ),
    [signupError, purchaseError, signups, purchases],
  )

  return {
    uid,
    signups: signupError ? null : signups,
    purchases: purchaseError ? null : purchases,
    metrics,
    signupError,
    purchaseError,
    loading: Boolean(uid) && !signupError && !purchaseError && (signups === null || purchases === null),
  }
}
