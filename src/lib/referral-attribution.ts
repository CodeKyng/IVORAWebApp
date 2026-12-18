/**
 * Read `?ref=` from the current signup URL and return Firestore profile fields.
 * Rejects self-referrals and invalid codes.
 */
export function referralFields(uid: string, signupUrl: string): { referredBy?: string } {
  try {
    const ref = new URL(signupUrl).searchParams.get("ref")
    if (!ref || ref === uid) return {}
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(ref)) return {}
    return { referredBy: ref }
  } catch {
    return {}
  }
}

/** Build a shareable signup URL for a referrer. */
export function buildReferralLink(referrerUid: string, origin = window.location.origin): string {
  const url = new URL("/signup", origin)
  url.searchParams.set("ref", referrerUid)
  return url.href
}

/** Persist ref from the landing/signup URL so Google OAuth still attributes correctly. */
const STORAGE_KEY = "ivora_referral_ref"

export function captureReferralFromLocation(href = window.location.href): void {
  try {
    const ref = new URL(href).searchParams.get("ref")
    if (ref && /^[A-Za-z0-9_-]{1,128}$/.test(ref)) {
      sessionStorage.setItem(STORAGE_KEY, ref)
    }
  } catch {
    /* ignore */
  }
}

export function consumeStoredReferralRef(): string | null {
  try {
    const ref = sessionStorage.getItem(STORAGE_KEY)
    if (ref) sessionStorage.removeItem(STORAGE_KEY)
    return ref
  } catch {
    return null
  }
}

export function signupUrlWithStoredRef(href = window.location.href): string {
  captureReferralFromLocation(href)
  const stored = (() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY)
    } catch {
      return null
    }
  })()
  if (!stored) return href
  try {
    const url = new URL(href)
    if (!url.searchParams.get("ref")) url.searchParams.set("ref", stored)
    return url.href
  } catch {
    return href
  }
}
