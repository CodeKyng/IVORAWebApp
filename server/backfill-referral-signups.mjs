// Run once with an initialized Firebase Admin Firestore instance after updating the rules.
// A signup document contains only attribution. Re-running is safe.
export async function backfillReferralSignups(db) {
  const profiles = db.collection("users").where("referredBy", ">", "").select("referredBy")
  const writer = db.bulkWriter()
  try {
    for await (const profile of profiles.stream()) {
      const referrerUid = profile.get("referredBy")
      if (typeof referrerUid === "string" && referrerUid !== profile.id) {
        await writer.set(db.collection("referralSignups").doc(profile.id), { referrerUid })
      }
    }
  } finally {
    await writer.close()
  }
}
