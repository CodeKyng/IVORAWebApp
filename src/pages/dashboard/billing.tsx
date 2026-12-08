import { ArrowUpRight, CalendarDays, Check, CircleHelp, CreditCard, Download, Gauge, ReceiptText, Sparkles, Zap } from "lucide-react"
import { Link } from "react-router-dom"
import { AppHeader } from "@/components/dashboard/app-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const usageByAutomation = [
  { name: "Lead Generation Bot", detail: "Lead discovery and qualification", used: 3_840, percent: 52, color: "[&>div]:bg-violet-500" },
  { name: "DM Auto-Reply Bot", detail: "Instagram and WhatsApp replies", used: 2_140, percent: 29, color: "[&>div]:bg-fuchsia-500" },
  { name: "Content Poster", detail: "Content generation and publishing", used: 1_440, percent: 19, color: "[&>div]:bg-sky-500" },
]

function formatRuns(value: number) {
  return new Intl.NumberFormat("en-US").format(value)
}

export default function BillingPage() {
  const used = 7_420
  const limit = 10_000
  const percent = Math.round((used / limit) * 100)

  return (
    <div className="flex h-full min-h-0 flex-col">
      <AppHeader title="Billing & Usage" subtitle="Manage your plan, monitor automation runs, and review invoices." />
      <ScrollArea className="min-h-0 flex-1">
        <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-semibold text-white">Billing & Usage</h1>
                <Badge variant="success"><span className="size-1.5 rounded-full bg-emerald-400" /> Active plan</Badge>
              </div>
              <p className="mt-1 text-sm text-white/50">Your plan and automation usage at a glance.</p>
            </div>
            <Button render={<Link to="/#pricing" />} className="w-fit gap-2 bg-violet-600 hover:bg-violet-500">Compare plans <ArrowUpRight className="size-4" /></Button>
          </section>

          <div className="grid gap-4 xl:grid-cols-5">
            <Card className="border-white/10 bg-gradient-to-br from-[#1b1640] via-[#15122b] to-[#12101f] text-white shadow-none xl:col-span-3">
              <CardHeader className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <CardDescription className="text-white/50">CURRENT PLAN</CardDescription>
                  <CardTitle className="mt-2 flex flex-wrap items-center gap-2 text-2xl">IVORA Pro <Badge className="border-0 bg-violet-500/20 text-violet-200">PRO</Badge></CardTitle>
                  <p className="mt-2 max-w-lg text-sm text-white/55">More runs and advanced tools for your growing automation workspace.</p>
                </div>
                <div className="shrink-0 text-left sm:text-right"><span className="text-3xl font-semibold">$79</span><span className="text-sm text-white/45"> / month</span></div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-xl border border-white/10 bg-black/15 p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="flex items-center gap-2 font-medium"><Gauge className="size-4 text-violet-300" /> Monthly automation runs</span>
                    <span className="tabular-nums text-white/65">{formatRuns(used)} / {formatRuns(limit)}</span>
                  </div>
                  <Progress value={percent} className="h-2 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-violet-500 [&>div]:to-fuchsia-500" />
                  <div className="mt-2 flex justify-between gap-3 text-xs text-white/45"><span>{percent}% used</span><span>{formatRuns(limit - used)} runs remaining</span></div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {["10,000 runs per month", "Unlimited active automations", "Priority support"].map((feature) => <div key={feature} className="flex items-start gap-2 text-xs text-white/65"><Check className="mt-0.5 size-3.5 shrink-0 text-violet-300" />{feature}</div>)}
                </div>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
                <Button render={<Link to="/#pricing" />} size="sm" className="gap-2 bg-violet-600 hover:bg-violet-500"><Sparkles className="size-4" /> Upgrade plan</Button>
                <Button render={<a href="mailto:hello@ivora.com?subject=Billing%20support" />} size="sm" variant="outline" className="gap-2 border-white/10 bg-transparent text-white hover:bg-white/5"><CircleHelp className="size-4" /> Contact billing</Button>
              </CardFooter>
            </Card>

            <Card className="border-white/10 bg-[#12101f] text-white shadow-none xl:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base"><CalendarDays className="size-4 text-violet-300" /> Current billing cycle</CardTitle>
                <CardDescription className="text-white/45">Your plan renews monthly.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-wide text-white/40">Billing frequency</p>
                  <p className="mt-1 text-lg font-semibold">Monthly</p>
                  <p className="mt-1 text-sm text-white/50">$79.00 USD per cycle</p>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="rounded-lg bg-violet-500/10 p-2"><CreditCard className="size-4 text-violet-300" /></div>
                  <div className="min-w-0"><p className="text-sm font-medium">Payment method</p><p className="mt-1 text-xs text-white/45">No payment method on file</p></div>
                  <Badge variant="outline" className="ml-auto border-white/10 text-white/50">Not set up</Badge>
                </div>
                <p className="text-xs leading-relaxed text-white/40">Billing is currently managed with the IVORA team. Contact billing support for payment setup or plan changes.</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="usage" className="space-y-4">
            <TabsList className="grid w-full max-w-sm grid-cols-2 border-white/10">
              <TabsTrigger value="usage" className="text-white/55 data-[active]:text-white">Usage breakdown</TabsTrigger>
              <TabsTrigger value="invoices" className="text-white/55 data-[active]:text-white">Invoices</TabsTrigger>
            </TabsList>
            <TabsContent value="usage">
              <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
                <CardHeader className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div><CardTitle className="text-base">Run usage by automation</CardTitle><CardDescription className="mt-1 text-white/45">Breakdown of {formatRuns(used)} runs this billing cycle.</CardDescription></div>
                  <Badge variant="outline" className="border-white/10 text-white/55"><Zap className="size-3" /> This cycle</Badge>
                </CardHeader>
                <CardContent className="space-y-5">
                  {usageByAutomation.map((item) => (
                    <div key={item.name} className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                        <div><p className="text-sm font-medium">{item.name}</p><p className="mt-0.5 text-xs text-white/40">{item.detail}</p></div>
                        <p className="text-sm tabular-nums text-white/65">{formatRuns(item.used)} <span className="text-xs text-white/35">runs · {item.percent}%</span></p>
                      </div>
                      <Progress value={item.percent} className={`h-1.5 bg-white/10 ${item.color}`} />
                    </div>
                  ))}
                  <div className="flex items-center justify-between border-t border-white/5 pt-4 text-sm"><span className="text-white/55">Total this cycle</span><span className="font-medium tabular-nums">{formatRuns(used)} / {formatRuns(limit)} runs</span></div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="invoices">
              <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
                <CardHeader><CardTitle className="text-base">Invoice history</CardTitle><CardDescription className="text-white/45">Invoices and receipts for your account.</CardDescription></CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center rounded-xl border border-dashed border-white/10 px-5 py-12 text-center">
                    <div className="rounded-full bg-white/5 p-3"><ReceiptText className="size-6 text-white/35" /></div>
                    <p className="mt-3 text-sm font-medium">No invoices available</p>
                    <p className="mt-1 max-w-sm text-xs leading-relaxed text-white/45">Invoices will appear here once billing is set up for your account.</p>
                    <Button render={<a href="mailto:hello@ivora.com?subject=Invoice%20request" />} variant="outline" size="sm" className="mt-4 gap-2 border-white/10 bg-transparent text-white hover:bg-white/5"><Download className="size-3.5" /> Request invoice help</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </ScrollArea>
    </div>
  )
}
