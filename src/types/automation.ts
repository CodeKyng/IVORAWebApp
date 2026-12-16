/** IVORA automation + credential types (Option A: shared workflows) */

export type ConnectionProvider = "gmail" | "slack"

export type ConnectionStatus = "active" | "expired" | "revoked" | "error" | "pending"

export type AutomationStatus =
  | "draft"
  | "active"
  | "paused"
  | "error"
  | "deactivated"

export type CatalogCategory =
  | "Lead Gen"
  | "Social Media"
  | "Sales"
  | "Content"
  | "Support"
  | "Ops"

/** Stored under users/{userId}/connections/{provider} */
export interface UserConnection {
  provider: ConnectionProvider
  accountEmail?: string
  accountName?: string
  /** Tokens must be encrypted at rest in production (KMS / Secret Manager). */
  accessToken?: string
  refreshToken?: string
  expiry?: number // unix ms
  scopes: string[]
  status: ConnectionStatus
  connectedAt: number
  lastRefreshedAt?: number
  lastError?: string
  metadata?: {
    teamId?: string
    teamName?: string
    [key: string]: unknown
  }
}

/** Catalog product — shared n8n workflow template */
export interface CatalogProduct {
  productId: string
  name: string
  description: string
  category: CatalogCategory
  requiredConnections: ConnectionProvider[]
  /** JSON-ish schema describing config form fields */
  configSchema: ConfigField[]
  /** Shared n8n workflow ID (same for all users on Option A) */
  workflowId: string
  isActive: boolean
  priceMonthly: number
  badge?: string
  integrations: string[]
  rating?: number
  reviews?: string
  runsLabel?: string
}

export type ConfigFieldType = "text" | "textarea" | "select" | "multiselect" | "boolean" | "channel"

export interface ConfigField {
  key: string
  label: string
  type: ConfigFieldType
  required?: boolean
  placeholder?: string
  helpText?: string
  options?: { label: string; value: string }[]
  defaultValue?: string | string[] | boolean
}

/** userAutomations/{userId}_{productId} */
export interface UserAutomation {
  automationId: string
  userId: string
  productId: string
  status: AutomationStatus
  config: Record<string, unknown>
  workflowId: string
  connections: Partial<Record<ConnectionProvider, boolean>>
  activatedAt?: number
  pausedAt?: number
  lastRunAt?: number
  lastSuccessAt?: number
  lastErrorAt?: number
  lastError?: string
  stats: {
    totalRuns: number
    successCount: number
    failureCount: number
  }
  createdAt: number
  updatedAt: number
}

export interface ExecutionLog {
  logId: string
  userId: string
  automationId: string
  productId: string
  status: "success" | "failed" | "running"
  startedAt: number
  finishedAt?: number
  durationMs?: number
  errorMessage?: string
  summary?: string
}
