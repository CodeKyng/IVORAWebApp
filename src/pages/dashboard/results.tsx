import { useMemo } from "react"
import { Link } from "react-router-dom"
import { BarChart3, Download } from "lucide-react"
import { AppHeader } from "@/components/dashboard/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useUserAutomations } from "@/hooks/useUserAutomations"
import { getProduct } from "@/data/catalog"

export default function ResultsPage() {
  const { automations, loading } = useUserAutomations()

  const stats = useMemo(() => {
    const list = automations ?? []
    const totalRuns = list.reduce((s, a) => s + (a.stats?.totalRuns ?? 0), 0)
    const success = list.reduce((s, a) => s + (a.stats?.successCount ?? 0), 0)
    const failure = list.reduce((s, a) => s + (a.stats?.failureCount ?? 0), 0)
    const active = list.filter((a) => a.status === "active").length
    return [
      { label: "Active automations", value: loading ? "…" : String(active) },
      { label: "Total runs", value: loading ? "…" : String(totalRuns) },
      { label: "Successful", value: loading ? "…" : String(success) },
      { label: "Failed", value: loading ? "…" : String(failure) },
    ]
  }, [automations, loading])

  const rows = useMemo(() => {
    return [...(automations ?? [])].sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))
  }, [automations])

  return (
    <>
      <AppHeader title="Results" subtitle="Run totals from your activated automations" />
      <ScrollArea className="min-h-0 flex-1">
        <main className="space-y-5 p-4 sm:p-6">
          <div className="flex justify-end gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled
              className="gap-1.5 border-white/10 bg-transparent text-white/50"
              title="Export unlocks when run logs are available"
            >
              <Download className="size-3.5" /> Export
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((s) => (
              <Card key={s.label} className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
                <CardContent className="px-4">
                  <p className="text-xs text-white/50">{s.label}</p>
                  <p className="mt-2 text-2xl font-semibold tabular-nums">{s.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
            <CardHeader className="px-4 pb-2">
              <CardTitle className="text-base">Automation performance</CardTitle>
            </CardHeader>
            <CardContent className="px-4">
              {loading ? (
                <p className="text-sm text-white/50">Loading…</p>
              ) : rows.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/15 px-4 py-12 text-center">
                  <BarChart3 className="mx-auto mb-3 size-7 text-violet-300" />
                  <p className="font-medium">No results yet</p>
                  <p className="mx-auto mt-1 max-w-md text-sm text-white/50">
                    Activate a catalog automation and let it run. Totals update from real execution stats.
                  </p>
                  <Button render={<Link to="/dashboard/marketplace" />} className="mt-4 bg-violet-600 hover:bg-violet-500">
                    Browse marketplace
                  </Button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[28rem] text-left text-sm">
                    <thead className="text-[11px] tracking-wide text-white/40 uppercase">
                      <tr className="border-b border-white/5">
                        {["Automation", "Status", "Runs", "Success", "Failed"].map((h) => (
                          <th key={h} className="px-2 py-2 font-medium">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row) => {
                        const product = getProduct(row.productId)
                        return (
                          <tr key={row.automationId} className="border-b border-white/5">
                            <td className="px-2 py-3 font-medium">{product?.name ?? row.productId}</td>
                            <td className="px-2 py-3 text-white/60">{row.status}</td>
                            <td className="px-2 py-3 tabular-nums">{row.stats?.totalRuns ?? 0}</td>
                            <td className="px-2 py-3 tabular-nums text-emerald-300">
                              {row.stats?.successCount ?? 0}
                            </td>
                            <td className="px-2 py-3 tabular-nums text-amber-200">
                              {row.stats?.failureCount ?? 0}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </ScrollArea>
    </>
  )
}
