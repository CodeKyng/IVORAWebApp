import type { CatalogProduct } from "@/types/automation"
import { N8N_WEBHOOKS } from "@/lib/n8n"

/**
 * Live catalog only. Products ship when their n8n webhook is production-ready.
 */
export const catalogProducts: CatalogProduct[] = [
  {
    productId: "ai-customer-support",
    name: "AI Customer Support",
    description:
      "Resolves tickets using your help center, replies over email/Slack, and escalates edge cases to a human channel.",
    category: "Support",
    requiredConnections: ["gmail", "slack"],
    workflowId: "ivora-support",
    webhookUrl: N8N_WEBHOOKS.support,
    isActive: true,
    priceMonthly: 79,
    badge: "Live",
    integrations: ["Gmail", "Slack", "Notion"],
    configSchema: [
      {
        key: "knowledgeBaseUrl",
        label: "Help center / Notion URL",
        type: "text",
        required: true,
        placeholder: "https://help.example.org",
      },
      {
        key: "escalationChannel",
        label: "Human escalation Slack channel",
        type: "channel",
        required: true,
        placeholder: "#support",
      },
      {
        key: "autoReply",
        label: "Send auto-reply while processing",
        type: "boolean",
        defaultValue: true,
      },
      {
        key: "supportEmail",
        label: "Support inbox address",
        type: "text",
        required: true,
        placeholder: "support@example.org",
        helpText: "Incoming mail to this address is handled by the automation.",
      },
    ],
  },
]

export function getProduct(productId: string): CatalogProduct | undefined {
  return catalogProducts.find((p) => p.productId === productId && p.isActive)
}

export function listCatalog(category?: string): CatalogProduct[] {
  if (!category || category === "All") return catalogProducts.filter((p) => p.isActive)
  return catalogProducts.filter((p) => p.isActive && p.category === category)
}
