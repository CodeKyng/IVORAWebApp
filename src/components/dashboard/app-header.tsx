import { Bell, Menu, Plus, Search } from "lucide-react"
import { Link, useOutletContext } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { UserMenu } from "@/components/dashboard/user-menu"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { useAuth } from "@/contexts/auth-context"
import { getUserDisplayName } from "@/lib/user-profile"

type AppHeaderProps = { title?: string; subtitle?: string; greeting?: boolean }
type DashboardOutletContext = { onOpenSidebar: () => void }

export function AppHeader({ title, subtitle, greeting }: AppHeaderProps) {
  const { onOpenSidebar } = useOutletContext<DashboardOutletContext>()
  const { user } = useAuth()
  const userName = getUserDisplayName(user)
  const today = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date())

  return (
    <header className="flex flex-wrap items-center gap-3 border-b border-white/5 bg-[#0c0b1a]/80 px-4 py-3 backdrop-blur-md sm:px-6">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="shrink-0 text-white/70 hover:bg-white/10 hover:text-white md:hidden"
        aria-label="Open navigation menu"
        onClick={onOpenSidebar}
      >
        <Menu className="size-5" />
      </Button>
      <div className="min-w-0 flex-1">
        {greeting ? (
          <>
            <h1 className="truncate text-base font-semibold text-white sm:text-lg">Welcome back, {userName}</h1>
            <p className="truncate text-xs text-white/50">{today} · Here&apos;s what&apos;s happening across your automations today.</p>
          </>
        ) : (
          <>
            {title && <h1 className="truncate text-base font-semibold text-white sm:text-lg">{title}</h1>}
            {subtitle && <p className="truncate text-xs text-white/50">{subtitle}</p>}
          </>
        )}
      </div>
      <div className="relative hidden w-full max-w-xs md:block">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/40" />
        <Input placeholder="Search automations, leads, templates..." className="h-9 border-white/10 bg-white/5 pl-9 text-sm text-white placeholder:text-white/40" />
      </div>
      <Button render={<Link to="/dashboard/notifications" />} variant="ghost" size="icon" className="text-white/70 hover:bg-white/10 hover:text-white" aria-label="Open notifications"><Bell className="size-4" /></Button>
      <Button size="sm" className="hidden gap-1.5 rounded-full bg-gradient-to-r from-[#7047ff] to-[#5424f5] sm:inline-flex">
        <Plus className="size-4" /> New Automation
      </Button>
      <ThemeToggle className="text-white/70 hover:bg-white/10 hover:text-white" />
      <UserMenu />
    </header>
  )
}
