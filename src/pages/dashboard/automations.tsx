import { useState } from "react"
import { AppHeader } from "@/components/dashboard/app-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { automationCards } from "@/data/dashboard"
import { Bot, MessageSquare, ImageIcon, Search, Plus, Settings2, BarChart3 } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

const icons = [Bot, MessageSquare, ImageIcon]

export default function AutomationsPage() {
  const [filter, setFilter] = useState<"all" | "active" | "paused">("all")
  const filtered = automationCards.filter((a) => (filter === "all" ? true : a.status === filter))
  return (
    <>
      <AppHeader title="My Automations" subtitle="Manage, monitor and optimize your AI workflows." />
      <ScrollArea className="min-h-0 flex-1">
      <main className="space-y-5 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/40" />
            <Input placeholder="Search automations..." className="h-9 border-white/10 bg-white/5 pl-9 text-white placeholder:text-white/40" />
          </div>
          <Button className="gap-1.5 rounded-full bg-gradient-to-r from-[#7047ff] to-[#5424f5]"><Plus className="size-4" /> New Automation</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {([["all", "All"], ["active", "Active"], ["paused", "Paused"]] as const).map(([key, label]) => (
            <button key={key} type="button" onClick={() => setFilter(key)} className={filter === key ? "rounded-full bg-violet-600 px-3 py-1.5 text-xs font-medium" : "rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/60"}>{label}</button>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {filtered.map((bot, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Card key={bot.id} className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
                <CardContent className="space-y-4 px-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300"><Icon className="size-5" /></div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{bot.name}</p>
                          <Badge variant={bot.status === "active" ? "success" : "secondary"} className="text-[10px] capitalize">{bot.status}</Badge>
                        </div>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {bot.integrations.map((t) => <span key={t} className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-white/55">{t}</span>)}
                        </div>
                      </div>
                    </div>
                    <Switch checked={bot.status === "active"} />
                  </div>
                  <p className="text-sm text-white/55">{bot.description}</p>
                  <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3">
                    {[bot.m1, bot.m2].map((m) => (
                      <div key={m.label}>
                        <p className="text-[10px] tracking-wide text-white/40 uppercase">{m.label}</p>
                        <p className="text-xl font-semibold">{m.value}</p>
                        <p className="text-[11px] text-white/40">{m.hint}</p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[11px] text-white/45"><span>Usage</span><span>{bot.progress}%</span></div>
                    <Progress value={bot.progress} className="h-1.5 bg-white/10" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" className="rounded-full bg-violet-600 hover:bg-violet-500">Manage</Button>
                    <Button size="sm" variant="outline" className="gap-1 border-white/10 bg-transparent text-white hover:bg-white/5"><BarChart3 className="size-3.5" /> Results</Button>
                    <Button size="sm" variant="outline" className="border-white/10 bg-transparent text-white hover:bg-white/5"><Settings2 className="size-3.5" /></Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
      </ScrollArea>
    </>
  )
}
