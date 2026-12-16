import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { AppHeader } from "@/components/dashboard/app-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { getProduct } from "@/data/catalog"
import { useUserAutomations } from "@/hooks/useUserAutomations"
import { ActivateDialog } from "@/components/automations/activate-dialog"
import type { CatalogProduct, UserAutomation } from "@/types/automation"
import { Bot, MessageSquare, ImageIcon, Search, Plus, Settings2, BarChart3 } from "lucide-react"

const icons = [Bot, MessageSquare, ImageIcon]

export default function AutomationsPage() {
  const { automations, loading, error, setStatus, refresh } = useUserAutomations()
  const [filter, setFilter] = useState<"all" | "active" | "paused">("all")
  const [q, setQ] = useState("")
  const [configure, setConfigure] = useState<CatalogProduct | null>(null)

  const filtered = useMemo(() => {
    return automations.filter((a) => {
      if (filter === "active" && a.status !== "active") return false
      if (filter === "paused" && a.status !== "paused") return false
      if (!q.trim()) return true
      const product = getProduct(a.productId)
      const hay = `${product?.name ?? a.productId} ${a.productId}`.toLowerCase()
      return hay.includes(q.toLowerCase())
    })
  }, [automations, filter, q])

  const toggle = async (a: UserAutomation, next: boolean) => {
    await setStatus(a.productId, next ? "active" : "paused")
  }

  return (
    <>
      <AppHeader title="My Automations" subtitle="Manage shared-workflow automations for your account" />
      <main className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/40" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search automations..."
              className="h-9 border-white/10 bg-white/5 pl-9 text-white placeholder:text-white/40"
            />
          </div>
          <Link
            to="/dashboard/marketplace"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7047ff] to-[#5424f5] px-4 py-2 text-sm font-medium text-white"
          >
            <Plus className="size-4" /> New Automation
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", "active", "paused"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={
                filter === key
                  ? "rounded-full bg-violet-600 px-3 py-1.5 text-xs font-medium capitalize"
                  : "rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/60 capitalize"
              }
            >
              {key}
            </button>
          ))}
        </div>

        {loading && <p className="text-sm text-white/50">Loading automations…</p>}
        {error && <p className="text-sm text-red-400">{error}</p>}

        {!loading && filtered.length === 0 && (
          <Card className="border-white/8 bg-[#12101f] py-10 text-center text-white shadow-none">
            <CardContent className="space-y-3">
              <p className="text-lg font-medium">No automations yet</p>
              <p className="text-sm text-white/50">
                Activate a product from the marketplace. Each product uses one shared n8n workflow with
                your credentials and config injected at runtime.
              </p>
              <Link
                to="/dashboard/marketplace"
                className="inline-flex rounded-full bg-violet-600 px-4 py-2 text-sm font-medium hover:bg-violet-500"
              >
                Browse marketplace
              </Link>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-4 lg:grid-cols-3">
          {filtered.map((bot, i) => {
            const product = getProduct(bot.productId)
            const Icon = icons[i % icons.length]
            const name = product?.name ?? bot.productId
            const integrations = product?.integrations ?? Object.keys(bot.connections)
            return (
              <Card key={bot.automationId} className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
                <CardContent className="space-y-4 px-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300">
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{name}</p>
                          <Badge
                            variant={bot.status === "active" ? "success" : "secondary"}
                            className="text-[10px] capitalize"
                          >
                            {bot.status}
                          </Badge>
                        </div>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {integrations.map((t) => (
                            <span
                              key={t}
                              className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-white/55"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Switch
                      checked={bot.status === "active"}
                      onCheckedChange={(v) => void toggle(bot, v)}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-lg bg-white/5 py-2">
                      <p className="text-white/40">Runs</p>
                      <p className="font-semibold">{bot.stats.totalRuns}</p>
                    </div>
                    <div className="rounded-lg bg-white/5 py-2">
                      <p className="text-white/40">Success</p>
                      <p className="font-semibold text-emerald-300">{bot.stats.successCount}</p>
                    </div>
                    <div className="rounded-lg bg-white/5 py-2">
                      <p className="text-white/40">Failed</p>
                      <p className="font-semibold text-red-300">{bot.stats.failureCount}</p>
                    </div>
                  </div>

                  <p className="truncate text-[11px] text-white/35">workflow: {bot.workflowId}</p>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 gap-1 border-white/15 bg-transparent text-white hover:bg-white/5"
                      onClick={() => product && setConfigure(product)}
                      disabled={!product}
                    >
                      <Settings2 className="size-3.5" /> Configure
                    </Button>
                    <Link
                      to="/dashboard/results"
                      className="inline-flex items-center justify-center rounded-lg border border-white/15 px-3 text-white hover:bg-white/5"
                    >
                      <BarChart3 className="size-3.5" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>

      {configure && (
        <ActivateDialog
          product={configure}
          open={!!configure}
          onClose={() => setConfigure(null)}
          onActivated={() => void refresh()}
        />
      )}
    </>
  )
}
