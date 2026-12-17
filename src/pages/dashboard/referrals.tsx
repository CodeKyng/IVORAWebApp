import { summarizeReferrals } from "@/lib/referral-metrics"
import { useEffect, useRef, useState } from "react"
import { collection, onSnapshot, query, where } from "firebase/firestore"
import { Copy, Mail, ReceiptText, Users, UserCheck, ShoppingBag, Banknote } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { db } from "@/lib/firebase"
import { AppHeader } from "@/components/dashboard/app-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

type Purchase = { id: string; buyerUid?: string; automation: string; paidCents: number; commissionCents: number }
const usd = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100)
const commission = (paidCents: number) => Math.round(paidCents / 10)

export default function ReferralsPage() {
  const { user } = useAuth()
  const [purchases, setPurchases] = useState<Purchase[] | null>(null)
  const [error, setError] = useState(false)
  const [signups, setSignups] = useState<number | null>(null)
  const [signupError, setSignupError] = useState(false)
  const [feedback, setFeedback] = useState("")
  const input = useRef<HTMLInputElement>(null)
  const uid = user?.uid
  const link = uid ? new URL("/signup?ref=" + encodeURIComponent(uid), window.location.origin).href : ""

  useEffect(() => {
    setSignups(null)
    setSignupError(false)
    setPurchases(null)
    setError(false)
    if (!db || !uid) {
      setError(true)
      setSignupError(true)
      return
    }
    const unsubscribeSignups = onSnapshot(query(collection(db, "referralSignups"), where("referrerUid", "==", uid)), snapshot => {
      setSignups(snapshot.size)
      setSignupError(false)
    }, () => setSignupError(true))
    const unsubscribePurchases = onSnapshot(query(collection(db, "referralPurchases"), where("referrerUid", "==", uid)), snapshot => {
      const rows = snapshot.docs.map(doc => {
        const { buyerUid, automation, paidCents, commissionCents } = doc.data()
        return { id: doc.id, buyerUid, automation, paidCents, commissionCents: commissionCents ?? commission(paidCents) }
      })
      if (rows.some(row => typeof row.automation !== "string" || !Number.isSafeInteger(row.paidCents) || row.paidCents < 0 || !Number.isSafeInteger(row.commissionCents) || row.commissionCents < 0)) {
        setError(true)
        return
      }
      setError(false)
      setPurchases(rows)
    }, () => setError(true))
    return () => {
      unsubscribeSignups()
      unsubscribePurchases()
    }
  }, [uid])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link)
      setFeedback("Referral link copied.")
    } catch {
      input.current?.focus()
      input.current?.select()
      setFeedback("Select Copy from your browser menu to copy the link.")
    }
  }

  const sales = error ? null : purchases
  const counts = summarizeReferrals(signupError ? null : signups, sales)
  const metrics = [
    { label: "Referral signups", value: counts.signups, icon: Users },
    { label: "Signups who purchased", value: counts.buyers, icon: UserCheck },
    { label: "Confirmed purchases", value: counts.purchases, icon: ShoppingBag },
    { label: "Referred sales", value: counts.salesCents === null ? null : usd(counts.salesCents), icon: Banknote },
  ]

  return (
    <div className="flex h-full min-h-0 flex-col">
      <AppHeader title="Referrals" subtitle="Invite clients and track your commission." />
      <ScrollArea className="min-h-0 flex-1">
        <main className="mx-auto grid w-full max-w-6xl gap-4 p-4 sm:p-6 lg:grid-cols-[2fr_1fr]">
          <Card className="relative overflow-hidden border-violet-400/25 bg-gradient-to-br from-[#33215f] via-[#201637] to-[#141020] p-6 text-white sm:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-20 size-64 rounded-full border border-violet-300/10 shadow-[0_0_0_24px_#bfaaff08,0_0_0_48px_#bfaaff08,0_0_0_72px_#bfaaff08]" />
            <div className="relative space-y-3">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Refer a client</h1>
              <p className="max-w-md text-sm leading-relaxed text-violet-100/80">Share your link before your client signs up. Earn 10% of each automation purchase they make.</p>
            </div>
            <div className="relative space-y-2">
              <label htmlFor="referral-link" className="text-sm font-medium">Your referral link</label>
              <div className="flex flex-wrap gap-2">
                <Input ref={input} id="referral-link" value={link} readOnly onFocus={event => event.target.select()} className="min-w-0 flex-[1_1_14rem] border-white/15 bg-black/20" />
                <Button disabled={!link} onClick={copyLink} className="bg-violet-600 text-white hover:bg-violet-500"><Copy />Copy link</Button>
              </div>
              <a className="inline-flex items-center gap-2 text-sm text-violet-200 underline-offset-4 hover:underline" href={"mailto:?subject=Explore%20IVORA&body=" + encodeURIComponent("Here's my link to sign up for IVORA: " + link)}><Mail size={15} />Invite by email</a>
              <p role="status" className="text-xs text-violet-100">{feedback}</p>
            </div>
          </Card>
          <Card className="justify-center border-white/10 bg-[#181426] p-6 text-white">
            <div>
              <h2 className="text-sm text-white/65">Commission earned</h2>
              <p className="mt-2 text-4xl font-semibold tracking-tight">{purchases && !error ? usd(purchases.reduce((total, row) => total + row.commissionCents, 0)) : "—"}</p>
              <p className="mt-3 text-sm text-white/55">From confirmed automation purchases</p>
            </div>
          </Card>
          <section aria-label="Referral activity" className="grid gap-4 sm:grid-cols-2 lg:col-span-2 xl:grid-cols-4">
            {metrics.map(({ label, value, icon: Icon }) => (
              <Card key={label} className="gap-3 border-white/10 bg-[#181426] p-5 text-white">
                <Icon aria-hidden="true" className="size-5 text-violet-300" />
                <h2 className="text-sm text-white/65">{label}</h2>
                <p className="text-3xl font-semibold tracking-tight tabular-nums">{value ?? "—"}</p>
              </Card>
            ))}
            {signupError && <p role="alert" className="text-sm text-white/65 sm:col-span-2">Signup totals are unavailable. Refresh to try again.</p>}
          </section>
          <Card className="border-white/10 bg-[#141120] p-6 text-white lg:col-span-2">
            <h2 className="text-lg font-semibold">Referred purchases</h2>
            {error ? <p role="alert">Purchase history is unavailable. Refresh to try again.</p> : !purchases ? <p role="status">Loading purchases…</p> : purchases.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/15 py-8 text-center">
                <ReceiptText aria-hidden="true" className="mx-auto mb-3 size-6 text-violet-300" />
                <p className="font-medium">No purchases yet</p>
                <p className="mt-1 text-sm text-white/60">When billing confirms a referred sale, your commission appears here.</p>
              </div>
            ) : <div className="overflow-x-auto"><table className="w-full text-left text-sm">
              <thead className="text-white/60"><tr><th>Automation</th><th>Purchase</th><th className="text-right">Commission</th></tr></thead>
              <tbody>{purchases.map(row => <tr key={row.id} className="border-t border-white/10"><td className="py-3">{row.automation}</td><td>{usd(row.paidCents)}</td><td className="text-right text-violet-200">{usd(row.commissionCents)}</td></tr>)}</tbody>
            </table></div>}
          </Card>
        </main>
      </ScrollArea>
    </div>
  )
}
