import type { CatalogProduct } from "@/types/automation"
import { N8N_WEBHOOKS } from "@/lib/n8n"

/**
 * Product catalog (Option A: shared n8n workflows).
 * Only products with a live webhookUrl are active in the marketplace.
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
    rating: 5.0,
    reviews: "3.1k",
    runsLabel: "21k",
    configSchema: [
      {
        key: "knowledgeBaseUrl",
        label: "Help center / Notion URL",
        type: "text",
        required: true,
        placeholder: "https://help.yourcompany.com",
      },
      {
        key: "escalationChannel",
        label: "Human escalation Slack channel",
        type: "channel",
        required: true,
        placeholder: "#support-escalations",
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
        placeholder: "support@yourcompany.com",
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
