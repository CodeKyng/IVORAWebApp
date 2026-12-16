import { useState } from "react"
import type { CatalogProduct, ConnectionProvider } from "@/types/automation"
import { ConfigForm } from "@/components/automations/config-form"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useConnections } from "@/hooks/useConnections"
import { useUserAutomations } from "@/hooks/useUserAutomations"

type Step = "connections" | "configure" | "done"

type Props = {
  product: CatalogProduct
  open: boolean
  onClose: () => void
  onActivated?: () => void
}

const providerLabel: Record<ConnectionProvider, string> = {
  gmail: "Gmail",
  slack: "Slack",
}

export function ActivateDialog({ product, open, onClose, onActivated }: Props) {
  const { isConnected, connectDev, loading: connLoading } = useConnections()
  const { activate } = useUserAutomations()
  const missing = product.requiredConnections.filter((p) => !isConnected(p))
  const [step, setStep] = useState<Step>(missing.length ? "connections" : "configure")
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  if (!open) return null

  const handleConnect = async (provider: ConnectionProvider) => {
    setBusy(true)
    setMessage(null)
    try {
      // Dev scaffold: marks connection active without real OAuth.
      // Production: redirect to Google/Slack OAuth via Cloud Function.
      await connectDev(provider)
      const stillMissing = product.requiredConnections.filter(
        (p) => p !== provider && !isConnected(p),
      )
      if (stillMissing.length === 0) setStep("configure")
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Connection failed")
    } finally {
      setBusy(false)
    }
  }

  const handleActivate = async (config: Record<string, unknown>) => {
    setBusy(true)
    setMessage(null)
    try {
      const result = await activate(product.productId, config)
      if (!result.ok) {
        if (result.reason === "needs_connections") {
          setStep("connections")
          setMessage(`Connect: ${result.missing.join(", ")}`)
        } else if (result.reason === "already_active") {
          setMessage("Already active")
          setStep("done")
        } else {
          setMessage("Product not found")
        }
        return
      }
      setStep("done")
      onActivated?.()
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Activation failed")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-[#12101f] p-5 text-white shadow-2xl">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs tracking-wide text-white/40 uppercase">Activate automation</p>
            <h2 className="text-xl font-semibold">{product.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-white/50 hover:bg-white/5 hover:text-white"
          >
            ✕
          </button>
        </div>

        {step === "connections" ? (
          <div className="space-y-4">
            <p className="text-sm text-white/60">
              This product needs the following accounts. Connect them once — all automations can reuse
              them.
            </p>
            <div className="space-y-2">
              {product.requiredConnections.map((provider) => {
                const ok = isConnected(provider)
                return (
                  <div
                    key={provider}
                    className="flex items-center justify-between rounded-xl border border-white/10 px-3 py-3"
                  >
                    <div>
                      <p className="font-medium">{providerLabel[provider]}</p>
                      <p className="text-xs text-white/40">
                        {ok ? "Connected" : "Required for this automation"}
                      </p>
                    </div>
                    {ok ? (
                      <Badge className="bg-emerald-500/20 text-emerald-300">Connected</Badge>
                    ) : (
                      <Button
                        size="sm"
                        disabled={busy || connLoading}
                        onClick={() => void handleConnect(provider)}
                        className="rounded-full bg-violet-600 hover:bg-violet-500"
                      >
                        Connect
                      </Button>
                    )}
                  </div>
                )
              })}
            </div>
            {missing.length === 0 ? (
              <Button
                className="w-full rounded-full bg-violet-600 hover:bg-violet-500"
                onClick={() => setStep("configure")}
              >
                Continue to configuration
              </Button>
            ) : null}
            <p className="text-[11px] text-white/35">
              Dev mode: Connect marks the account active without a live OAuth redirect. Wire Google /
              Slack OAuth via Cloud Functions before production.
            </p>
          </div>
        ) : null}

        {step === "configure" ? (
          <ConfigForm
            product={product}
            submitLabel={busy ? "Activating…" : "Save & Activate"}
            onCancel={onClose}
            onSubmit={handleActivate}
          />
        ) : null}

        {step === "done" ? (
          <div className="space-y-4 py-4 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-500/20 text-2xl text-emerald-300">
              ✓
            </div>
            <div>
              <p className="text-lg font-semibold">Automation activated</p>
              <p className="mt-1 text-sm text-white/50">
                Shared workflow <code className="text-violet-300">{product.workflowId}</code> will run
                with your config and credentials.
              </p>
            </div>
            <Button className="rounded-full bg-violet-600 hover:bg-violet-500" onClick={onClose}>
              Done
            </Button>
          </div>
        ) : null}

        {message ? <p className="mt-3 text-sm text-amber-300">{message}</p> : null}
      </div>
    </div>
  )
}
