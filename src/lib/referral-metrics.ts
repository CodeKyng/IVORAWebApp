import type { ReferralMetrics, ReferralPurchase, ReferralSignup } from "@/types/referral"

const COMMISSION_RATE = 0.1

export function commissionFromPaid(paidCents: number): number {
  if (!Number.isSafeInteger(paidCents) || paidCents < 0) return 0
  return Math.round(paidCents * COMMISSION_RATE)
}

export function formatUsd(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100)
}

export function formatPercent(value: number | null): string {
  if (value === null || Number.isNaN(value)) return "—"
  return `${value.toFixed(value % 1 === 0 ? 0 : 1)}%`
}

/**
 * Aggregate referral performance for the dashboard.
 * Pass null for signups/sales when the live query failed so UI can show "—".
 */
export function summarizeReferrals(
  signups: number | null,
  sales: ReferralPurchase[] | null,
): ReferralMetrics {
  if (sales === null && signups === null) {
    return {
      signups: null,
      buyers: null,
      purchases: null,
      salesCents: null,
      commissionCents: null,
      pendingCommissionCents: null,
      paidCommissionCents: null,
      conversionRate: null,
      avgCommissionCents: null,
    }
  }

  const safeSales = sales ?? []
  const buyerIds = safeSales
    .map((row) => row.buyerUid)
    .filter((id): id is string => typeof id === "string" && id.length > 0)
  const buyers = sales === null ? null : new Set(buyerIds).size

  const salesCents = sales === null ? null : safeSales.reduce((t, s) => t + s.paidCents, 0)
  const commissionCents =
    sales === null ? null : safeSales.reduce((t, s) => t + s.commissionCents, 0)

  let pendingCommissionCents: number | null = null
  let paidCommissionCents: number | null = null
  if (sales !== null) {
    pendingCommissionCents = 0
    paidCommissionCents = 0
    for (const row of safeSales) {
      const status = row.status ?? "confirmed"
      if (status === "paid") paidCommissionCents += row.commissionCents
      else if (status !== "reversed") pendingCommissionCents += row.commissionCents
    }
  }

  let conversionRate: number | null = null
  if (signups !== null && buyers !== null) {
    conversionRate = signups === 0 ? 0 : Math.min(100, (buyers / signups) * 100)
  }

  const purchaseCount = sales === null ? null : safeSales.length
  const avgCommissionCents =
    commissionCents === null || purchaseCount === null || purchaseCount === 0
      ? purchaseCount === 0
        ? 0
        : null
      : Math.round(commissionCents / purchaseCount)

  return {
    signups,
    buyers,
    purchases: purchaseCount,
    salesCents,
    commissionCents,
    pendingCommissionCents,
    paidCommissionCents,
    conversionRate,
    avgCommissionCents,
  }
}

export function sortPurchasesNewest(rows: ReferralPurchase[]): ReferralPurchase[] {
  return [...rows].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
}

export function sortSignupsNewest(rows: ReferralSignup[]): ReferralSignup[] {
  return [...rows].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
}

export function formatRelativeTime(ms?: number): string {
  if (!ms) return "—"
  const diff = Date.now() - ms
  if (diff < 0) return "just now"
  const mins = Math.floor(diff / 60_000)
  if (mins < 1) return "just now"
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}
