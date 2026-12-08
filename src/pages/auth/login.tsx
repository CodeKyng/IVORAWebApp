import { Link } from "react-router-dom"
import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link to="/" className="flex items-center gap-2 font-medium">
            <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <img src="/logo.png" alt="" className="size-5 object-contain" />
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
        <div className="absolute inset-0 bg-gradient-to-br from-[#3210d8] via-[#5424f5] to-[#0c0b20]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-white">
          <div className="max-w-md space-y-4 text-center">
            <h2 className="text-3xl font-semibold tracking-tight">Automate the work that slows your team down</h2>
            <p className="text-white/80">Connect your tools, deploy AI workflows, and scale outcomes — from lead gen to support.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
