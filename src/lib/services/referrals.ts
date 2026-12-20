import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { commissionFromPaid } from "@/lib/referral-metrics"
import type { CatalogProduct } from "@/types/automation"

/**
 * After a referred buyer activates a catalog product, credit the referrer.
 *
 * - One document per buyer+product (doc id = `${buyerUid}_${productId}`)
 * - Re-activating the same product does not create a second purchase
 * - Activating a different product creates another purchase (purchases++)
 * - Buyers count uses unique buyerUid across purchases (first product only bumps buyers)
 *
 * Safe to call when the buyer was not referred — no-op.
 */
export async function recordReferralPurchaseOnActivation(
  buyerUid: string,
  product: CatalogProduct,
): Promise<{ recorded: boolean; reason?: string }> {
  if (!db) return { recorded: false, reason: "no_db" }

  const buyerSnap = await getDoc(doc(db, "users", buyerUid))
  if (!buyerSnap.exists()) return { recorded: false, reason: "no_buyer_profile" }

  const referrerUid = buyerSnap.data()?.referredBy
  if (typeof referrerUid !== "string" || !referrerUid || referrerUid === buyerUid) {
    return { recorded: false, reason: "not_referred" }
  }

  const purchaseId = `${buyerUid}_${product.productId}`
  const purchaseRef = doc(db, "referralPurchases", purchaseId)
  const existing = await getDoc(purchaseRef)
  if (existing.exists()) {
    return { recorded: false, reason: "already_recorded" }
  }

  const paidCents = Math.round((product.priceMonthly ?? 0) * 100)
  if (!Number.isSafeInteger(paidCents) || paidCents <= 0) {
    return { recorded: false, reason: "invalid_price" }
  }

  const commissionCents = commissionFromPaid(paidCents)
  const buyerEmail =
    typeof buyerSnap.data()?.email === "string" ? (buyerSnap.data()!.email as string) : undefined

  await setDoc(purchaseRef, {
    referrerUid,
    buyerUid,
    buyerEmail: buyerEmail ?? null,
    automation: product.name,
    productId: product.productId,
    paidCents,
    commissionCents,
    status: "confirmed",
    currency: "USD",
    createdAt: Date.now(),
    createdAtServer: serverTimestamp(),
  })

  return { recorded: true }
}
