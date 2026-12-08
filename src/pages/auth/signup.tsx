import { Link } from "react-router-dom"
import { SignupForm } from "@/components/auth/signup-form"

export default function SignupPage() {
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
            <SignupForm />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0c0b20] via-[#3210d8] to-[#7047ff]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-white">
          <div className="max-w-md space-y-4 text-center">
            <h2 className="text-3xl font-semibold tracking-tight">Join teams shipping AI automations with IVORA</h2>
            <p className="text-white/80">Marketplace bots, live activity, and results — one workspace for every workflow.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
