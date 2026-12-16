import { lazy, Suspense } from "react"
import { Loader } from "@/components/ui/loader"
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom"
import { AuthProvider } from "@/contexts/auth-context"
import { ThemeProvider } from "@/contexts/theme-context"
import { RequireAuth } from "@/components/auth/require-auth"

const LandingPage = lazy(() => import("@/pages/landing"))
const LoginPage = lazy(() => import("@/pages/auth/login"))
const SignupPage = lazy(() => import("@/pages/auth/signup"))
const DashboardLayout = lazy(() => import("@/layouts/dashboard-layout"))
const OverviewPage = lazy(() => import("@/pages/dashboard/overview"))
const AutomationsPage = lazy(() => import("@/pages/dashboard/automations"))
const MarketplacePage = lazy(() => import("@/pages/dashboard/marketplace"))
const ResultsPage = lazy(() => import("@/pages/dashboard/results"))
const SettingsPage = lazy(() => import("@/pages/dashboard/settings"))
const NotificationsPage = lazy(() => import("@/pages/dashboard/notifications"))
const NotFoundPage = lazy(() => import("@/pages/not-found"))
const BillingPage = lazy(() => import("@/pages/dashboard/billing"))
const TeamMembersPage = lazy(() => import("@/pages/dashboard/team-members"))
const HelpSupportPage = lazy(() => import("@/pages/dashboard/help-support"))
const ReferralsPage = lazy(() => import("@/pages/dashboard/referrals"))
const loadPublicPages = () => import("@/pages/publicPages/public-pages")
const PublicLayout = lazy(() => loadPublicPages().then(module => ({ default: module.PublicLayout })))
const ProductPage = lazy(() => loadPublicPages().then(module => ({ default: module.ProductPage })))
const SolutionsPage = lazy(() => loadPublicPages().then(module => ({ default: module.SolutionsPage })))
const ResourcesPage = lazy(() => loadPublicPages().then(module => ({ default: module.ResourcesPage })))

export default function App() {
  
  return (
    <ThemeProvider>
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<Loader label="Loading your page" />}>
          <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/pricing" element={<Navigate to="/#pricing" replace />} />
          <Route element={<PublicLayout />}>
            <Route path="/product" element={<ProductPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
          </Route>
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
            <Route path="referrals" element={<ReferralsPage />} />
            <Route path="results" element={<ResultsPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="billing" element={<BillingPage />} />
            <Route path="team" element={<TeamMembersPage />} />
            <Route path="help" element={<HelpSupportPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
    </ThemeProvider>
  )
}
