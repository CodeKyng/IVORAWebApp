import { AppHeader } from "@/components/dashboard/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { getUserDisplayName, getUserInitials } from "@/lib/user-profile"
import type { UserGender } from "@/contexts/auth-context"
import { ScrollArea } from "@/components/ui/scroll-area"

const tabs = ["Profile", "Connected Accounts", "Billing", "Notifications"] as const

export default function SettingsPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Billing")
  const { user, gender, updateAvatarGender } = useAuth()
  const userName = getUserDisplayName(user)
  const userInitials = getUserInitials(userName)
  const [genderError, setGenderError] = useState<string | null>(null)
  const [genderSaved, setGenderSaved] = useState(false)
  return (
    <>
      <AppHeader title="Settings" subtitle="Manage your account, billing, and connected integrations." />
      <ScrollArea className="min-h-0 flex-1">
      <main className="space-y-5 p-4 sm:p-6">
        <div className="flex flex-wrap gap-1 border-b border-white/5 pb-px">
          {tabs.map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} className={tab === t ? "border-b-2 border-violet-500 px-3 py-2 text-sm font-medium text-white" : "px-3 py-2 text-sm text-white/50 hover:text-white/80"}>{t}</button>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
            <CardHeader className="flex flex-row items-center justify-between px-4 pb-2">
              <CardTitle className="text-base">Profile</CardTitle>
              <Badge variant="secondary" className="bg-white/10 text-[10px] text-white/60">Public profile</Badge>
            </CardHeader>
            <CardContent className="space-y-4 px-4">
              <div className="flex items-center gap-3">
                <Avatar className="size-14"><AvatarImage src={user?.photoURL || (gender === "female" ? "/avatars/default-female.svg" : "/avatars/default-male.svg")} alt={userName} /><AvatarFallback>{userInitials}</AvatarFallback></Avatar>
                <div>
                  <p className="font-semibold">{userName}</p>
                  <p className="text-xs text-white/45">{user?.email}</p>
                </div>
              </div>
              <div className="grid gap-3">
                <div className="grid gap-1.5"><Label className="text-white/60">Full Name</Label><Input defaultValue={userName} className="border-white/10 bg-white/5 text-white" /></div>
                <div className="grid gap-1.5"><Label className="text-white/60">Email</Label><Input defaultValue={user?.email ?? ""} className="border-white/10 bg-white/5 text-white" /></div>
                <div className="grid gap-1.5">
                  <Label htmlFor="avatar-preference" className="text-white/60">Avatar preference</Label>
                  <select
                    id="avatar-preference"
                    value={gender}
                    onChange={async (event) => {
                      setGenderError(null)
                      setGenderSaved(false)
                      try {
                        await updateAvatarGender(event.target.value as UserGender)
                        setGenderSaved(true)
                      } catch {
                        setGenderError("Could not save your avatar preference.")
                      }
                    }}
                    className="h-10 rounded-md border border-white/10 bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  {genderError && <p role="alert" className="text-xs text-red-400">{genderError}</p>}
                  {genderSaved && <p role="status" className="text-xs text-emerald-400">Avatar preference saved.</p>}
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button size="sm" className="bg-violet-600 hover:bg-violet-500">Save Changes</Button>
              </div>
            </CardContent>
          </Card>
          <Card className="border-white/8 bg-[#12101f] py-4 text-white shadow-none">
            <CardHeader className="px-4 pb-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] tracking-wide text-white/40 uppercase">Current Plan</p>
                  <div className="mt-1 flex items-center gap-2">
                    <CardTitle className="text-xl">IVORA Pro</CardTitle>
                    <Badge className="bg-violet-500/25 text-[10px] text-violet-200">PRO</Badge>
                  </div>
                </div>
                <p className="text-2xl font-semibold">$79<span className="text-sm font-normal text-white/45">/mo</span></p>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 px-4">
              <div>
                <div className="mb-1 flex justify-between text-xs text-white/50"><span>Monthly Runs</span><span>7,420 / 10,000</span></div>
                <Progress value={74} className="h-2 bg-white/10" />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">Connected Accounts</p>
                {[
                  { name: "Instagram", meta: "@ivora.ai", connected: true },
                  { name: "Gmail", meta: "sarah.chen@gmail.com", connected: true },
                  { name: "Google Sheets", meta: "Not connected", connected: false },
                  { name: "LinkedIn", meta: "Not connected", connected: false },
                ].map((acc) => (
                  <div key={acc.name} className="mb-2 flex items-center justify-between rounded-xl border border-white/5 px-3 py-2">
                    <div>
                      <p className="text-sm font-medium">{acc.name}</p>
                      <p className="text-xs text-white/40">{acc.meta}</p>
                    </div>
                    {acc.connected ? <Badge variant="success">Connected</Badge> : <Button size="sm" variant="outline" className="border-white/10 bg-transparent text-white hover:bg-white/5">Connect</Button>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      </ScrollArea>
    </>
  )
}
