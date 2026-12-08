import { AppHeader } from "@/components/dashboard/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { overviewStats, activityFeed, myAutomations, chartData } from "@/data/dashboard"
import { Link } from "react-router-dom"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Bot, MessageSquare, Sparkles, Shield } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

const icons = [Bot, Sparkles, MessageSquare, Shield]

export default function OverviewPage() {
  return (
    <>
      <AppHeader greeting />
      <ScrollArea className="min-h-0 flex-1">
      <main className="space-y-5 p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {overviewStats.map((stat, i) => {
            const Icon = icons[i]
            return (
              <Card key={stat.label} className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
                <CardContent className="space-y-3 px-4">
                  <div className="flex items-start justify-between">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300"><Icon className="size-4" /></div>
                    <Badge variant="success" className="text-[10px]">{stat.delta}</Badge>
                  </div>
                  <div>
                    <p className="text-xs text-white/50">{stat.label}</p>
                    <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
                    <p className="mt-1 text-[11px] text-white/40">{stat.hint}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
        <div className="grid gap-4 lg:grid-cols-5">
          <Card className="border-white/8 bg-[#12101f] py-4 text-white shadow-none lg:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between px-4 pb-2">
              <div>
                <CardTitle className="text-base">Automation Activity</CardTitle>
                <p className="text-xs text-white/45">Runs and leads generated across all bots</p>
              </div>
            </CardHeader>
            <CardContent className="h-64 px-2 sm:px-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="runsFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7047ff" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#7047ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="day" stroke="rgba(255,255,255,0.35)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.35)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "#1a1530", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }} />
                  <Area type="monotone" dataKey="runs" stroke="#9b80ff" fill="url(#runsFill)" strokeWidth={2} name="Runs" />
                  <Area type="monotone" dataKey="leads" stroke="#c4b5fd" fill="transparent" strokeWidth={1.5} strokeDasharray="4 4" name="Leads" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card className="border-white/8 bg-[#12101f] py-4 text-white shadow-none lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between px-4 pb-2">
              <CardTitle className="text-base">Live Activity Feed</CardTitle>
              <Badge className="bg-emerald-500/20 text-emerald-300">LIVE</Badge>
            </CardHeader>
            <CardContent className="space-y-3 px-4">
              {activityFeed.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className={`mt-1 size-2.5 shrink-0 rounded-full ${item.color}`} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.title}</p>
                    <p className="truncate text-xs text-white/45">{item.meta}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-white/35">{item.time}</span>
                </div>
              ))}
              <Button variant="outline" className="mt-2 w-full border-white/10 bg-transparent text-white/80 hover:bg-white/5">View all activity →</Button>
            </CardContent>
          </Card>
        </div>
        <div>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold">My Automations</h2>
              <Badge variant="secondary" className="bg-white/10 text-white/70">3 active</Badge>
            </div>
            <Link to="/dashboard/automations" className="text-xs text-violet-300 hover:underline">View all automations →</Link>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {myAutomations.map((bot) => (
              <Card key={bot.id} className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
                <CardContent className="space-y-3 px-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-9 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300"><Bot className="size-4" /></div>
                      <div>
                        <p className="font-medium">{bot.name}</p>
                        <p className="text-xs text-white/45">{bot.description}</p>
                      </div>
                    </div>
                    <Switch checked={bot.status === "active"} />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {bot.integrations.map((tag) => (
                      <span key={tag} className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-white/60">{tag}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-3 text-center">
                    <div><p className="text-sm font-semibold">{bot.runs}</p><p className="text-[10px] text-white/40">Runs</p></div>
                    <div><p className="text-sm font-semibold">{bot.metric}</p><p className="text-[10px] text-white/40">{bot.metricLabel}</p></div>
                    <div><p className="text-sm font-semibold">{bot.lastRun}</p><p className="text-[10px] text-white/40">Last run</p></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      </ScrollArea>
    </>
  )
}
