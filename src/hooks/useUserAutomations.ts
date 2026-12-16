import { useCallback, useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import {
  activateAutomation,
  listUserAutomations,
  setAutomationStatus,
  updateAutomationConfig,
  type ActivateResult,
} from "@/lib/services/automations"
import type { AutomationStatus, UserAutomation } from "@/types/automation"

export function useUserAutomations() {
  const { user } = useAuth()
  const [automations, setAutomations] = useState<UserAutomation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!user) {
      setAutomations([])
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    try {
      const list = await listUserAutomations(user.uid)
      setAutomations(list.filter((a) => a.status !== "deactivated"))
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load automations")
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const activate = async (
    productId: string,
    config: Record<string, unknown> = {},
  ): Promise<ActivateResult> => {
    if (!user) throw new Error("Not signed in")
    const result = await activateAutomation(user.uid, productId, config)
    if (result.ok) await refresh()
    return result
  }

  const setStatus = async (productId: string, status: AutomationStatus) => {
    if (!user) throw new Error("Not signed in")
    await setAutomationStatus(user.uid, productId, status)
    await refresh()
  }

  const updateConfig = async (productId: string, config: Record<string, unknown>) => {
    if (!user) throw new Error("Not signed in")
    await updateAutomationConfig(user.uid, productId, config)
    await refresh()
  }

  const isOwned = (productId: string) =>
    automations.some((a) => a.productId === productId && a.status !== "deactivated")

  return {
    automations,
    loading,
    error,
    refresh,
    activate,
    setStatus,
    updateConfig,
    isOwned,
  }
}
