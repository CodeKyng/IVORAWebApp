import * as React from "react"
import { cn } from "@/lib/utils"
function Switch({ className, checked, onCheckedChange, disabled, ...props }: {
  className?: string; checked?: boolean; onCheckedChange?: (v: boolean) => void; disabled?: boolean
} & Omit<React.ComponentProps<"button">, "onChange">) {
  return (
    <button type="button" role="switch" aria-checked={checked} disabled={disabled}
      data-state={checked ? "checked" : "unchecked"}
      onClick={() => onCheckedChange?.(!checked)}
      className={cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-xs transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50", checked ? "bg-primary" : "bg-input", className)} {...props}>
      <span className={cn("pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform", checked ? "translate-x-4" : "translate-x-0")} />
    </button>
  )
}
export { Switch }
