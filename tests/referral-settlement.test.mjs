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
