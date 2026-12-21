/** Live n8n Cloud webhooks for IVORA catalog automations */

export const N8N_WEBHOOKS = {
  /** AI Customer Support — first production webhook */
  support: "https://kyngcode.app.n8n.cloud/webhook/ivora-support",
} as const

const ALLOWED_WEBHOOK_HOSTS = new Set(["kyngcode.app.n8n.cloud"])

export type N8nWebhookEvent =
  | "automation.activate"
  | "automation.deactivate"
  | "automation.config_update"
  | "support.request"

export type N8nWebhookPayload = {
  event: N8nWebhookEvent
  productId?: string
  workflowId?: string
  userId?: string
  email?: string | null
  displayName?: string | null
  config?: Record<string, unknown>
  message?: string
  subject?: string
  source?: string
  timestamp: string
  [key: string]: unknown
}

function isAllowedWebhookUrl(url: string): boolean {
  try {
    const u = new URL(url)
    if (u.protocol !== "https:") return false
    if (!ALLOWED_WEBHOOK_HOSTS.has(u.hostname)) return false
    if (!u.pathname.startsWith("/webhook/")) return false
    return true
  } catch {
    return false
  }
}

/** Strip secrets / oversized fields before client → n8n POST */
function sanitizePayload(payload: N8nWebhookPayload): N8nWebhookPayload {
  const config =
    payload.config && typeof payload.config === "object"
      ? Object.fromEntries(
          Object.entries(payload.config).filter(([key, value]) => {
            const k = key.toLowerCase()
            if (k.includes("token") || k.includes("secret") || k.includes("password")) return false
            if (typeof value === "string" && value.length > 2000) return false
            return true
          }),
        )
      : payload.config

  const message =
    typeof payload.message === "string" ? payload.message.slice(0, 4000) : payload.message
  const subject =
    typeof payload.subject === "string" ? payload.subject.slice(0, 200) : payload.subject

  return {
    ...payload,
    config,
    message,
    subject,
    source: payload.source ?? "ivora-webapp",
  }
}

/**
 * POST JSON to an n8n webhook. Only allowlisted hosts are contacted.
 * Returns ok + status; does not throw on HTTP errors so activation can still succeed.
 */
export async function triggerN8nWebhook(
  webhookUrl: string,
  payload: N8nWebhookPayload,
): Promise<{ ok: boolean; status: number; body?: string }> {
  if (!isAllowedWebhookUrl(webhookUrl)) {
    return { ok: false, status: 0, body: "webhook_url_not_allowlisted" }
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(sanitizePayload(payload)),
      credentials: "omit",
      mode: "cors",
      referrerPolicy: "no-referrer",
    })
    const body = await res.text().catch(() => undefined)
    return { ok: res.ok, status: res.status, body: body?.slice(0, 500) }
  } catch (err) {
    return {
      ok: false,
      status: 0,
      body: err instanceof Error ? err.message : "network_error",
    }
  }
}

export function supportWebhookUrl(): string {
  return N8N_WEBHOOKS.support
}
