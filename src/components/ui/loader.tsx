export function Loader({ label = "Loading your page" }: { label?: string }) {
  return (
    <div role="status" className="grid min-h-svh place-content-center justify-items-center gap-5 bg-background px-6 text-foreground">
      <div aria-hidden="true" className="relative grid size-20 place-items-center">
        <div className="absolute inset-1 rounded-full border border-primary/20 motion-safe:animate-spin [animation-duration:1.6s]">
          <span className="absolute top-0 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-sm" />
          <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-violet-400" />
        </div>
        <img src="/logo.png" alt="" className="size-10 object-contain" />
      </div>
      <p className="text-center text-sm font-medium">{label}</p>
    </div>
  )
}
