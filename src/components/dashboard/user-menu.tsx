import { useState } from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { LogOut, UserRound } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "@/contexts/auth-context"
import { getUserDisplayName, getUserInitials } from "@/lib/user-profile"
import { cn } from "@/lib/utils"

export function UserMenu({ variant = "avatar", onNavigate }: { variant?: "avatar" | "sidebar" | "collapsed"; onNavigate?: () => void }) {
  const { user, signOut, gender } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const name = getUserDisplayName(user)
  const initials = getUserInitials(name)

  async function handleSignOut() {
    setError(null)
    try {
      await signOut()
      navigate("/login", { replace: true })
    } catch {
      setError("Could not log out. Please try again.")
    }
  }

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        aria-label={`Open account menu for ${name}`}
        className={cn(
          "flex cursor-pointer items-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-violet-400",
          variant === "sidebar"
            ? "gap-2.5 px-2 py-2 hover:bg-white/5"
            : "rounded-full focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0b1a]",
        )}
      >
        <Avatar className={cn("size-8", variant !== "sidebar" && "ring-2 ring-white/10")}>
          <AvatarImage src={user?.photoURL || (gender === "female" ? "/avatars/default-female.svg" : "/avatars/default-male.svg")} alt={name} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        {variant === "sidebar" && (
          <span className="min-w-0 flex-1 text-left leading-tight">
            <span className="block truncate text-sm font-medium">{name}</span>
            <span className="block truncate text-[11px] text-white/45">{user?.email ?? ""}</span>
          </span>
        )}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          side={variant === "avatar" ? "bottom" : "top"}
          align="end"
          sideOffset={8}
          collisionPadding={8}
          className="z-[9999]"
        >
          <PopoverPrimitive.Popup className="w-56 rounded-xl border border-white/10 bg-[#17152a] p-1.5 text-white shadow-2xl outline-none data-[open]:animate-in data-[open]:fade-in-0 data-[open]:zoom-in-95">
            <div className="border-b border-white/10 px-3 py-2">
              <p className="truncate text-sm font-medium">{name}</p>
              <p className="truncate text-xs text-white/50">{user?.email ?? ""}</p>
            </div>
            <Link
              to="/dashboard/settings"
              onClick={() => {
                setOpen(false)
                onNavigate?.()
              }}
              className="flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm text-white/80 hover:bg-white/5 hover:text-white"
            >
              <UserRound className="size-4" />
              Account settings
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex min-h-10 w-full items-center gap-2 rounded-lg px-3 text-left text-sm text-white/80 hover:bg-white/5 hover:text-white"
            >
              <LogOut className="size-4" />
              Log Out
            </button>
            {error && <p role="alert" className="px-3 py-1.5 text-xs text-red-300">{error}</p>}
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}
