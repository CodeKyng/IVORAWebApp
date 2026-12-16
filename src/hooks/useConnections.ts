import { useCallback, useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import {
  disconnectConnection,
  listConnections,
  markConnectedForDev,
} from "@/lib/services/connections"
import type { ConnectionProvider, UserConnection } from "@/types/automation"

export function useConnections() {
  const { user } = useAuth()
  const [connections, setConnections] = useState<UserConnection[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!user) {
      setConnections([])
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    try {
      const list = await listConnections(user.uid)
      setConnections(list)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load connections")
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const connectDev = async (provider: ConnectionProvider, email?: string) => {
    if (!user) throw new Error("Not signed in")
    await markConnectedForDev(user.uid, provider, email)
    await refresh()
  }

  const disconnect = async (provider: ConnectionProvider) => {
    if (!user) throw new Error("Not signed in")
    await disconnectConnection(user.uid, provider)
    await refresh()
  }

  const isConnected = (provider: ConnectionProvider) =>
    connections.some((c) => c.provider === provider && c.status === "active")

  return {
    connections,
    loading,
    error,
    refresh,
    connectDev,
    disconnect,
    isConnected,
  }
}
