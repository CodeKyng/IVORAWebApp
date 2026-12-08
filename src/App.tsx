import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider } from "@/contexts/auth-context"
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

export default function App() {
  return (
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
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname.replace(/\/$/, "") || "/")

  useEffect(() => {
    const syncPath = () => setPathname(window.location.pathname.replace(/\/$/, "") || "/")
    window.addEventListener("popstate", syncPath)
    return () => window.removeEventListener("popstate", syncPath)
  }, [])

  const Page = pages[pathname] ?? NotFoundPage
  return <Page />
}
