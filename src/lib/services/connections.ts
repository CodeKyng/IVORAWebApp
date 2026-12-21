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

/**
 * Map Firestore → client model. OAuth tokens are never exposed to the browser UI layer
 * even if a legacy document still contains them.
 */
function fromFirestore(data: Record<string, unknown>, provider: ConnectionProvider): UserConnection {
  const connectedAt = data.connectedAt
  const lastRefreshedAt = data.lastRefreshedAt
  return {
    provider,
    accountEmail: data.accountEmail as string | undefined,
    accountName: data.accountName as string | undefined,
    accessToken: undefined,
    refreshToken: undefined,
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
 * Client-safe connection upsert. Never writes accessToken / refreshToken.
 * Production OAuth must use a Cloud Function + encrypted secret storage.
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
 * DEV-ONLY: mark a provider connected without OAuth.
 * Throws outside Vite dev mode so production builds cannot spoof connections.
 */
export async function markConnectedForDev(
  userId: string,
  provider: ConnectionProvider,
  accountEmail?: string,
): Promise<UserConnection> {
  if (!import.meta.env.DEV) {
    throw new Error("OAuth is required in production. Dev connection bypass is disabled.")
  }
  return upsertConnection(userId, provider, {
    status: "active",
    accountEmail: accountEmail || (provider === "gmail" ? "user@gmail.com" : undefined),
    accountName: provider === "slack" ? "Workspace" : undefined,
    scopes:
      provider === "gmail"
        ? ["https://www.googleapis.com/auth/gmail.readonly"]
        : ["channels:read", "chat:write"],
    lastRefreshedAt: Date.now(),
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
