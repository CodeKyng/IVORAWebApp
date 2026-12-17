type ReferralSale = { buyerUid?: string; paidCents: number }

export function summarizeReferrals(signups: number | null, sales: ReferralSale[] | null) {
  const buyers = sales?.every(row => typeof row.buyerUid === "string" && row.buyerUid)
    ? new Set(sales.map(row => row.buyerUid)).size
    : null
  return {
    signups,
    buyers,
    purchases: sales?.length ?? null,
    salesCents: sales?.reduce((total, sale) => total + sale.paidCents, 0) ?? null,
  }
}
