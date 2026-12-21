import { useEffect, useState } from "react"
import { ArrowUpRight, Camera, Check, CreditCard, FileSpreadsheet, Mail, ShieldCheck, Users } from "lucide-react"
import { Link } from "react-router-dom"
import { AppHeader } from "@/components/dashboard/app-header"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth, type UserGender } from "@/contexts/auth-context"
import { getUserDisplayName, getUserInitials } from "@/lib/user-profile"
import { useUserAutomations } from "@/hooks/useUserAutomations"
import { useConnections } from "@/hooks/useConnections"

type NotificationPreferences = {
  automationAlerts: boolean
  weeklySummary: boolean
  productUpdates: boolean
  securityNotices: boolean
}

const defaultNotifications: NotificationPreferences = {
  automationAlerts: true,
  weeklySummary: true,
  productUpdates: false,
  securityNotices: true,
}

function getSavedNotifications(): NotificationPreferences {
  if (typeof window === "undefined") return defaultNotifications
  try {
    const saved = window.localStorage.getItem("ivora-notification-preferences")
    return saved ? { ...defaultNotifications, ...JSON.parse(saved) } : defaultNotifications
  } catch {
    return defaultNotifications
  }
}

export default function SettingsPage() {
  const { user, gender, updateAvatarGender, updateDisplayName } = useAuth()
  const { automations, loading: automationsLoading } = useUserAutomations()
  const { isConnected } = useConnections()
  const totalRuns = automations.reduce((s, a) => s + (a.stats?.totalRuns ?? 0), 0)
  const userName = getUserDisplayName(user)
  const userInitials = getUserInitials(userName)
  const [name, setName] = useState(userName)
  const [avatarGender, setAvatarGender] = useState<UserGender>(gender)
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileMessage, setProfileMessage] = useState<string | null>(null)
  const [profileError, setProfileError] = useState<string | null>(null)
  const [notifications, setNotifications] = useState<NotificationPreferences>(getSavedNotifications)

  useEffect(() => setName(userName), [userName])
  useEffect(() => setAvatarGender(gender), [gender])
  useEffect(() => {
    window.localStorage.setItem("ivora-notification-preferences", JSON.stringify(notifications))
  }, [notifications])

  async function saveProfile() {
    setSavingProfile(true)
    setProfileMessage(null)
    setProfileError(null)
    try {
      await updateDisplayName(name)
      await updateAvatarGender(avatarGender)
      setProfileMessage("Your profile has been updated.")
    } catch (error) {
      setProfileError(error instanceof Error ? error.message : "Could not save your profile. Please try again.")
    } finally {
      setSavingProfile(false)
    }
  }

  function updateNotification(key: keyof NotificationPreferences, enabled: boolean) {
    setNotifications((current) => ({ ...current, [key]: enabled }))
  }

  return (
    <>
      <AppHeader title="Settings" subtitle="Manage your profile, integrations, billing, and notifications." />
      <ScrollArea className="min-h-0 flex-1">
      <main className="p-4 sm:p-6">
        <Tabs defaultValue="profile" className="mx-auto w-full max-w-7xl">
          <TabsList aria-label="Settings sections" className="mb-6 max-w-3xl">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="accounts">Connected Accounts</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <div className="grid items-start gap-4 xl:grid-cols-2">
              <Card className="border-white/8 bg-[#12101f] text-white shadow-none">
                <CardHeader className="flex flex-row items-center justify-between gap-3 pb-2">
                  <div>
                    <CardTitle className="text-base">Profile</CardTitle>
                    <CardDescription className="mt-1 text-white/50">Your name and avatar shown across IVORA.</CardDescription>
                  </div>
                  <Badge variant="secondary" className="bg-white/10 text-[10px] text-white/70">Account</Badge>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-14 ring-2 ring-violet-400/20">
                      <AvatarImage src={user?.photoURL || (avatarGender === "female" ? "/avatars/default-female.svg" : "/avatars/default-male.svg")} alt={userName} />
                      <AvatarFallback>{userInitials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{userName}</p>
                      <p className="truncate text-xs text-white/45">{user?.email}</p>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="grid gap-1.5">
                      <Label htmlFor="profile-name" className="text-white/65">Full name</Label>
                      <Input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" className="border-white/10 bg-white/5 text-white" />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="profile-email" className="text-white/65">Email</Label>
                      <Input id="profile-email" value={user?.email ?? ""} readOnly autoComplete="email" className="border-white/10 bg-white/5 text-white read-only:opacity-70" />
                      <p className="text-xs text-white/40">Email changes are managed through your sign-in provider.</p>
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="avatar-preference" className="text-white/65">Avatar preference</Label>
                      <select id="avatar-preference" value={avatarGender} onChange={(event) => setAvatarGender(event.target.value as UserGender)} className="h-10 rounded-md border border-white/10 bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                      <p className="text-xs text-white/40">Your profile photo is used when available.</p>
                    </div>
                  </div>
                  {profileMessage && <p role="status" className="text-sm text-emerald-400">{profileMessage}</p>}
                  {profileError && <p role="alert" className="text-sm text-red-400">{profileError}</p>}
                  <div className="flex justify-end">
                    <Button type="button" onClick={saveProfile} disabled={savingProfile || !name.trim()} className="bg-violet-600 hover:bg-violet-500">
                      {savingProfile ? "Saving…" : "Save changes"}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-white/8 bg-[#12101f] text-white shadow-none">
                <CardHeader className="flex flex-row items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-medium tracking-wide text-white/45 uppercase">Workspace</p>
                    <div className="mt-2 flex items-center gap-2">
                      <CardTitle className="text-xl">Usage</CardTitle>
                      <Badge className="bg-white/10 text-[10px] text-white/70">Live</Badge>
                    </div>
                  </div>
                  <p className="text-sm text-white/50">Plan not configured</p>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div>
                    <div className="mb-2 flex justify-between gap-3 text-xs text-white/55"><span>Recorded runs</span><span className="tabular-nums">{automationsLoading ? "…" : totalRuns.toLocaleString()}</span></div>
                    <Progress value={totalRuns > 0 ? 100 : 0} className="h-2 bg-white/10" />
                    <p className="mt-2 text-xs text-white/40">{totalRuns === 0 ? "No runs yet" : "From your activated automations"}</p>
                  </div>
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-sm font-medium">Connected accounts</h3>
                      <Link to="/dashboard/settings" className="text-xs text-violet-300 hover:underline">Manage</Link>
                    </div>
                    <div className="space-y-2">
                      <AccountSummary icon={<Camera className="size-4" />} name="Instagram" detail="Not connected" />
                      <AccountSummary icon={<Mail className="size-4" />} name="Gmail" detail={isConnected("gmail") ? (user?.email ?? "Connected") : "Not connected"} connected={isConnected("gmail")} />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t border-white/5 pt-4">
                  <Link to="/#pricing" className="inline-flex items-center gap-1 text-sm font-medium text-violet-300 hover:text-violet-200">View plan options <ArrowUpRight className="size-4" /></Link>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="accounts">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">Connected accounts</h2>
                <p className="mt-1 text-sm text-muted-foreground">Apps your workflows can use as sources and destinations.</p>
              </div>
              <Button render={<a href="mailto:hello@ivora.com?subject=Connect%20an%20integration" />} variant="outline" className="gap-2 border-white/10 bg-transparent text-white hover:bg-white/5">
                Request an integration <ArrowUpRight className="size-4" />
              </Button>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
              <IntegrationCard icon={<Camera className="size-5" />} name="Instagram" detail="Not available" />
              <IntegrationCard icon={<Mail className="size-5" />} name="Gmail" detail={isConnected("gmail") ? (user?.email ?? "Connected") : "Not connected"} connected={isConnected("gmail")} />
              <IntegrationCard icon={<FileSpreadsheet className="size-5" />} name="Google Sheets" detail="Not connected" />
              <IntegrationCard icon={<Users className="size-5" />} name="LinkedIn" detail="Not connected" />
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Gmail and Slack connect status come from your workspace. Other integrations need setup with IVORA.</p>
          </TabsContent>

          <TabsContent value="billing">
            <div className="grid items-start gap-4 xl:grid-cols-5">
              <Card className="border-white/8 bg-[#12101f] text-white shadow-none xl:col-span-3">
                <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-4">
                  <div>
                    <CardDescription className="text-white/45">Workspace usage</CardDescription>
                    <CardTitle className="mt-2 text-2xl">Automation runs</CardTitle>
                    <p className="mt-2 text-sm text-white/55">Totals from your activated automations.</p>
                  </div>
                  <p className="text-sm text-white/50">Plan not configured</p>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
                    <div className="mb-2 flex justify-between gap-3 text-sm"><span>Recorded runs</span><span className="tabular-nums text-white/55">{automationsLoading ? "…" : totalRuns.toLocaleString()}</span></div>
                    <Progress value={totalRuns > 0 ? 100 : 0} className="h-2 bg-white/10" />
                    <p className="mt-2 text-xs text-white/45">{totalRuns === 0 ? "No runs yet" : "Updates when automations report stats"}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <PlanFeature icon={<Users className="size-4" />} label="Team management" />
                    <PlanFeature icon={<ShieldCheck className="size-4" />} label="Dedicated support" />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
                  <Button render={<Link to="/#pricing" />} className="bg-violet-600 hover:bg-violet-500">Compare plans</Button>
                  <Button render={<a href="mailto:hello@ivora.com?subject=Billing%20support" />} variant="outline" className="border-white/10 bg-transparent text-white hover:bg-white/5">Contact billing</Button>
                </CardFooter>
              </Card>

              <Card className="border-white/8 bg-[#12101f] text-white shadow-none xl:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base">Billing details</CardTitle>
                  <CardDescription className="text-white/45">Payment information for your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-4">
                    <CreditCard className="mt-0.5 size-4 text-violet-300" />
                    <div><p className="text-sm font-medium">Payment method</p><p className="mt-1 text-xs text-white/45">No payment method on file</p></div>
                  </div>
                  <p className="text-sm leading-relaxed text-white/50">Billing setup is handled with the IVORA team. Contact us if you need help with a plan or invoice.</p>
                </CardContent>
              </Card>

              <Card className="border-white/8 bg-[#12101f] text-white shadow-none xl:col-span-5">
                <CardHeader>
                  <CardTitle className="text-base">Invoice history</CardTitle>
                  <CardDescription className="text-white/45">Your billing receipts will appear here.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center rounded-xl border border-dashed border-white/10 px-5 py-10 text-center">
                    <CreditCard className="size-7 text-white/30" />
                    <p className="mt-3 text-sm font-medium">No invoices to show</p>
                    <p className="mt-1 text-xs text-white/45">Invoices appear here after billing is set up for your account.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="notifications">
            <div className="mb-5">
              <h2 className="text-xl font-semibold">Notifications</h2>
              <p className="mt-1 text-sm text-muted-foreground">Choose which updates you want to see in this browser.</p>
            </div>
            <Card className="border-white/8 bg-[#12101f] text-white shadow-none">
              <CardHeader>
                <CardTitle className="text-base">Notification preferences</CardTitle>
                <CardDescription className="text-white/45">These preferences are saved on this device.</CardDescription>
              </CardHeader>
              <CardContent className="divide-y divide-white/5">
                <NotificationSetting title="Automation alerts" description="Get notified when a workflow needs attention." checked={notifications.automationAlerts} onCheckedChange={(value) => updateNotification("automationAlerts", value)} />
                <NotificationSetting title="Weekly performance summary" description="Review runs, activity, and workflow results each week." checked={notifications.weeklySummary} onCheckedChange={(value) => updateNotification("weeklySummary", value)} />
                <NotificationSetting title="Product updates" description="Hear about new IVORA features and improvements." checked={notifications.productUpdates} onCheckedChange={(value) => updateNotification("productUpdates", value)} />
                <NotificationSetting title="Security notices" description="See important sign-in and account security updates." checked={notifications.securityNotices} onCheckedChange={(value) => updateNotification("securityNotices", value)} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      </ScrollArea>
    </>
  )
}

function AccountSummary({ icon, name, detail, connected = false }: { icon: React.ReactNode; name: string; detail: string; connected?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/5 px-3 py-2.5">
      <span className="text-violet-300">{icon}</span>
      <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{name}</span><span className="block truncate text-xs text-white/45">{detail}</span></span>
      {connected ? (
        <Badge variant="success" className="text-[10px]">Connected</Badge>
      ) : (
        <Badge variant="outline" className="border-white/10 text-[10px] text-white/50">Not connected</Badge>
      )}
    </div>
  )
}

function IntegrationCard({ icon, name, detail, connected = false }: { icon: React.ReactNode; name: string; detail: string; connected?: boolean }) {
  return (
    <Card className="border-white/8 bg-[#12101f] text-white shadow-none">
      <CardContent className="flex flex-wrap items-center gap-3 p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">{icon}</div>
        <div className="min-w-0 flex-1"><p className="font-medium">{name}</p><p className="truncate text-xs text-white/45">{detail}</p></div>
        {connected ? (
          <Badge variant="success" className="gap-1 text-[10px]"><Check className="size-3" /> Connected</Badge>
        ) : (
          <Button render={<a href={`mailto:hello@ivora.com?subject=Connect%20${encodeURIComponent(name)}`} />} variant="outline" size="sm" className="border-white/10 bg-transparent text-white hover:bg-white/5">Request setup</Button>
        )}
      </CardContent>
    </Card>
  )
}

function PlanFeature({ icon, label }: { icon: React.ReactNode; label: string }) {
  return <div className="flex items-center gap-2 text-sm text-white/70"><span className="text-violet-300">{icon}</span>{label}</div>
}

function NotificationSetting({ title, description, checked, onCheckedChange }: { title: string; description: string; checked: boolean; onCheckedChange: (value: boolean) => void }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div className="min-w-0">
        <p className="text-sm font-medium">{title}</p>
        <p className="mt-1 text-xs text-white/45">{description}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} aria-label={title} />
    </div>
  )
}
