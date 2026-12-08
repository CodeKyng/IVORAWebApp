import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Outlet } from "react-router-dom"
import { AppSidebar } from "@/components/dashboard/app-sidebar"

export default function DashboardLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  useEffect(() => {
    if (!mobileNavOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileNavOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [mobileNavOpen])

  return (
    <div className="dashboard-shell flex h-svh overflow-hidden bg-[#080712] text-white">
      <div className="hidden h-full md:block">
        <AppSidebar collapsed={sidebarCollapsed} onToggleCollapsed={() => setSidebarCollapsed((value) => !value)} />
      </div>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Outlet context={{ onOpenSidebar: () => setMobileNavOpen(true) }} />
      </div>
      {mobileNavOpen && createPortal(
        <div className="fixed inset-0 z-[1000] md:hidden" role="dialog" aria-modal="true" aria-label="Dashboard navigation">
          <button
            type="button"
            className="absolute inset-0 size-full bg-black/60 backdrop-blur-[2px]"
            aria-label="Close navigation"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 z-10 h-svh shadow-2xl shadow-black/40">
            <AppSidebar collapsed={false} onNavigate={() => setMobileNavOpen(false)} />
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}
