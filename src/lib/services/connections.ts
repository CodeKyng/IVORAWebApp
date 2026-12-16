import {
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  collection,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore"
import { db } from "@/lib/firebase"
import type { ConnectionProvider, ConnectionStatus, UserConnection } from "@/types/automation"

function connectionsCol(userId: string) {
  if (!db) throw new Error("Firestore is not configured.")
  return collection(db, "users", userId, "connections")
}

function connectionRef(userId: string, provider: ConnectionProvider) {
  if (!db) throw new Error("Firestore is not configured.")
  return doc(db, "users", userId, "connections", provider)
}

function fromFirestore(data: Record<string, unknown>, provider: ConnectionProvider): UserConnection {
  const connectedAt = data.connectedAt
  const lastRefreshedAt = data.lastRefreshedAt
  return {
    provider,
    accountEmail: data.accountEmail as string | undefined,
    accountName: data.accountName as string | undefined,
    accessToken: data.accessToken as string | undefined,
    refreshToken: data.refreshToken as string | undefined,
    expiry: typeof data.expiry === "number" ? data.expiry : undefined,
    scopes: (data.scopes as string[]) || [],
    status: (data.status as ConnectionStatus) || "pending",
    connectedAt:
      typeof connectedAt === "number"
        ? connectedAt
        : connectedAt && typeof (connectedAt as Timestamp).toMillis === "function"
          ? (connectedAt as Timestamp).toMillis()
          : Date.now(),
    lastRefreshedAt:
      typeof lastRefreshedAt === "number"
        ? lastRefreshedAt
        : lastRefreshedAt && typeof (lastRefreshedAt as Timestamp).toMillis === "function"
          ? (lastRefreshedAt as Timestamp).toMillis()
          : undefined,
    lastError: data.lastError as string | undefined,
    metadata: data.metadata as UserConnection["metadata"],
  }
}

export async function listConnections(userId: string): Promise<UserConnection[]> {
  const snap = await getDocs(connectionsCol(userId))
  return snap.docs.map((d) => fromFirestore(d.data(), d.id as ConnectionProvider))
}

export async function getConnection(
  userId: string,
  provider: ConnectionProvider,
): Promise<UserConnection | null> {
  const snap = await getDoc(connectionRef(userId, provider))
  if (!snap.exists()) return null
  return fromFirestore(snap.data(), provider)
}

/**
 * Upsert a connection document.
 * Production: OAuth tokens must be written only by a trusted backend (Cloud Function)
 * after the real OAuth callback, and encrypted with KMS / Secret Manager.
 * This client helper is for scaffolding + status updates.
 */
export async function upsertConnection(
  userId: string,
  provider: ConnectionProvider,
  partial: Partial<UserConnection> & { status: ConnectionStatus },
): Promise<UserConnection> {
  const ref = connectionRef(userId, provider)
  const existing = await getDoc(ref)
  const now = Date.now()

  const payload: Record<string, unknown> = {
    provider,
    status: partial.status,
    scopes: partial.scopes ?? existing.data()?.scopes ?? [],
    updatedAt: serverTimestamp(),
  }

  if (partial.accountEmail !== undefined) payload.accountEmail = partial.accountEmail
  if (partial.accountName !== undefined) payload.accountName = partial.accountName
  if (partial.accessToken !== undefined) payload.accessToken = partial.accessToken
  if (partial.refreshToken !== undefined) payload.refreshToken = partial.refreshToken
  if (partial.expiry !== undefined) payload.expiry = partial.expiry
  if (partial.lastError !== undefined) payload.lastError = partial.lastError
  if (partial.metadata !== undefined) payload.metadata = partial.metadata
  if (partial.lastRefreshedAt !== undefined) payload.lastRefreshedAt = partial.lastRefreshedAt

  if (!existing.exists()) {
    payload.connectedAt = now
  }

  await setDoc(ref, payload, { merge: true })
  const fresh = await getDoc(ref)
  return fromFirestore(fresh.data()!, provider)
}

/**
 * Mark a provider as connected for UI/dev without real OAuth.
 * Replace with real OAuth callback handler before production.
 */
export async function markConnectedForDev(
  userId: string,
  provider: ConnectionProvider,
  accountEmail?: string,
): Promise<UserConnection> {
  return upsertConnection(userId, provider, {
    status: "active",
    accountEmail: accountEmail || (provider === "gmail" ? "user@gmail.com" : undefined),
    accountName: provider === "slack" ? "Workspace" : undefined,
    scopes:
      provider === "gmail"
        ? ["https://www.googleapis.com/auth/gmail.readonly"]
        : ["channels:read", "chat:write"],
    lastRefreshedAt: Date.now(),
    accessToken: undefined,
    refreshToken: undefined,
  })
}

export async function disconnectConnection(
  userId: string,
  provider: ConnectionProvider,
): Promise<void> {
  await deleteDoc(connectionRef(userId, provider))
}

export async function getConnectionStatusMap(
  userId: string,
): Promise<Partial<Record<ConnectionProvider, boolean>>> {
  const list = await listConnections(userId)
  const map: Partial<Record<ConnectionProvider, boolean>> = {}
  for (const c of list) {
    map[c.provider] = c.status === "active"
  }
  return map
}
