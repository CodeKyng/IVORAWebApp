import { useMemo, useState } from "react"
import { ArrowDownRight, ArrowUpRight, BookOpen, Bot, CreditCard, ExternalLink, HelpCircle, Mail, MessageCircle, Search, Settings, ShieldCheck, Users } from "lucide-react"
import { Link } from "react-router-dom"
import { AppHeader } from "@/components/dashboard/app-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

const articles = [
  { topic: "Getting started", question: "What is IVORA?", answer: "IVORA helps teams automate repeatable business workflows by connecting tools and using AI to reduce manual steps. Start by exploring the dashboard and deciding which workflow you want to improve." },
  { topic: "Automations", question: "How do I start an automation?", answer: "Open My Automations to review your workflows. Choose an automation that fits your process, connect the required tools, and review its settings before running it." },
  { topic: "Integrations", question: "Can IVORA connect to my existing tools?", answer: "Available integrations depend on the workflow and the tools your team uses. You can review connected accounts in Settings; contact support if you need help confirming an integration." },
  { topic: "Usage", question: "How is automation usage counted?", answer: "Your plan usage is shown as monthly runs. Visit Billing & Usage to see your cycle total, remaining allowance, and the current plan details." },
  { topic: "Account", question: "How do I update my profile or notification preferences?", answer: "Open Settings to update your display name, avatar preference, connected accounts, and browser notification preferences." },
  { topic: "Team", question: "How can I invite a teammate?", answer: "Open Team Members and prepare an invitation. The current page creates an email draft because direct team invitation delivery is not enabled for this workspace yet." },
]

const topics = [
  { title: "Automations", detail: "Create, manage, and review your workflows.", icon: Bot, href: "/dashboard/automations" },
  { title: "Billing & usage", detail: "Plans, monthly runs, and invoice information.", icon: CreditCard, href: "/dashboard/billing" },
  { title: "Team members", detail: "Workspace roster and invitation guidance.", icon: Users, href: "/dashboard/team" },
  { title: "Account settings", detail: "Profile, connected accounts, and preferences.", icon: Settings, href: "/dashboard/settings" },
]

export default function HelpSupportPage() {
  const [query, setQuery] = useState("")
  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return normalized ? articles.filter((item) => (item.topic + " " + item.question + " " + item.answer).toLowerCase().includes(normalized)) : articles
  }, [query])

  return (
    <div className="flex h-full min-h-0 flex-col">
      <AppHeader title="Help & Support" subtitle="Find answers, explore product guides, or get in touch with our team." />
      <ScrollArea className="min-h-0 flex-1">
        <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
          <Card className="overflow-hidden border-violet-400/15 bg-gradient-to-br from-[#21194b] via-[#17132f] to-[#12101f] text-white shadow-none">
            <CardContent className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-2xl">
                <Badge className="mb-3 border-0 bg-violet-400/15 text-violet-200"><MessageCircle className="size-3.5" /> IVORA Support</Badge>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">How can we help?</h1>
                <p className="mt-2 text-sm leading-relaxed text-white/60">Search common questions or browse help by topic. If you need a hand, send our team a message.</p>
                <div className="relative mt-5 max-w-xl"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/40" /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search help articles..." aria-label="Search help articles" className="h-11 border-white/10 bg-black/20 pl-10 text-white placeholder:text-white/40" /></div>
              </div>
              <div className="hidden size-24 shrink-0 items-center justify-center rounded-3xl border border-white/10 bg-white/5 sm:flex"><HelpCircle className="size-12 text-violet-300" /></div>
            </CardContent>
          </Card>

          <section className="space-y-3">
            <div><h2 className="text-lg font-semibold text-white">Browse by topic</h2><p className="mt-1 text-sm text-white/45">Jump straight to the part of IVORA you need.</p></div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {topics.map((topic) => <Link key={topic.title} to={topic.href} className="group">
                <Card className="h-full border-white/10 bg-[#12101f] text-white shadow-none transition-colors group-hover:border-violet-400/30 group-hover:bg-[#17142a]">
                  <CardHeader className="pb-3"><div className="mb-2 flex size-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300"><topic.icon className="size-4" /></div><CardTitle className="text-sm">{topic.title}</CardTitle><CardDescription className="text-xs leading-relaxed text-white/45">{topic.detail}</CardDescription></CardHeader>
                </Card>
              </Link>)}
            </div>
          </section>

          <div className="grid items-start gap-4 xl:grid-cols-3">
            <Card className="border-white/10 bg-[#12101f] text-white shadow-none xl:col-span-2">
              <CardHeader className="flex flex-row items-start justify-between gap-3"><div><CardTitle className="flex items-center gap-2 text-base"><BookOpen className="size-4 text-violet-300" /> Frequently asked questions</CardTitle><CardDescription className="mt-1 text-white/45">Quick answers to common workspace questions.</CardDescription></div><Badge variant="outline" className="border-white/10 text-white/50">{filteredArticles.length} articles</Badge></CardHeader>
              <CardContent className="space-y-2">
                {filteredArticles.length ? filteredArticles.map((item) => <details key={item.question} className="group rounded-xl border border-white/8 bg-white/[0.02] open:border-violet-400/20 open:bg-violet-500/[0.035]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-sm font-medium text-white/85 marker:hidden [&::-webkit-details-marker]:hidden"><span><span className="mr-2 text-xs font-normal text-violet-300">{item.topic}</span>{item.question}</span><ArrowDownRight className="size-4 shrink-0 text-white/40 transition-transform group-open:rotate-[-45deg]" /></summary>
                  <p className="px-4 pb-4 text-sm leading-relaxed text-white/55">{item.answer}</p>
                </details>) : <div className="rounded-xl border border-dashed border-white/10 px-5 py-10 text-center"><Search className="mx-auto size-5 text-white/30" /><p className="mt-3 text-sm font-medium text-white">No matching articles</p><p className="mt-1 text-xs text-white/45">Try a different search term.</p><Button variant="link" onClick={() => setQuery("")} className="mt-1 text-violet-300">Clear search</Button></div>}
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card className="border-violet-400/15 bg-gradient-to-br from-[#1b1640] to-[#12101f] text-white shadow-none">
                <CardHeader><div className="mb-1 flex size-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300"><Mail className="size-4" /></div><CardTitle className="text-base">Contact support</CardTitle><CardDescription className="text-white/50">Tell us what you’re working on and where you got stuck.</CardDescription></CardHeader>
                <CardContent><Button render={<a href="mailto:hello@ivora.com?subject=IVORA%20Support%20Request" />} className="w-full gap-2 bg-violet-600 hover:bg-violet-500">Email the support team <ArrowUpRight className="size-4" /></Button><p className="mt-3 text-center text-xs text-white/40">hello@ivora.com</p></CardContent>
              </Card>
              <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
                <CardHeader><CardTitle className="flex items-center gap-2 text-sm"><ShieldCheck className="size-4 text-emerald-300" /> Workspace status</CardTitle><CardDescription className="text-white/45">Your workspace dashboard is available.</CardDescription></CardHeader>
                <CardContent><Badge variant="success"><span className="size-1.5 rounded-full bg-emerald-400" /> Operational</Badge><p className="mt-3 text-xs leading-relaxed text-white/45">For automation-specific errors, open the workflow and check its latest run details.</p><Button render={<Link to="/dashboard/results" />} variant="link" className="mt-2 h-auto p-0 text-violet-300">View run results <ExternalLink className="ml-1 size-3.5" /></Button></CardContent>
              </Card>
            </div>
          </div>
        </main>
      </ScrollArea>
    </div>
  )
}
