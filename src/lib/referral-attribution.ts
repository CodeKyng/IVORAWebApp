/**
 * Referral attribution helpers.
 *
 * 1. Capture `?ref=` early (any route) into sessionStorage.
 * 2. On signup, resolve referrer from URL or stored value.
 * 3. Write users.referredBy + referralSignups/{newUid} = { referrerUid }.
 */

const STORAGE_KEY = "ivora_referral_ref"
const REF_PATTERN = /^[A-Za-z0-9_-]{1,128}$/

function isValidRef(ref: string | null | undefined): ref is string {
  return typeof ref === "string" && REF_PATTERN.test(ref)
}

function readRefFromHref(href: string): string | null {
  try {
    const ref = new URL(href).searchParams.get("ref")
    return isValidRef(ref) ? ref : null
  } catch {
    return null
  }
}

function readStoredRef(): string | null {
  try {
    const ref = sessionStorage.getItem(STORAGE_KEY)
    return isValidRef(ref) ? ref : null
  } catch {
    return null
  }
}

function writeStoredRef(ref: string): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, ref)
  } catch {
    /* private mode */
  }
}

/** Persist `?ref=` from the current URL so OAuth and route changes keep attribution. */
export function captureReferralFromLocation(
  href = typeof window !== "undefined" ? window.location.href : "",
): void {
  const ref = readRefFromHref(href)
  if (ref) writeStoredRef(ref)
}

/**
 * Resolve the referrer uid for a new account.
 * Prefers URL `?ref=`, falls back to sessionStorage (survives Google popup).
 */
export function referralFields(uid: string, signupUrl: string): { referredBy?: string } {
  const fromUrl = readRefFromHref(signupUrl)
  const fromStore = readStoredRef()
  const ref = fromUrl || fromStore
  if (!ref || ref === uid) return {}
  return { referredBy: ref }
}

/** Clear stored ref after a successful attributed signup. */
export function clearStoredReferralRef(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
}

/** Build a shareable signup URL for a referrer. */
export function buildReferralLink(
  referrerUid: string,
  origin = typeof window !== "undefined" ? window.location.origin : "",
): string {
  const url = new URL("/signup", origin || "https://ivora.app")
  url.searchParams.set("ref", referrerUid)
  return url.href
}

/**
 * Ensure the URL passed into referralFields still carries the stored ref.
 */
export function signupUrlWithStoredRef(
  href = typeof window !== "undefined" ? window.location.href : "",
): string {
  captureReferralFromLocation(href)
  const stored = readStoredRef()
  if (!stored) return href
  try {
    const url = new URL(href)
    if (!url.searchParams.get("ref")) url.searchParams.set("ref", stored)
    return url.href
  } catch {
    return href
  }
}

export function peekStoredReferralRef(): string | null {
  return readStoredRef()
}
