import {
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore"
import { db } from "@/lib/firebase"
import { getProduct } from "@/data/catalog"
import { getConnectionStatusMap } from "@/lib/services/connections"
import { recordReferralPurchaseOnActivation } from "@/lib/services/referrals"
import { triggerN8nWebhook } from "@/lib/n8n"
import type {
  AutomationStatus,
  CatalogProduct,
  UserAutomation,
} from "@/types/automation"

function automationId(userId: string, productId: string) {
  return `${userId}_${productId}`
}

function automationRef(userId: string, productId: string) {
  if (!db) throw new Error("Firestore is not configured.")
  return doc(db, "userAutomations", automationId(userId, productId))
}

function toUserAutomation(id: string, data: Record<string, unknown>): UserAutomation {
  return {
    automationId: id,
    userId: data.userId as string,
    productId: data.productId as string,
    status: data.status as AutomationStatus,
    config: (data.config as Record<string, unknown>) || {},
    workflowId: data.workflowId as string,
    connections: (data.connections as UserAutomation["connections"]) || {},
    activatedAt: data.activatedAt as number | undefined,
    pausedAt: data.pausedAt as number | undefined,
    lastRunAt: data.lastRunAt as number | undefined,
    lastSuccessAt: data.lastSuccessAt as number | undefined,
    lastErrorAt: data.lastErrorAt as number | undefined,
    lastError: data.lastError as string | undefined,
    stats: (data.stats as UserAutomation["stats"]) || {
      totalRuns: 0,
      successCount: 0,
      failureCount: 0,
    },
    createdAt: (data.createdAt as number) || Date.now(),
    updatedAt: (data.updatedAt as number) || Date.now(),
  }
}

export async function getUserAutomation(
  userId: string,
  productId: string,
): Promise<UserAutomation | null> {
  const snap = await getDoc(automationRef(userId, productId))
  if (!snap.exists()) return null
  return toUserAutomation(snap.id, snap.data())
}

export async function listUserAutomations(userId: string): Promise<UserAutomation[]> {
  if (!db) throw new Error("Firestore is not configured.")
  const q = query(collection(db, "userAutomations"), where("userId", "==", userId))
  const snap = await getDocs(q)
  return snap.docs.map((d) => toUserAutomation(d.id, d.data()))
}

export type ActivateResult =
  | { ok: true; automation: UserAutomation }
  | { ok: false; reason: "needs_connections"; missing: string[]; product: CatalogProduct }
  | { ok: false; reason: "product_not_found" }
  | { ok: false; reason: "already_active"; automation: UserAutomation }

/**
 * Activation flow (Option A):
 * 1. Resolve catalog product (shared workflowId)
 * 2. Ensure required OAuth connections exist
 * 3. Create / update userAutomations record with config
 * 4. POST to product.webhookUrl when live
 */
export async function activateAutomation(
  userId: string,
  productId: string,
  config: Record<string, unknown> = {},
): Promise<ActivateResult> {
  const product = getProduct(productId)
  if (!product) return { ok: false, reason: "product_not_found" }

  const existing = await getUserAutomation(userId, productId)
  if (existing && existing.status === "active") {
    return { ok: false, reason: "already_active", automation: existing }
  }

  const connMap = await getConnectionStatusMap(userId)
  const missing = product.requiredConnections.filter((p) => !connMap[p])
  if (missing.length > 0) {
    return { ok: false, reason: "needs_connections", missing, product }
  }

  const now = Date.now()
  const id = automationId(userId, productId)
  const connections: UserAutomation["connections"] = {}
  for (const p of product.requiredConnections) {
    connections[p] = true
  }

  const payload: Omit<UserAutomation, "automationId"> & { updatedAtServer: unknown } = {
    userId,
    productId,
    status: "active",
    config,
    workflowId: product.workflowId,
    connections,
    activatedAt: now,
    stats: existing?.stats ?? { totalRuns: 0, successCount: 0, failureCount: 0 },
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    updatedAtServer: serverTimestamp(),
  }

  const isFirstActivationOfProduct = !existing

  await setDoc(automationRef(userId, productId), { ...payload, automationId: id }, { merge: true })

  if (product.webhookUrl) {
    await triggerN8nWebhook(product.webhookUrl, {
      event: "automation.activate",
      productId: product.productId,
      workflowId: product.workflowId,
      userId,
      config,
      source: "ivora-webapp",
      timestamp: new Date().toISOString(),
    })
  }

  if (isFirstActivationOfProduct) {
    try {
      await recordReferralPurchaseOnActivation(userId, product)
    } catch {
      // Activation must still succeed if referral write fails (rules / offline).
    }
  }

  const automation = await getUserAutomation(userId, productId)
  return { ok: true, automation: automation! }
}

export async function updateAutomationConfig(
  userId: string,
  productId: string,
  config: Record<string, unknown>,
): Promise<UserAutomation | null> {
  const ref = automationRef(userId, productId)
  const snap = await getDoc(ref)
  if (!snap.exists()) return null
  await updateDoc(ref, {
    config,
    updatedAt: Date.now(),
    updatedAtServer: serverTimestamp(),
  })
  const product = getProduct(productId)
  if (product?.webhookUrl) {
    await triggerN8nWebhook(product.webhookUrl, {
      event: "automation.config_update",
      productId,
      workflowId: product.workflowId,
      userId,
      config,
      source: "ivora-webapp",
      timestamp: new Date().toISOString(),
    })
  }
  return getUserAutomation(userId, productId)
}

export async function setAutomationStatus(
  userId: string,
  productId: string,
  status: AutomationStatus,
): Promise<UserAutomation | null> {
  const ref = automationRef(userId, productId)
  const snap = await getDoc(ref)
  if (!snap.exists()) return null
  const patch: Record<string, unknown> = {
    status,
    updatedAt: Date.now(),
    updatedAtServer: serverTimestamp(),
  }
  if (status === "paused") patch.pausedAt = Date.now()
  if (status === "active") patch.activatedAt = Date.now()
  await updateDoc(ref, patch)
  return getUserAutomation(userId, productId)
}

export async function deactivateAutomation(userId: string, productId: string) {
  return setAutomationStatus(userId, productId, "deactivated")
}
