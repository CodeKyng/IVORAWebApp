import { ArrowUpRight, ArrowLeft, Sparkles } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"

import { useAuth } from "@/contexts/auth-context"
import { Loader } from "@/components/ui/loader"

export default function NotFoundPage() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  function goBack() {
    if (window.history.length > 1) navigate(-1)
    else navigate("/", { replace: true })
  }

  if (loading) return <Loader label="Checking your session" />

  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-5 py-16 text-foreground sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-[10%] bottom-[8%] size-48 rounded-full bg-violet-400/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <div className="mb-8 flex items-center justify-center gap-2 text-sm font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          <Sparkles className="size-4 text-primary" /> IVORA navigation
        </div>

        <div className="relative mx-auto mb-4 flex items-center justify-center gap-1 text-[clamp(8rem,28vw,17rem)] leading-[0.78] font-semibold tracking-[-0.1em] text-foreground/10 select-none" aria-hidden="true">
          <span>4</span>
          <span className="relative inline-flex size-[0.76em] items-center justify-center rounded-full border-[0.045em] border-primary/35 text-primary/75">
            <span className="absolute inset-[0.14em] rounded-full border border-primary/25" />
            <img src="/logo.png" alt="" className="relative size-[0.4em] object-contain opacity-80" />
          </span>
          <span>4</span>
        </div>

        <p className="mb-3 font-mono text-xs tracking-[0.24em] text-primary uppercase">Error 404 · Page not found</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">This page isn&apos;t in the workflow.</h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          The address may be outdated, or the page may have moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={goBack} size="lg" className="gap-2">
            <ArrowLeft className="size-4" /> Go back
          </Button>
          <Button render={<Link to={user ? "/dashboard/settings" : "/"} />} variant="outline" size="lg" className="gap-2">
            {user ? "Go to profile" : "Back to landing page"} <ArrowUpRight className="size-4" />
          </Button>
        </div>

        <nav aria-label="Helpful links" className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <Link to="/#features" className="transition-colors hover:text-foreground">Features</Link>
          <Link to="/#integrations" className="transition-colors hover:text-foreground">Integrations</Link>
          <Link to="/#faq" className="transition-colors hover:text-foreground">FAQs</Link>
          <Link to="/login" className="transition-colors hover:text-foreground">Log in</Link>
        </nav>
      </div>
    </main>
  )
}
