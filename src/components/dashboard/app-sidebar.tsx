import { NavLink, Link } from "react-router-dom"
import { LayoutGrid, Bot, Store, BarChart3, Settings, UsersRound, Users, CreditCard, HelpCircle, Sparkles, X, PanelLeftClose, PanelLeftOpen, Bell } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { UserMenu } from "@/components/dashboard/user-menu"
import { ScrollArea } from "@/components/ui/scroll-area"

const mainNav = [
  { to: "/dashboard", label: "Overview", icon: LayoutGrid, end: true },
  { to: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { to: "/dashboard/automations", label: "My Automations", icon: Bot },
  { to: "/dashboard/marketplace", label: "Marketplace", icon: Store },
  { to: "/dashboard/results", label: "Results", icon: BarChart3 },
  { to: "/dashboard/referrals", label: "Referrals", icon: UsersRound },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
]

export function AppSidebar({
  onNavigate,
  collapsed = false,
  onToggleCollapsed,
}: {
  onNavigate?: () => void
  collapsed?: boolean
  onToggleCollapsed?: () => void
}) {
  return (
    <aside className={cn("flex h-svh shrink-0 flex-col border-r border-white/5 bg-[#0a0918] text-white transition-[width] duration-200 ease-out", collapsed ? "w-20" : "w-64")}>
      <div className={cn("flex items-center gap-2.5 py-5", collapsed ? "justify-center px-3" : "justify-between px-5")}>
        <Link to="/dashboard" onClick={onNavigate} className={cn("flex min-w-0 items-center", collapsed ? "justify-center" : "gap-2.5")}>
          <div className="flex size-9 items-center justify-center rounded-xl">
            <img src="/logo.png" alt="IVORA" className="size-9 object-contain" />
          </div>
          {!collapsed && <div className="leading-tight">
            <div className="text-lg font-bold tracking-wide">IVORA</div>
            <div className="text-[10px] uppercase tracking-[0.16em] text-white/50">AI Automation</div>
          </div>}
        </Link>
        {!onNavigate && onToggleCollapsed && (
          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden size-8 shrink-0 items-center justify-center rounded-lg text-white/65 transition-colors hover:bg-white/10 hover:text-white md:flex"
          >
            {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
          </button>
        )}
        {onNavigate && (
          <button type="button" onClick={onNavigate} aria-label="Close navigation menu" className="flex size-9 items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white md:hidden">
            <X className="size-5" />
          </button>
        )}
      </div>
      <ScrollArea className="min-h-0 flex-1 px-3 py-2">
      <nav className="space-y-6">
        <div>
          {!collapsed && <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Main Menu</p>}
          <ul className="space-y-0.5">
            {mainNav.map((item) => (
              <li key={item.label}>
                <NavLink to={item.to} end={item.end} onClick={onNavigate} className={({ isActive }) => cn(
                  "flex items-center rounded-xl py-2.5 text-sm font-medium transition-colors",
                  collapsed ? "justify-center px-0" : "gap-2.5 px-3",
                  isActive ? "bg-gradient-to-r from-[#5424f5] to-[#7047ff] text-white shadow-lg shadow-violet-900/40" : "text-white/65 hover:bg-white/5 hover:text-white"
                )} title={collapsed ? item.label : undefined}>
                  <item.icon className="size-4 shrink-0 opacity-90" />
                  <span className={cn("flex-1", collapsed && "sr-only")}>{item.label}</span>
                  {item.badge && !collapsed && <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums">{item.badge}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          {!collapsed && <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">Workspace</p>}
          <ul className="space-y-0.5">
            {[{ to: "/dashboard/team", label: "Team Members", icon: Users }, { to: "/dashboard/billing", label: "Billing & Usage", icon: CreditCard }, { to: "/dashboard/help", label: "Help & Support", icon: HelpCircle }].map((item) => (
              <li key={item.label}>
                <NavLink to={item.to} onClick={onNavigate} title={collapsed ? item.label : undefined} className={({ isActive }) => cn("flex items-center rounded-xl py-2.5 text-sm font-medium transition-colors", collapsed ? "justify-center px-0" : "gap-2.5 px-3", isActive ? "bg-gradient-to-r from-[#5424f5] to-[#7047ff] text-white" : "text-white/65 hover:bg-white/5 hover:text-white")}>
                  <item.icon className="size-4 shrink-0 opacity-90" />
                  <span className={collapsed ? "sr-only" : undefined}>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      </ScrollArea>
      <div className={cn("border-t border-white/5 p-3", collapsed ? "flex flex-col items-center gap-2" : "space-y-3")}>
        {collapsed ? (
          <Button
            variant="ghost"
            size="icon"
            title="Marketplace"
            aria-label="Open marketplace"
            className="text-violet-300 hover:bg-white/10 hover:text-violet-200"
            render={<Link to="/dashboard/marketplace" />}
          >
            <Sparkles className="size-4" />
          </Button>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#1a1535] to-[#120f28] p-3">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-white/80">
              <Sparkles className="size-3.5 text-violet-400" /> Live catalog
            </div>
            <p className="text-xs text-white/55">AI Customer Support is available now.</p>
            <Button
              size="sm"
              render={<Link to="/dashboard/marketplace" />}
              className="mt-3 w-full rounded-full bg-gradient-to-r from-[#7047ff] to-[#5424f5] text-xs"
            >
              Open marketplace
            </Button>
          </div>
        )}
        <UserMenu variant={collapsed ? "collapsed" : "sidebar"} onNavigate={onNavigate} />
      </div>
    </aside>
  )
}
