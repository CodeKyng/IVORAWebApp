import { Bell, Inbox } from "lucide-react"
import { AppHeader } from "@/components/dashboard/app-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Link } from "react-router-dom"

export default function NotificationsPage() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <AppHeader title="Notifications" subtitle="Automation activity from your workspace." />
      <ScrollArea className="min-h-0 flex-1">
        <main className="mx-auto w-full max-w-3xl space-y-6 p-4 sm:p-6">
          <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
            <CardContent className="flex flex-col items-center gap-3 px-6 py-16 text-center">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300">
                <Inbox className="size-6" />
              </div>
              <h1 className="text-lg font-semibold">No notifications yet</h1>
              <p className="max-w-sm text-sm text-white/55">
                When your automations run or need attention, updates will show up here. Nothing is fabricated for demo.
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                <Button render={<Link to="/dashboard/marketplace" />} className="bg-violet-600 hover:bg-violet-500">
                  Activate an automation
                </Button>
                <Button
                  render={<Link to="/dashboard/automations" />}
                  variant="outline"
                  className="border-white/10 bg-transparent text-white hover:bg-white/5"
                >
                  <Bell className="mr-2 size-4" />
                  My automations
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </ScrollArea>
    </div>
  )
}
