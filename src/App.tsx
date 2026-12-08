import { useEffect, useState, type ComponentType } from "react"
import LandingPage from "@/pages/publicPages/landingPage"

const pages: Record<string, ComponentType> = {
  "/": LandingPage,
  "/landing": LandingPage,
}

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">404</p>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <a className="text-primary underline underline-offset-4" href="/">
        Return to home
      </a>
    </main>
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
