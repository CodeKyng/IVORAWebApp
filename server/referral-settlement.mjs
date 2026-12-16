// Called by the billing backend after it verifies a settled USD automation payment.
// purchaseId is the provider-prefixed, immutable payment ID, shared by all retries.
export async function recordSettledPurchase(db, { purchaseId, buyerUid, automation, paidCents }) {
  if (![purchaseId, buyerUid].every(id => typeof id === "string" && id.length && !id.includes("/")) ||
      typeof automation !== "string" || !automation.trim() || !Number.isSafeInteger(paidCents) || paidCents <= 0) {
    throw new Error("Invalid settled automation purchase")
  }
  const purchase = db.collection("billingPurchases").doc(purchaseId)
  return db.runTransaction(async tx => {
    if ((await tx.get(purchase)).exists) return
    const buyer = await tx.get(db.collection("users").doc(buyerUid))
    if (!buyer.exists) throw new Error("Buyer profile is unavailable")
    const referrerUid = buyer.get("referredBy")
    const eligible = typeof referrerUid === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(referrerUid) &&
      referrerUid !== buyerUid && (await tx.get(db.collection("users").doc(referrerUid))).exists
    const payment = { buyerUid, automation, paidCents, currency: "USD" }
    tx.create(purchase, payment)
    if (eligible) {
      tx.create(db.collection("referralPurchases").doc(purchaseId), {
        ...payment, referrerUid, commissionCents: Math.round(paidCents / 10),
      })
    }
  })
}
