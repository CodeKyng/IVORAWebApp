import { useMemo } from "react"
import { Link } from "react-router-dom"
import { Bot, MessageSquare, Sparkles, Store, Activity } from "lucide-react"
import { AppHeader } from "@/components/dashboard/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useUserAutomations } from "@/hooks/useUserAutomations"
import { getProduct } from "@/data/catalog"

export default function OverviewPage() {
  const { automations, loading } = useUserAutomations()

  const stats = useMemo(() => {
    const list = automations ?? []
    const active = list.filter((a) => a.status === "active").length
    const paused = list.filter((a) => a.status === "paused").length
    const totalRuns = list.reduce((sum, a) => sum + (a.stats?.totalRuns ?? 0), 0)
    const successes = list.reduce((sum, a) => sum + (a.stats?.successCount ?? 0), 0)
    return [
      {
        label: "Active automations",
        value: loading ? "…" : String(active),
        hint: paused > 0 ? `${paused} paused` : "From your workspace",
        icon: Bot,
      },
      {
        label: "Total runs",
        value: loading ? "…" : String(totalRuns),
        hint: "Across all automations",
        icon: Activity,
      },
      {
        label: "Successful runs",
        value: loading ? "…" : String(successes),
        hint: totalRuns ? `${Math.round((successes / totalRuns) * 100)}% success rate` : "No runs yet",
        icon: Sparkles,
      },
      {
        label: "Catalog",
        value: "1",
        hint: "AI Customer Support live",
        icon: Store,
      },
    ]
  }, [automations, loading])

  const recent = useMemo(() => {
    const list = [...(automations ?? [])]
    list.sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))
    return list.slice(0, 5)
  }, [automations])

  return (
    <>
      <AppHeader greeting />
      <ScrollArea className="min-h-0 flex-1">
        <main className="space-y-5 p-4 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.label} className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
                  <CardContent className="space-y-3 px-4">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <p className="text-xs text-white/50">{stat.label}</p>
                      <p className="text-2xl font-semibold tracking-tight tabular-nums">{stat.value}</p>
                      <p className="mt-1 text-[11px] text-white/40">{stat.hint}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="grid gap-4 lg:grid-cols-5">
            <Card className="border-white/8 bg-[#12101f] py-4 text-white shadow-none lg:col-span-3">
              <CardHeader className="px-4 pb-2">
                <CardTitle className="text-base">Your automations</CardTitle>
                <p className="text-xs text-white/45">Live status from your workspace — no sample data.</p>
              </CardHeader>
              <CardContent className="space-y-3 px-4">
                {loading ? (
                  <p className="text-sm text-white/50">Loading automations…</p>
                ) : recent.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/15 px-4 py-10 text-center">
                    <Bot className="mx-auto mb-3 size-7 text-violet-300" />
                    <p className="font-medium">No automations yet</p>
                    <p className="mt-1 text-sm text-white/50">
                      Activate AI Customer Support from the marketplace to get started.
                    </p>
                    <Button render={<Link to="/dashboard/marketplace" />} className="mt-4 bg-violet-600 hover:bg-violet-500">
                      Open marketplace
                    </Button>
                  </div>
                ) : (
                  recent.map((bot) => {
                    const product = getProduct(bot.productId)
                    return (
                      <div
                        key={bot.automationId}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium">{product?.name ?? bot.productId}</p>
                          <p className="text-xs text-white/45">
                            {bot.stats?.totalRuns ?? 0} runs · {bot.status}
                          </p>
                        </div>
                        <Badge
                          className={
                            bot.status === "active"
                              ? "bg-emerald-500/20 text-[10px] text-emerald-300"
                              : "bg-white/10 text-[10px] text-white/60"
                          }
                        >
                          {bot.status}
                        </Badge>
                      </div>
                    )
                  })
                )}
                {recent.length > 0 ? (
                  <Button
                    render={<Link to="/dashboard/automations" />}
                    variant="outline"
                    className="w-full border-white/10 bg-transparent text-white/80 hover:bg-white/5"
                  >
                    Manage automations
                  </Button>
                ) : null}
              </CardContent>
            </Card>

            <Card className="border-white/8 bg-[#12101f] py-4 text-white shadow-none lg:col-span-2">
              <CardHeader className="px-4 pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <MessageSquare className="size-4 text-violet-300" /> Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4">
                <div className="rounded-xl border border-dashed border-white/15 px-4 py-10 text-center">
                  <p className="font-medium">No activity yet</p>
                  <p className="mt-1 text-sm text-white/50">
                    Run events appear here once your automations execute.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </ScrollArea>
    </>
  )
}
