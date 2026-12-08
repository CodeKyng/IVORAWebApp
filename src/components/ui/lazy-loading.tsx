import { cn } from "@/lib/utils"

function LoadingBlock({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-lg bg-muted", className)} />
}

export function LazyLoading({ label = "Preparing your IVORA workspace" }: { label?: string }) {
  return (
    <main className="min-h-svh bg-background px-4 py-8 text-foreground sm:px-6" role="status" aria-live="polite" aria-busy="true">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
            <img src="/logo.png" alt="" className="size-7 object-contain" />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide">IVORA</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
          <span className="sr-only">Loading</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="space-y-4 rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <LoadingBlock className="h-3 w-28" />
                <LoadingBlock className="size-9 rounded-xl" />
              </div>
              <LoadingBlock className="h-8 w-24" />
              <LoadingBlock className="h-3 w-32" />
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-5">
          <div className="space-y-5 rounded-2xl border border-border bg-card p-5 lg:col-span-3">
            <div className="space-y-2">
              <LoadingBlock className="h-5 w-40" />
              <LoadingBlock className="h-3 w-56 max-w-full" />
            </div>
            <LoadingBlock className="h-64 w-full rounded-xl" />
          </div>
          <div className="space-y-5 rounded-2xl border border-border bg-card p-5 lg:col-span-2">
            <LoadingBlock className="h-5 w-36" />
            {Array.from({ length: 5 }, (_, index) => (
              <div key={index} className="flex items-center gap-3">
                <LoadingBlock className="size-2.5 rounded-full" />
                <div className="flex-1 space-y-2">
                  <LoadingBlock className="h-3 w-3/4" />
                  <LoadingBlock className="h-3 w-1/2" />
                </div>
                <LoadingBlock className="h-3 w-10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
