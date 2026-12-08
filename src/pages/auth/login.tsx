import { Link } from "react-router-dom"
import { LoginForm } from "@/components/auth/login-form"
import { ThemeToggle } from "@/components/ui/theme-toggle"

export default function LoginPage() {
  return (
    <div className="relative grid min-h-svh lg:grid-cols-2">
      <ThemeToggle className="absolute top-4 right-4 z-10" />
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link to="/" className="flex items-center gap-2 font-medium">
            <div className="flex size-8 items-center justify-center rounded-md">
              <img src="/logo.png" alt="" className="size-8 object-contain" />
            </div>
            IVORA
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-[#e4ddff] via-[#f4f1ff] to-[#d9d0ff] dark:from-[#3210d8] dark:via-[#5424f5] dark:to-[#0c0b20]" />
        <img src="/logo.png" alt="" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 z-0 w-3/4 max-w-md -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.12] dark:opacity-[0.18]" />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-12 text-[#17104a] dark:text-white">
          <div className="max-w-md space-y-4 text-center">
            <h2 className="text-3xl font-semibold tracking-tight">Automate the work that slows your team down</h2>
            <p className="text-[#514b73] dark:text-white/80">Connect your tools, deploy AI workflows, and scale outcomes â€” from lead gen to support.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

