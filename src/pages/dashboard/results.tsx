import { AppHeader } from "@/components/dashboard/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { resultsRows } from "@/data/dashboard"
import { Search, Download } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

const resultStats = [
  { label: "Total Leads", value: "342", delta: "+18.2%" },
  { label: "Messages Sent", value: "856", delta: "+12.4%" },
  { label: "Posts Published", value: "45", delta: "+8.1%" },
  { label: "Conversion", value: "24%", delta: "+3.6 pts" },
]
const statusVariant: Record<string, "success" | "warning" | "secondary" | "default"> = {
  Qualified: "success", Contacted: "warning", Replied: "success", Published: "default", Sent: "secondary",
}

export default function ResultsPage() {
  return (
    <>
      <AppHeader title="Results" subtitle="Every lead, reply and post your automations generated" />
      <ScrollArea className="min-h-0 flex-1">
      <main className="space-y-5 p-4 sm:p-6">
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" className="border-white/10 bg-transparent text-white hover:bg-white/5">Last 30 Days</Button>
          <Button size="sm" className="gap-1.5 bg-violet-600 hover:bg-violet-500"><Download className="size-3.5" /> Export</Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {resultStats.map((s) => (
            <Card key={s.label} className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
              <CardContent className="px-4">
                <div className="flex items-start justify-between">
                  <p className="text-xs text-white/50">{s.label}</p>
                  <Badge variant="success" className="text-[10px]">{s.delta}</Badge>
                </div>
                <p className="mt-2 text-2xl font-semibold">{s.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
          <CardHeader className="flex flex-row flex-wrap items-center gap-2 px-4 pb-2">
            <CardTitle className="text-base">Activity log</CardTitle>
            <div className="relative ml-auto w-full max-w-xs">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-white/40" />
              <Input placeholder="Search contact..." className="h-8 border-white/10 bg-white/5 pl-8 text-xs text-white placeholder:text-white/40" />
            </div>
          </CardHeader>
          <CardContent className="px-0">
            <ScrollArea orientation="horizontal" className="max-w-full">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-[11px] tracking-wide text-white/40 uppercase">
                <tr className="border-b border-white/5">
                  {["Date", "Automation", "Contact", "Type", "Status", "Value"].map((h) => <th key={h} className="px-4 py-2 font-medium">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {resultsRows.map((row, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/[0.03]">
                    <td className="px-4 py-3 whitespace-nowrap"><div>{row.date}</div><div className="text-[11px] text-white/35">{row.time}</div></td>
                    <td className="px-4 py-3">{row.automation}</td>
                    <td className="px-4 py-3"><div className="font-medium">{row.contact}</div><div className="text-[11px] text-white/40">{row.email}</div></td>
                    <td className="px-4 py-3"><Badge variant="secondary" className="bg-white/10 text-[10px] text-white/70">{row.type}</Badge></td>
                    <td className="px-4 py-3"><Badge variant={statusVariant[row.status] ?? "secondary"} className="text-[10px]">{row.status}</Badge></td>
                    <td className="px-4 py-3 tabular-nums">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </ScrollArea>
          </CardContent>
        </Card>
      </main>
      </ScrollArea>
    </>
  )
}
