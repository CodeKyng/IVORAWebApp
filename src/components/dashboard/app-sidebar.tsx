import { NavLink, Link } from "react-router-dom"
import { LayoutGrid, Bot, Store, BarChart3, Settings, Users, CreditCard, HelpCircle, Sparkles, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { UserMenu } from "@/components/dashboard/user-menu"
import { ScrollArea } from "@/components/ui/scroll-area"

const mainNav = [
  { to: "/dashboard", label: "Overview", icon: LayoutGrid, end: true },
  { to: "/dashboard/automations", label: "My Automations", icon: Bot, badge: "3" },
  { to: "/dashboard/marketplace", label: "Marketplace", icon: Store },
  { to: "/dashboard/results", label: "Results", icon: BarChart3, badge: "342" },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
]

export function AppSidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <aside className="flex h-svh w-64 shrink-0 flex-col border-r border-white/5 bg-[#0a0918] text-white">
      <div className="flex items-center justify-between gap-2.5 px-5 py-5">
        <Link to="/dashboard" onClick={onNavigate} className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl">
            <img src="/logo.png" alt="IVORA" className="size-9 object-contain" />
          </div>
          <div className="leading-tight">
            <div className="text-lg font-bold tracking-wide">IVORA</div>
            <div className="text-[10px] uppercase tracking-[0.16em] text-white/50">AI Automation</div>
          </div>
        </Link>
        {onNavigate && (
          <button type="button" onClick={onNavigate} aria-label="Close navigation menu" className="flex size-9 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white md:hidden">
            <X className="size-5" />
          </button>
        )}
      </div>
      <ScrollArea className="min-h-0 flex-1 px-3 py-2">
      <nav className="space-y-6">
        <div>
          <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Main Menu</p>
          <ul className="space-y-0.5">
            {mainNav.map((item) => (
              <li key={item.label}>
                <NavLink to={item.to} end={item.end} onClick={onNavigate} className={({ isActive }) => cn(
                  "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive ? "bg-gradient-to-r from-[#5424f5] to-[#7047ff] text-white shadow-lg shadow-violet-900/40" : "text-white/65 hover:bg-white/5 hover:text-white"
                )}>
                  <item.icon className="size-4 shrink-0 opacity-90" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums">{item.badge}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Workspace</p>
          <ul className="space-y-0.5">
            {[{ to: "/dashboard/settings", label: "Team Members", icon: Users }, { to: "/dashboard/settings", label: "Billing & Usage", icon: CreditCard }, { to: "/dashboard/settings", label: "Help & Support", icon: HelpCircle }].map((item) => (
              <li key={item.label}>
                <NavLink to={item.to} onClick={onNavigate} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-white/65 transition-colors hover:bg-white/5 hover:text-white">
                  <item.icon className="size-4 shrink-0 opacity-90" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      </ScrollArea>
      <div className="space-y-3 border-t border-white/5 p-3">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#1a1535] to-[#120f28] p-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-white/80"><Sparkles className="size-3.5 text-violet-400" /> Automation Credits</div>
          <p className="text-xs text-white/55">7,420 of 10,000 used</p>
          <Progress value={74} className="mt-2 h-1.5 bg-white/10" />
          <p className="mt-1.5 text-[11px] text-white/45">2,580 credits remaining · 74%</p>
          <Button size="sm" className="mt-3 w-full rounded-full bg-gradient-to-r from-[#7047ff] to-[#5424f5] text-xs">Upgrade to Pro</Button>
        </div>
        <UserMenu variant="sidebar" onNavigate={onNavigate} />
      </div>
    </aside>
  )
}
