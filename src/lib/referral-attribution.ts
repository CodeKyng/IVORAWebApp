export function referralFields(uid: string, signupUrl: string) {
  const ref = new URL(signupUrl).searchParams.get("ref")
  return ref && ref !== uid && /^[A-Za-z0-9_-]{1,128}$/.test(ref) ? { referredBy: ref } : {}
}
