import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { cn } from "@/lib/utils"

type ScrollAreaProps = React.ComponentProps<typeof ScrollAreaPrimitive.Root> & {
  orientation?: "vertical" | "horizontal" | "both"
  viewportClassName?: string
}

function ScrollArea({ className, viewportClassName, orientation = "vertical", children, ...props }: ScrollAreaProps) {
  const horizontal = orientation === "horizontal" || orientation === "both"
  const vertical = orientation === "vertical" || orientation === "both"

  return (
    <ScrollAreaPrimitive.Root className={cn("relative overflow-hidden", className)} {...props}>
      <ScrollAreaPrimitive.Viewport className={cn("size-full rounded-[inherit] outline-none focus-visible:ring-4 focus-visible:ring-ring/50", viewportClassName)}>
        {horizontal ? <ScrollAreaPrimitive.Content>{children}</ScrollAreaPrimitive.Content> : children}
      </ScrollAreaPrimitive.Viewport>
      {vertical && (
        <ScrollAreaPrimitive.Scrollbar
          orientation="vertical"
          className="flex touch-none p-px transition-colors select-none data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2 data-[orientation=vertical]:border-l data-[orientation=vertical]:border-l-transparent"
        >
          <ScrollAreaPrimitive.Thumb className="relative flex-1 rounded-full bg-white/20" />
        </ScrollAreaPrimitive.Scrollbar>
      )}
      {horizontal && (
        <ScrollAreaPrimitive.Scrollbar
          orientation="horizontal"
          className="flex touch-none flex-col p-px transition-colors select-none data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:border-t data-[orientation=horizontal]:border-t-transparent"
        >
          <ScrollAreaPrimitive.Thumb className="relative flex-1 rounded-full bg-white/20" />
        </ScrollAreaPrimitive.Scrollbar>
      )}
      <ScrollAreaPrimitive.Corner className="bg-transparent" />
    </ScrollAreaPrimitive.Root>
  )
}

export { ScrollArea }
