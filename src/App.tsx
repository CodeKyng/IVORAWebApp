import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "@/contexts/auth-context"
import { ThemeProvider } from "@/contexts/theme-context"
import { RequireAuth } from "@/components/auth/require-auth"
import LandingPage from "@/pages/landing"
import LoginPage from "@/pages/auth/login"
import SignupPage from "@/pages/auth/signup"
import DashboardLayout from "@/layouts/dashboard-layout"
import OverviewPage from "@/pages/dashboard/overview"
import AutomationsPage from "@/pages/dashboard/automations"
import MarketplacePage from "@/pages/dashboard/marketplace"
import ResultsPage from "@/pages/dashboard/results"
import SettingsPage from "@/pages/dashboard/settings"
import NotificationsPage from "@/pages/dashboard/notifications"
import NotFoundPage from "@/pages/not-found"
import BillingPage from "@/pages/dashboard/billing"
import TeamMembersPage from "@/pages/dashboard/team-members"
import HelpSupportPage from "@/pages/dashboard/help-support"

export default function App() {
  
  return (
    <ThemeProvider>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <DashboardLayout />
              </RequireAuth>
            }
          >
            <Route index element={<OverviewPage />} />
            <Route path="automations" element={<AutomationsPage />} />
            <Route path="marketplace" element={<MarketplacePage />} />
            <Route path="results" element={<ResultsPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="billing" element={<BillingPage />} />
            <Route path="team" element={<TeamMembersPage />} />
            <Route path="help" element={<HelpSupportPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </ThemeProvider>
  )
}
