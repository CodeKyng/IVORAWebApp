/** Live n8n Cloud webhooks for IVORA catalog automations */

export const N8N_WEBHOOKS = {
  /** AI Customer Support — first production webhook */
  support: "https://kyngcode.app.n8n.cloud/webhook/ivora-support",
} as const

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

/**
 * POST JSON to an n8n webhook. Returns ok + status; does not throw on HTTP errors
 * so activation can still succeed if n8n is briefly unreachable.
 */
export async function triggerN8nWebhook(
  webhookUrl: string,
  payload: N8nWebhookPayload,
): Promise<{ ok: boolean; status: number; body?: string }> {
  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    })
    const body = await res.text().catch(() => undefined)
    return { ok: res.ok, status: res.status, body }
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
