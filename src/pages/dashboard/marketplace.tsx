import { useState } from "react"
import { AppHeader } from "@/components/dashboard/app-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { marketplaceBots } from "@/data/dashboard"
import { Search, Star, Heart, Zap } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

const categories = ["All", "Lead Gen", "Social Media", "Sales", "Content"] as const

export default function MarketplacePage() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All")
  const items = marketplaceBots.filter((b) => cat === "All" || b.category === cat)
  return (
    <>
      <AppHeader title="Marketplace" subtitle="Automate your business in one click ✨" />
      <ScrollArea className="min-h-0 flex-1">
      <main className="space-y-5 p-4 sm:p-6">
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/40" />
          <Input placeholder="Search bots, templates, integrations..." className="h-9 border-white/10 bg-white/5 pl-9 text-white placeholder:text-white/40" />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} className={cat === c ? "rounded-full bg-violet-600 px-3 py-1.5 text-xs font-medium" : "rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/60"}>{c}</button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((bot) => (
            <Card key={bot.id} className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
              <CardContent className="space-y-3 px-4">
                <div className="flex items-start justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/20 text-violet-200"><Zap className="size-5" /></div>
                  <div className="flex items-center gap-2">
                    {bot.badge && <Badge className="bg-orange-500/20 text-[10px] text-orange-300">{bot.badge}</Badge>}
                    {bot.owned && <Badge className="bg-emerald-500/20 text-[10px] text-emerald-300">OWNED</Badge>}
                    <button type="button" className="text-white/40 hover:text-white"><Heart className="size-4" /></button>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold">{bot.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-white/50">{bot.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {bot.integrations.map((t) => <span key={t} className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-white/55">{t}</span>)}
                </div>
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <span className="inline-flex items-center gap-0.5 text-amber-300"><Star className="size-3 fill-current" />{bot.rating}</span>
                  <span>({bot.reviews})</span>
                  <span className="ml-auto">{bot.runs} runs/mo</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <p className="text-lg font-semibold">${bot.price}<span className="text-sm font-normal text-white/45">/mo</span></p>
                  {bot.owned ? (
                    <Button size="sm" variant="outline" className="border-white/15 bg-transparent text-white hover:bg-white/5">Manage Bot</Button>
                  ) : (
                    <Button size="sm" className="rounded-full bg-violet-600 hover:bg-violet-500">Buy Now</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      </ScrollArea>
    </>
  )
}
