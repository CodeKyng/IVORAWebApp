import { Outlet } from "react-router-dom"
import { AppSidebar } from "@/components/dashboard/app-sidebar"

export default function DashboardLayout() {
  return (
    <div className="dashboard-shell flex h-svh overflow-hidden bg-[#080712] text-white">
      <div className="hidden md:block">
        <AppSidebar />
      </div>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  )
}
