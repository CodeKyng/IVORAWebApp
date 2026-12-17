import assert from "node:assert/strict"
import test from "node:test"
import { referralFields } from "../src/lib/referral-attribution.ts"
import { recordSettledPurchase } from "../server/referral-settlement.mjs"

test("referred signup receives one commission per settled purchase, including retries", async () => {
  const docs = new Map([["users/partner", {}]])
  docs.set("users/client", referralFields("client", "https://example.test/signup?ref=partner"))
  const db = {
    collection: name => ({ doc: id => name + "/" + id }),
    runTransaction: callback => callback({
      get: key => ({ exists: docs.has(key), get: field => docs.get(key)?.[field] }),
      create(key, value) {
        assert.equal(docs.has(key), false)
        docs.set(key, value)
      },
    }),
  }
  const payment = { purchaseId: "test-123", automation: "Lead Gen Bot", buyerUid: "client", paidCents: 2900 }
  await recordSettledPurchase(db, payment)
  await recordSettledPurchase(db, payment)
  assert.equal(docs.get("referralPurchases/test-123").commissionCents, 290)
  assert.equal(docs.get("referralPurchases/test-123").referrerUid, "partner")
  docs.set("users/direct", referralFields("direct", "https://example.test/signup"))
  await recordSettledPurchase(db, { ...payment, buyerUid: "direct", purchaseId: "test-124" })
  assert.equal(docs.has("referralPurchases/test-124"), false)
})
import { summarizeReferrals } from "../src/lib/referral-metrics.ts"
import { backfillReferralSignups } from "../server/backfill-referral-signups.mjs"

test("backfill retries and multiple sales per client preserve distinct signup and buyer counts", async () => {
  const docs = new Map()
  for (const [id, ref] of [["one", "partner"], ["two", "partner"], ["three", "partner"], ["four", "other"]]) {
    docs.set("users/" + id, referralFields(id, "https://example.test/signup?ref=" + ref))
  }
  docs.set("users/partner", {})
  const profiles = [...docs].filter(([, p]) => p.referredBy).map(([key, profile]) => ({
    id: key.split("/")[1], get: field => profile[field],
  }))
  const db = {
    collection: name => ({
      doc: id => name + "/" + id,
      where: () => ({ select: () => ({ stream: () => profiles }) }),
    }),
    bulkWriter: () => ({ set: (key, value) => docs.set(key, value), close() {} }),
    runTransaction: callback => callback({
      get: key => ({ exists: docs.has(key), get: field => docs.get(key)?.[field] }),
      create(key, value) { assert.ok(!docs.has(key)); docs.set(key, value) },
    }),
  }
  await backfillReferralSignups(db)
  await backfillReferralSignups(db)
  for (const [id, buyerUid] of [["a","one"], ["b","one"], ["c","two"], ["a","one"]]) {
    await recordSettledPurchase(db, { purchaseId: id, buyerUid, automation: "Alerts", paidCents: 2900 })
  }
  const rows = name => [...docs].filter(([key, row]) => key.startsWith(name + "/") && row.referrerUid === "partner").map(([, row]) => row)
  assert.deepEqual(summarizeReferrals(rows("referralSignups").length, rows("referralPurchases")), {
    signups: 3, buyers: 2, purchases: 3, salesCents: 8700,
  })
})
