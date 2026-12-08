import { useMemo, useState, type FormEvent } from "react"
import { ArrowUpRight, Mail, Search, ShieldCheck, UserPlus, Users } from "lucide-react"
import { Link } from "react-router-dom"
import { AppHeader } from "@/components/dashboard/app-header"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/auth-context"
import { getUserDisplayName, getUserInitials } from "@/lib/user-profile"

export default function TeamMembersPage() {
  const { user, gender } = useAuth()
  const [search, setSearch] = useState("")
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteError, setInviteError] = useState("")
  const [inviteReady, setInviteReady] = useState(false)
  const name = getUserDisplayName(user)
  const initials = getUserInitials(name)
  const member = { name, email: user?.email ?? "", role: "Owner", status: "Active" }
  const query = search.trim().toLowerCase()
  const filteredMembers = useMemo(() => query && !(member.name + " " + member.email + " " + member.role).toLowerCase().includes(query) ? [] : [member], [member.email, member.name, member.role, query])
  const photo = user?.photoURL || (gender === "female" ? "/avatars/default-female.svg" : "/avatars/default-male.svg")

  function prepareInvite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = inviteEmail.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setInviteError("Enter a valid email address.")
      setInviteReady(false)
      return
    }
    setInviteError("")
    setInviteReady(true)
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <AppHeader title="Team Members" subtitle="Manage workspace access and invite people to collaborate." />
      <ScrollArea className="min-h-0 flex-1">
        <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2"><h1 className="text-xl font-semibold text-white">Team Members</h1><Badge variant="outline" className="border-white/10 text-white/60">1 member</Badge></div>
              <p className="mt-1 text-sm text-white/50">People with access to your IVORA workspace.</p>
            </div>
            <Button onClick={() => document.getElementById("invite-email")?.focus()} className="w-fit gap-2 bg-violet-600 hover:bg-violet-500"><UserPlus className="size-4" /> Invite member</Button>
          </section>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="border-white/10 bg-[#12101f] text-white shadow-none lg:col-span-2">
              <CardHeader className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div><CardTitle className="flex items-center gap-2 text-base"><Users className="size-4 text-violet-300" /> Workspace roster</CardTitle><CardDescription className="mt-1 text-white/45">Review who currently has access to this workspace.</CardDescription></div>
                <div className="relative w-full sm:max-w-xs"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/35" /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search members..." aria-label="Search team members" className="border-white/10 bg-white/[0.03] pl-9 text-white placeholder:text-white/35" /></div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all" className="space-y-4">
                  <TabsList aria-label="Filter team members" className="max-w-xs border-white/10">
                    <TabsTrigger value="all" className="text-white/55 data-[active]:text-white">All members</TabsTrigger>
                    <TabsTrigger value="active" className="text-white/55 data-[active]:text-white">Active</TabsTrigger>
                    <TabsTrigger value="pending" className="text-white/55 data-[active]:text-white">Pending</TabsTrigger>
                  </TabsList>
                  <TabsContent value="all"><MemberList members={filteredMembers} initials={initials} photo={photo} /></TabsContent>
                  <TabsContent value="active"><MemberList members={filteredMembers} initials={initials} photo={photo} /></TabsContent>
                  <TabsContent value="pending"><EmptyMembers message="There are no pending invitations." /></TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
              <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Mail className="size-4 text-violet-300" /> Invite someone</CardTitle><CardDescription className="text-white/45">Invite a teammate to join your workspace.</CardDescription></CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={prepareInvite}>
                  <div className="space-y-2"><Label htmlFor="invite-email" className="text-white/75">Email address</Label><Input id="invite-email" type="email" autoComplete="email" value={inviteEmail} onChange={(event) => { setInviteEmail(event.target.value); setInviteReady(false); setInviteError("") }} placeholder="name@company.com" className="border-white/10 bg-white/[0.03] text-white placeholder:text-white/35" aria-describedby={inviteError ? "invite-error" : undefined} />{inviteError && <p id="invite-error" role="alert" className="text-xs text-red-300">{inviteError}</p>}</div>
                  <Button type="submit" className="w-full gap-2 bg-violet-600 hover:bg-violet-500"><UserPlus className="size-4" /> Prepare invitation</Button>
                </form>
                {inviteReady && <div className="mt-4 rounded-xl border border-violet-400/20 bg-violet-500/[0.06] p-3"><p className="text-sm font-medium">Invitation ready</p><p className="mt-1 text-xs leading-relaxed text-white/50">Your email app will open with a draft addressed to {inviteEmail.trim()}.</p><Button render={<a href={"mailto:" + encodeURIComponent(inviteEmail.trim()) + "?subject=" + encodeURIComponent("Join " + name + " on IVORA") + "&body=" + encodeURIComponent("Hi,\n\nI'd like to invite you to collaborate with me on IVORA.\n\n— " + name)} />} size="sm" variant="outline" className="mt-3 gap-2 border-white/10 bg-transparent text-white hover:bg-white/5">Open email app <ArrowUpRight className="size-3.5" /></Button></div>}
                <p className="mt-4 text-xs leading-relaxed text-white/40">Invitations are drafted in your email app. Workspace access controls can be connected when team invitations are enabled for your account.</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
            <CardHeader><CardTitle className="flex items-center gap-2 text-base"><ShieldCheck className="size-4 text-violet-300" /> Workspace access</CardTitle><CardDescription className="text-white/45">Your current account permissions.</CardDescription></CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              {[{ title: "Workspace owner", detail: "Manage workspace settings and members" }, { title: "Automation access", detail: "Create and manage automations" }, { title: "Results access", detail: "View workflow activity and results" }].map((item) => <div key={item.title} className="rounded-xl border border-white/10 bg-white/[0.025] p-4"><Badge variant="success" className="mb-3"><ShieldCheck className="size-3" /> Enabled</Badge><p className="text-sm font-medium">{item.title}</p><p className="mt-1 text-xs leading-relaxed text-white/45">{item.detail}</p></div>)}
            </CardContent>
            <CardContent className="pt-0"><Button render={<Link to="/dashboard/settings" />} variant="link" className="h-auto p-0 text-violet-300">Account and security settings <ArrowUpRight className="ml-1 size-3.5" /></Button></CardContent>
          </Card>
        </main>
      </ScrollArea>
    </div>
  )
}

function MemberList({ members, initials, photo }: { members: { name: string; email: string; role: string; status: string }[]; initials: string; photo: string }) {
  if (members.length === 0) return <EmptyMembers message="No members match that search." />
  return <div className="divide-y divide-white/5 rounded-xl border border-white/10">
    {members.map((member) => <div key={member.email || member.name} className="flex flex-wrap items-center gap-3 p-4">
      <Avatar className="size-10 ring-1 ring-white/10"><AvatarImage src={photo} alt={member.name} /><AvatarFallback>{initials}</AvatarFallback></Avatar>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{member.name} <span className="text-xs font-normal text-white/40">(you)</span></p><p className="truncate text-xs text-white/45">{member.email}</p></div>
      <Badge variant="outline" className="border-white/10 text-white/65">{member.role}</Badge>
      <Badge variant="success">{member.status}</Badge>
    </div>)}
  </div>
}

function EmptyMembers({ message }: { message: string }) {
  return <div className="flex flex-col items-center rounded-xl border border-dashed border-white/10 px-5 py-10 text-center"><Users className="size-6 text-white/30" /><p className="mt-3 text-sm font-medium">No team members to show</p><p className="mt-1 text-xs text-white/45">{message}</p></div>
}
