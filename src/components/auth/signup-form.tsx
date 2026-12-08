import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link, useNavigate } from "react-router-dom"

export function SignupForm({ className, ...props }: React.ComponentPropsWithoutRef<"form">) {
  const navigate = useNavigate()
  return (
    <form className={cn("flex flex-col gap-6", className)} onSubmit={(e) => { e.preventDefault(); navigate("/dashboard") }} {...props}>
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="text-balance text-sm text-muted-foreground">Start automating workflows with IVORA in minutes</p>
      </div>
      <div className="grid gap-6">
        <div className="grid gap-2"><Label htmlFor="name">Full name</Label><Input id="name" type="text" placeholder="Alex Morgan" required /></div>
        <div className="grid gap-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="m@example.com" required /></div>
        <div className="grid gap-2"><Label htmlFor="password">Password</Label><Input id="password" type="password" required /></div>
        <Button type="submit" className="w-full">Create account</Button>
        <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
          <span className="relative z-10 bg-background px-2 text-muted-foreground">Or continue with</span>
        </div>
        <Button variant="outline" className="w-full" type="button" onClick={() => navigate("/dashboard")}>Sign up with GitHub</Button>
      </div>
      <div className="text-center text-sm">
        Already have an account? <Link to="/login" className="underline underline-offset-4">Login</Link>
      </div>
    </form>
  )
}
