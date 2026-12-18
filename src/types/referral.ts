/** Referral program types — 10% commission on referred automation purchases */

export type ReferralPurchaseStatus = "confirmed" | "pending" | "paid" | "reversed"

export interface ReferralSignup {
  id: string
  referrerUid: string
  email?: string
  displayName?: string
  createdAt?: number
}

export interface ReferralPurchase {
  id: string
  referrerUid: string
  buyerUid?: string
  buyerEmail?: string
  automation: string
  productId?: string
  paidCents: number
  commissionCents: number
  status?: ReferralPurchaseStatus
  createdAt?: number
}

export interface ReferralMetrics {
  signups: number | null
  buyers: number | null
  purchases: number | null
  salesCents: number | null
  commissionCents: number | null
  pendingCommissionCents: number | null
  paidCommissionCents: number | null
  /** 0–100, signups who purchased / signups */
  conversionRate: number | null
  avgCommissionCents: number | null
}
