import { useMemo } from "react"
import { ArrowUpRight, CalendarDays, CircleHelp, CreditCard, Gauge, ReceiptText, Sparkles, Zap } from "lucide-react"
import { Link } from "react-router-dom"
import { AppHeader } from "@/components/dashboard/app-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useUserAutomations } from "@/hooks/useUserAutomations"
import { getProduct } from "@/data/catalog"

function formatRuns(value: number) {
  return new Intl.NumberFormat("en-US").format(value)
}

export default function BillingPage() {
  const { automations, loading } = useUserAutomations()

  const { used, byAutomation, activeCount } = useMemo(() => {
    const list = automations ?? []
    const total = list.reduce((sum, a) => sum + (a.stats?.totalRuns ?? 0), 0)
    const rows = list
      .map((a) => {
        const product = getProduct(a.productId)
        const runs = a.stats?.totalRuns ?? 0
        return {
          name: product?.name ?? a.productId,
          detail: a.status,
          used: runs,
          percent: total > 0 ? Math.round((runs / total) * 100) : 0,
        }
      })
      .sort((a, b) => b.used - a.used)
    return {
      used: total,
      byAutomation: rows,
      activeCount: list.filter((a) => a.status === "active").length,
    }
  }, [automations])

  return (
    <div className="flex h-full min-h-0 flex-col">
      <AppHeader
        title="Billing & Usage"
        subtitle="Usage from your automations. Plan billing is managed with the IVORA team."
      />
      <ScrollArea className="min-h-0 flex-1">
        <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-semibold text-white">Billing & Usage</h1>
                <Badge variant="outline" className="border-white/10 text-white/60">
                  {loading ? "…" : `${activeCount} active`}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-white/50">Run totals from your workspace — not sample data.</p>
            </div>
            <Button render={<Link to="/#pricing" />} className="w-fit gap-2 bg-violet-600 hover:bg-violet-500">
              Compare plans <ArrowUpRight className="size-4" />
            </Button>
          </section>

          <div className="grid gap-4 xl:grid-cols-5">
            <Card className="border-white/10 bg-gradient-to-br from-[#1b1640] via-[#15122b] to-[#12101f] text-white shadow-none xl:col-span-3">
              <CardHeader className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <CardDescription className="text-white/50">USAGE</CardDescription>
                  <CardTitle className="mt-2 text-2xl">Automation runs</CardTitle>
                  <p className="mt-2 max-w-lg text-sm text-white/55">
                    Total successful and failed runs recorded on your activated automations.
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-xl border border-white/10 bg-black/15 p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="flex items-center gap-2 font-medium">
                      <Gauge className="size-4 text-violet-300" /> Lifetime runs
                    </span>
                    <span className="tabular-nums text-white/65">
                      {loading ? "…" : formatRuns(used)}
                    </span>
                  </div>
                  <Progress
                    value={used === 0 ? 0 : 100}
                    className="h-2 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-violet-500 [&>div]:to-fuchsia-500"
                  />
                  <p className="mt-2 text-xs text-white/45">
                    {used === 0
                      ? "No runs yet. Activate an automation to start tracking usage."
                      : "Counts update when automations report stats."}
                  </p>
                </div>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
                <Button render={<Link to="/#pricing" />} size="sm" className="gap-2 bg-violet-600 hover:bg-violet-500">
                  <Sparkles className="size-4" /> View plans
                </Button>
                <Button
                  render={<a href="mailto:hello@ivora.com?subject=Billing%20support" />}
                  size="sm"
                  variant="outline"
                  className="gap-2 border-white/10 bg-transparent text-white hover:bg-white/5"
                >
                  <CircleHelp className="size-4" /> Contact billing
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-white/10 bg-[#12101f] text-white shadow-none xl:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <CalendarDays className="size-4 text-violet-300" /> Plan & payment
                </CardTitle>
                <CardDescription className="text-white/45">
                  Self-serve billing is not enabled yet.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-wide text-white/40">Plan</p>
                  <p className="mt-1 text-lg font-semibold">Not configured</p>
                  <p className="mt-1 text-sm text-white/50">Contact IVORA to set up a paid plan.</p>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="rounded-lg bg-violet-500/10 p-2">
                    <CreditCard className="size-4 text-violet-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">Payment method</p>
                    <p className="mt-1 text-xs text-white/45">No payment method on file</p>
                  </div>
                  <Badge variant="outline" className="ml-auto border-white/10 text-white/50">
                    Not set up
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="usage" className="space-y-4">
            <TabsList className="grid w-full max-w-sm grid-cols-2 border-white/10">
              <TabsTrigger value="usage" className="text-white/55 data-[active]:text-white">
                Usage breakdown
              </TabsTrigger>
              <TabsTrigger value="invoices" className="text-white/55 data-[active]:text-white">
                Invoices
              </TabsTrigger>
            </TabsList>
            <TabsContent value="usage">
              <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
                <CardHeader className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <CardTitle className="text-base">Run usage by automation</CardTitle>
                    <CardDescription className="mt-1 text-white/45">
                      {loading ? "Loading…" : `Breakdown of ${formatRuns(used)} recorded runs.`}
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="border-white/10 text-white/55">
                    <Zap className="size-3" /> Your workspace
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-5">
                  {loading ? (
                    <p className="text-sm text-white/50">Loading usage…</p>
                  ) : byAutomation.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-white/10 px-5 py-12 text-center">
                      <p className="text-sm font-medium">No usage yet</p>
                      <p className="mt-1 text-xs text-white/45">
                        Activate an automation from the marketplace to see run counts here.
                      </p>
                      <Button
                        render={<Link to="/dashboard/marketplace" />}
                        className="mt-4 bg-violet-600 hover:bg-violet-500"
                      >
                        Open marketplace
                      </Button>
                    </div>
                  ) : (
                    <>
                      {byAutomation.map((item) => (
                        <div key={item.name} className="space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                            <div>
                              <p className="text-sm font-medium">{item.name}</p>
                              <p className="mt-0.5 text-xs text-white/40 capitalize">{item.detail}</p>
                            </div>
                            <p className="text-sm tabular-nums text-white/65">
                              {formatRuns(item.used)}{" "}
                              <span className="text-xs text-white/35">runs · {item.percent}%</span>
                            </p>
                          </div>
                          <Progress value={item.percent} className="h-1.5 bg-white/10 [&>div]:bg-violet-500" />
                        </div>
                      ))}
                      <div className="flex items-center justify-between border-t border-white/5 pt-4 text-sm">
                        <span className="text-white/55">Total runs</span>
                        <span className="font-medium tabular-nums">{formatRuns(used)}</span>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="invoices">
              <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
                <CardHeader>
                  <CardTitle className="text-base">Invoice history</CardTitle>
                  <CardDescription className="text-white/45">
                    Invoices appear after a payment method is configured.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center rounded-xl border border-dashed border-white/10 px-5 py-12 text-center">
                    <div className="rounded-full bg-white/5 p-3">
                      <ReceiptText className="size-6 text-white/35" />
                    </div>
                    <p className="mt-3 text-sm font-medium">No invoices available</p>
                    <p className="mt-1 max-w-sm text-xs text-white/45">
                      Contact billing support if you need a receipt or plan change.
                    </p>
                    <Button
                      render={<a href="mailto:hello@ivora.com?subject=Invoice%20request" />}
                      variant="outline"
                      size="sm"
                      className="mt-4 gap-2 border-white/10 bg-transparent text-white hover:bg-white/5"
                    >
                      Request invoice help
                    </Button>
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
