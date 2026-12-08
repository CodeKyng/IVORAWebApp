import { useEffect, useMemo, useState } from "react"
import { Bell, Check, CheckCheck, Circle, Inbox } from "lucide-react"
import { AppHeader } from "@/components/dashboard/app-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { activityFeed } from "@/data/dashboard"

const storageKey = "ivora-read-notifications"
const notifications = activityFeed.map((item, index) => ({ ...item, id: `activity-${index}` }))

function readIdsFromStorage(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]")
    return Array.isArray(stored) ? stored.filter((value): value is string => typeof value === "string") : []
  } catch {
    return []
  }
}

function notificationType(title: string) {
  if (title.toLowerCase().includes("lead")) return "Leads"
  if (title.toLowerCase().includes("dm")) return "Messages"
  return "Publishing"
}

export default function NotificationsPage() {
  const [readIds, setReadIds] = useState<string[]>(readIdsFromStorage)
  const [filter, setFilter] = useState<"all" | "unread">("all")
  const unreadCount = notifications.length - notifications.filter((item) => readIds.includes(item.id)).length
  const visibleNotifications = useMemo(
    () => filter === "unread" ? notifications.filter((item) => !readIds.includes(item.id)) : notifications,
    [filter, readIds],
  )

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(readIds))
  }, [readIds])

  const toggleRead = (id: string) => {
    setReadIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <AppHeader title="Notifications" subtitle="Automation activity and updates from your workspace." />
      <ScrollArea className="min-h-0 flex-1">
        <main className="mx-auto w-full max-w-5xl space-y-6 p-4 sm:p-6">
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-semibold text-white">Your notifications</h1>
                {unreadCount > 0 && <Badge className="border-0 bg-violet-500/15 text-violet-200">{unreadCount} unread</Badge>}
              </div>
              <p className="mt-1 text-sm text-white/50">Keep up with the latest activity from your automations.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-lg border border-white/10 bg-white/[0.03] p-1" aria-label="Notification filter">
                <Button size="sm" variant={filter === "all" ? "secondary" : "ghost"} onClick={() => setFilter("all")}>All</Button>
                <Button size="sm" variant={filter === "unread" ? "secondary" : "ghost"} onClick={() => setFilter("unread")}>Unread</Button>
              </div>
              <Button variant="outline" size="sm" disabled={unreadCount === 0} onClick={() => setReadIds(notifications.map((item) => item.id))}>
                <CheckCheck className="mr-2 size-4" /> Mark all as read
              </Button>
            </div>
          </section>

          {visibleNotifications.length > 0 ? (
            <div className="space-y-3" role="list" aria-label="Notifications">
              {visibleNotifications.map((item) => {
                const isRead = readIds.includes(item.id)
                return (
                  <Card key={item.id} role="listitem" className={`border-white/10 bg-white/[0.03] transition-colors ${isRead ? "opacity-75" : "border-violet-400/25 bg-violet-500/[0.04]"}`}>
                    <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                      <div className="flex min-w-0 flex-1 items-start gap-3">
                        <span className={`mt-1.5 size-2 shrink-0 rounded-full ${item.color}`} aria-hidden="true" />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-medium text-white">{item.title}</p>
                            <Badge variant="outline" className="border-white/10 text-white/55">{notificationType(item.title)}</Badge>
                            {!isRead && <span className="sr-only">Unread</span>}
                          </div>
                          <p className="mt-1 text-sm text-white/55">{item.meta}</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                        <span className="text-xs text-white/45">{item.time}</span>
                        <Button variant="ghost" size="sm" className="text-white/65 hover:text-white" onClick={() => toggleRead(item.id)}>
                          {isRead ? <><Circle className="mr-2 size-3.5" /> Mark unread</> : <><Check className="mr-2 size-3.5" /> Mark read</>}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          ) : (
            <Card className="border-white/10 bg-white/[0.03]">
              <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <div className="mb-4 rounded-full border border-white/10 bg-white/5 p-3"><Inbox className="size-6 text-violet-300" /></div>
                <h2 className="font-medium text-white">You’re all caught up</h2>
                <p className="mt-1 max-w-sm text-sm text-white/50">There are no unread notifications right now.</p>
                <Button variant="link" className="mt-2 text-violet-300" onClick={() => setFilter("all")}><Bell className="mr-2 size-4" /> View all notifications</Button>
              </CardContent>
            </Card>
          )}
        </main>
      </ScrollArea>
    </div>
  )
}
