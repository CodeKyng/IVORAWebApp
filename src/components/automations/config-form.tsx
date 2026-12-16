import { useMemo, useState } from "react"
import type { CatalogProduct, ConfigField } from "@/types/automation"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

function defaultConfig(schema: ConfigField[]): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const f of schema) {
    if (f.defaultValue !== undefined) out[f.key] = f.defaultValue
    else if (f.type === "boolean") out[f.key] = false
    else if (f.type === "multiselect") out[f.key] = []
    else out[f.key] = ""
  }
  return out
}

type Props = {
  product: CatalogProduct
  initialConfig?: Record<string, unknown>
  submitLabel?: string
  onSubmit: (config: Record<string, unknown>) => Promise<void> | void
  onCancel?: () => void
}

export function ConfigForm({
  product,
  initialConfig,
  submitLabel = "Save & Activate",
  onSubmit,
  onCancel,
}: Props) {
  const defaults = useMemo(() => defaultConfig(product.configSchema), [product])
  const [config, setConfig] = useState<Record<string, unknown>>({
    ...defaults,
    ...initialConfig,
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const setField = (key: string, value: unknown) => {
    setConfig((c) => ({ ...c, [key]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    for (const field of product.configSchema) {
      if (!field.required) continue
      const v = config[field.key]
      if (v === undefined || v === "" || (Array.isArray(v) && v.length === 0)) {
        setError(`${field.label} is required`)
        return
      }
    }
    setSaving(true)
    try {
      await onSubmit(config)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save")
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-white">{product.name}</h3>
        <p className="mt-1 text-sm text-white/50">{product.description}</p>
      </div>

      {product.configSchema.map((field) => (
        <div key={field.key} className="grid gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label className="text-white/70">
              {field.label}
              {field.required ? <span className="text-violet-400"> *</span> : null}
            </Label>
            {field.type === "boolean" ? (
              <Switch
                checked={Boolean(config[field.key])}
                onCheckedChange={(v) => setField(field.key, v)}
              />
            ) : null}
          </div>

          {field.type === "text" || field.type === "channel" ? (
            <Input
              value={String(config[field.key] ?? "")}
              placeholder={field.placeholder}
              onChange={(e) => setField(field.key, e.target.value)}
              className="border-white/10 bg-white/5 text-white placeholder:text-white/35"
            />
          ) : null}

          {field.type === "textarea" ? (
            <textarea
              value={String(config[field.key] ?? "")}
              placeholder={field.placeholder}
              onChange={(e) => setField(field.key, e.target.value)}
              rows={3}
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/35 outline-none focus:border-violet-500/50"
            />
          ) : null}

          {field.type === "select" ? (
            <select
              value={String(config[field.key] ?? "")}
              onChange={(e) => setField(field.key, e.target.value)}
              className="h-9 w-full rounded-md border border-white/10 bg-white/5 px-3 text-sm text-white outline-none"
            >
              <option value="">Select…</option>
              {(field.options || []).map((o) => (
                <option key={o.value} value={o.value} className="bg-[#12101f]">
                  {o.label}
                </option>
              ))}
            </select>
          ) : null}

          {field.type === "multiselect" ? (
            <div className="flex flex-wrap gap-2">
              {(field.options || []).map((o) => {
                const selected = Array.isArray(config[field.key])
                  ? (config[field.key] as string[]).includes(o.value)
                  : false
                return (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => {
                      const current = Array.isArray(config[field.key])
                        ? ([...(config[field.key] as string[])] as string[])
                        : []
                      if (selected) setField(field.key, current.filter((x) => x !== o.value))
                      else setField(field.key, [...current, o.value])
                    }}
                    className={
                      selected
                        ? "rounded-full bg-violet-600 px-3 py-1 text-xs font-medium text-white"
                        : "rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60"
                    }
                  >
                    {o.label}
                  </button>
                )
              })}
            </div>
          ) : null}

          {field.helpText ? <p className="text-xs text-white/40">{field.helpText}</p> : null}
        </div>
      ))}

      {error ? <p className="text-sm text-red-400">{error}</p> : null}

      <div className="flex justify-end gap-2 pt-2">
        {onCancel ? (
          <Button
            type="button"
            variant="outline"
            className="border-white/15 bg-transparent text-white hover:bg-white/5"
            onClick={onCancel}
          >
            Cancel
          </Button>
        ) : null}
        <Button
          type="submit"
          disabled={saving}
          className="rounded-full bg-violet-600 hover:bg-violet-500"
        >
          {saving ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  )
}
