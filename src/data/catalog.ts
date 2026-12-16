import type { CatalogProduct } from "@/types/automation"

/**
 * Product catalog for Option A (shared n8n workflows).
 * workflowId values are placeholders — replace with real n8n Cloud workflow IDs.
 */
export const catalogProducts: CatalogProduct[] = [
  {
    productId: "gmail-slack-notifications",
    name: "Gmail → Slack Notifications",
    description:
      "Watch selected Gmail labels and push smart Slack alerts with filters and keyword matching.",
    category: "Ops",
    requiredConnections: ["gmail", "slack"],
    workflowId: "n8n_shared_gmail_slack_v1",
    isActive: true,
    priceMonthly: 29,
    badge: "Popular",
    integrations: ["Gmail", "Slack"],
    rating: 4.9,
    reviews: "1.2k",
    runsLabel: "8.4k",
    configSchema: [
      {
        key: "gmailLabels",
        label: "Gmail labels to watch",
        type: "multiselect",
        required: true,
        options: [
          { label: "Inbox", value: "INBOX" },
          { label: "Important", value: "IMPORTANT" },
          { label: "Starred", value: "STARRED" },
          { label: "Work", value: "Work" },
        ],
        defaultValue: ["INBOX"],
      },
      {
        key: "keywords",
        label: "Keywords (optional)",
        type: "text",
        placeholder: "invoice, payment, urgent",
        helpText: "Comma-separated. Leave empty to match all messages in selected labels.",
      },
      {
        key: "slackChannelId",
        label: "Slack channel",
        type: "channel",
        required: true,
        placeholder: "e.g. #ops-alerts or channel ID",
      },
      {
        key: "includeAttachments",
        label: "Mention attachments in Slack",
        type: "boolean",
        defaultValue: false,
      },
    ],
  },
  {
    productId: "lead-gen-bot",
    name: "Lead Gen Bot",
    description:
      "Captures leads from forms and DMs, enriches them, and pushes qualified contacts to your pipeline.",
    category: "Lead Gen",
    requiredConnections: ["gmail", "slack"],
    workflowId: "n8n_shared_lead_gen_v1",
    isActive: true,
    priceMonthly: 49,
    badge: "Best Seller",
    integrations: ["Gmail", "Slack", "Sheets"],
    rating: 4.8,
    reviews: "2.4k",
    runsLabel: "12k",
    configSchema: [
      {
        key: "notifyChannel",
        label: "Slack notify channel",
        type: "channel",
        required: true,
      },
      {
        key: "qualifyKeywords",
        label: "Qualify if message contains",
        type: "text",
        placeholder: "demo, pricing, book a call",
      },
      {
        key: "sendConfirmationEmail",
        label: "Send confirmation email to lead",
        type: "boolean",
        defaultValue: true,
      },
    ],
  },
  {
    productId: "dm-auto-responder",
    name: "DM Auto-Responder",
    description: "Replies to Instagram & LinkedIn DMs in your brand voice within seconds.",
    category: "Social Media",
    requiredConnections: ["slack"],
    workflowId: "n8n_shared_dm_responder_v1",
    isActive: true,
    priceMonthly: 39,
    integrations: ["Instagram", "LinkedIn", "Slack"],
    rating: 4.7,
    reviews: "1.8k",
    runsLabel: "9.1k",
    configSchema: [
      {
        key: "brandVoice",
        label: "Brand voice notes",
        type: "textarea",
        placeholder: "Friendly, concise, never pushy…",
      },
      {
        key: "escalationChannel",
        label: "Escalate complex DMs to Slack",
        type: "channel",
      },
    ],
  },
  {
    productId: "social-poster",
    name: "Social Poster",
    description: "Turns one idea into platform-native posts and schedules them automatically.",
    category: "Content",
    requiredConnections: ["slack"],
    workflowId: "n8n_shared_social_poster_v1",
    isActive: true,
    priceMonthly: 45,
    integrations: ["LinkedIn", "X", "Instagram"],
    rating: 4.9,
    reviews: "3.2k",
    runsLabel: "15k",
    configSchema: [
      {
        key: "defaultPlatforms",
        label: "Default platforms",
        type: "multiselect",
        options: [
          { label: "LinkedIn", value: "linkedin" },
          { label: "X", value: "x" },
          { label: "Instagram", value: "instagram" },
        ],
        defaultValue: ["linkedin", "x"],
      },
      {
        key: "approvalChannel",
        label: "Slack approval channel",
        type: "channel",
        required: true,
      },
    ],
  },
  {
    productId: "outreach-sequence",
    name: "Outreach Sequence",
    description: "Personalized cold email sequences that send, follow up, and book meetings.",
    category: "Sales",
    requiredConnections: ["gmail"],
    workflowId: "n8n_shared_outreach_v1",
    isActive: true,
    priceMonthly: 59,
    integrations: ["Gmail", "Outlook"],
    rating: 4.9,
    reviews: "986",
    runsLabel: "6.7k",
    configSchema: [
      {
        key: "fromName",
        label: "From name",
        type: "text",
        required: true,
      },
      {
        key: "dailySendLimit",
        label: "Daily send limit",
        type: "select",
        options: [
          { label: "20", value: "20" },
          { label: "40", value: "40" },
          { label: "60", value: "60" },
        ],
        defaultValue: "40",
      },
      {
        key: "stopOnReply",
        label: "Stop sequence when lead replies",
        type: "boolean",
        defaultValue: true,
      },
    ],
  },
  {
    productId: "ai-customer-support",
    name: "AI Customer Support",
    description: "Resolves tickets instantly using your help center and escalates edge cases.",
    category: "Support",
    requiredConnections: ["gmail", "slack"],
    workflowId: "n8n_shared_support_v1",
    isActive: true,
    priceMonthly: 79,
    badge: "Pro",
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
      },
      {
        key: "escalationChannel",
        label: "Human escalation Slack channel",
        type: "channel",
        required: true,
      },
      {
        key: "autoReply",
        label: "Send auto-reply while processing",
        type: "boolean",
        defaultValue: true,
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
