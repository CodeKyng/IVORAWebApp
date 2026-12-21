import { useMemo, useState } from "react"
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Mail,
  MessageCircle,
  Search,
  ShieldCheck,
} from "lucide-react"
import { Link } from "react-router-dom"
import { AppHeader } from "@/components/dashboard/app-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAuth } from "@/contexts/auth-context"
import { supportWebhookUrl, triggerN8nWebhook } from "@/lib/n8n"

const articles = [
  {
    topic: "Automations",
    question: "How do I start AI Customer Support?",
    answer:
      "Open Marketplace, activate AI Customer Support, connect Gmail and Slack, set your help center URL and escalation channel. Activation registers you with the live n8n webhook.",
  },
  {
    topic: "Integrations",
    question: "Which tools are supported today?",
    answer: "The live support product uses Gmail and Slack. More products go live as their n8n webhooks are connected.",
  },
  {
    topic: "Usage",
    question: "How is usage counted?",
    answer: "Billing & Usage shows monthly runs. Support ticket handling counts toward that total.",
  },
]

export default function HelpSupportPage() {
  const { user } = useAuth()
  const [query, setQuery] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle")
  const [statusText, setStatusText] = useState("")

  const filtered = useMemo(() => {
    if (!query.trim()) return articles
    const n = query.toLowerCase()
    return articles.filter(
      (a) =>
        a.question.toLowerCase().includes(n) ||
        a.answer.toLowerCase().includes(n) ||
        a.topic.toLowerCase().includes(n),
    )
  }, [query])

  async function onSubmitSupport(e: React.FormEvent) {
    e.preventDefault()
    if (!message.trim()) return
    setPending(true)
    setStatus("idle")
    const result = await triggerN8nWebhook(supportWebhookUrl(), {
      event: "support.request",
      productId: "ai-customer-support",
      workflowId: "ivora-support",
      userId: user?.uid,
      email: user?.email ?? null,
      displayName: user?.displayName ?? null,
      subject: subject.trim() || "IVORA support request",
      message: message.trim(),
      source: "ivora-webapp/help",
      timestamp: new Date().toISOString(),
    })
    setPending(false)
    if (result.ok) {
      setStatus("ok")
      setStatusText("Request sent to the support webhook.")
      setSubject("")
      setMessage("")
    } else {
      setStatus("error")
      setStatusText(
        result.status === 0
          ? "Could not reach the support webhook. Check your connection."
          : `Webhook returned ${result.status}. Try again shortly.`,
      )
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <AppHeader title="Help & Support" subtitle="Guides and a live line into IVORA support." />
      <ScrollArea className="min-h-0 flex-1">
        <main className="mx-auto grid w-full max-w-6xl gap-4 p-4 sm:grid-cols-[1.3fr_1fr] sm:p-6">
          <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BookOpen className="size-4 text-violet-300" /> FAQ
              </CardTitle>
              <div className="relative pt-2">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/40" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search help…"
                  className="h-10 border-white/10 bg-white/5 pl-9 text-white placeholder:text-white/40"
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {filtered.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-xl border border-white/10 bg-white/[0.03] open:border-violet-500/30"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="mr-2 text-xs text-violet-300">{item.topic}</span>
                      {item.question}
                    </span>
                    <ArrowDownRight className="size-4 shrink-0 text-white/40 group-open:rotate-[-45deg]" />
                  </summary>
                  <p className="border-t border-white/10 px-4 py-3 text-sm text-white/55">{item.answer}</p>
                </details>
              ))}
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-white/45">No matching articles.</p>
              ) : null}
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
              <CardHeader>
                <div className="mb-1 flex size-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                  <MessageCircle className="size-4" />
                </div>
                <CardTitle className="text-base">Contact support</CardTitle>
                <CardDescription className="text-white/50">
                  Posts to the live n8n webhook.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-3" onSubmit={(e) => void onSubmitSupport(e)}>
                  <div className="grid gap-1.5">
                    <Label htmlFor="support-subject" className="text-white/70">
                      Subject
                    </Label>
                    <Input
                      id="support-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Activation, billing, bug…"
                      className="border-white/10 bg-white/5 text-white placeholder:text-white/35"
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="support-message" className="text-white/70">
                      Message
                    </Label>
                    <Textarea
                      id="support-message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows={4}
                      placeholder="What are you trying to do?"
                      className="border-white/10 bg-white/5 text-white placeholder:text-white/35"
                    />
                  </div>
                  {status !== "idle" ? (
                    <p
                      role="status"
                      className={status === "ok" ? "text-sm text-emerald-300" : "text-sm text-amber-200"}
                    >
                      {statusText}
                    </p>
                  ) : null}
                  <Button
                    type="submit"
                    disabled={pending || !message.trim()}
                    className="w-full gap-2 bg-violet-600 hover:bg-violet-500"
                  >
                    {pending ? "Sending…" : "Send to support"}
                    <ArrowUpRight className="size-4" />
                  </Button>
                  <p className="text-center text-[11px] text-white/35">
                    kyngcode.app.n8n.cloud/webhook/ivora-support
                  </p>
                </form>
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Mail className="size-4 text-violet-300" /> Email fallback
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  render={<a href="mailto:hello@ivora.com?subject=IVORA%20Support%20Request" />}
                  variant="outline"
                  className="w-full gap-2 border-white/10 bg-transparent text-white hover:bg-white/5"
                >
                  hello@ivora.com <ExternalLink className="size-3.5" />
                </Button>
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-[#12101f] text-white shadow-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="size-4 text-emerald-300" /> Status
                </CardTitle>
                <CardDescription className="text-white/45">Support webhook live on n8n Cloud.</CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="success">
                  <span className="size-1.5 rounded-full bg-emerald-400" /> Operational
                </Badge>
                <Button
                  render={<Link to="/dashboard/marketplace" />}
                  variant="link"
                  className="mt-2 h-auto p-0 text-violet-300"
                >
                  Open marketplace <ExternalLink className="ml-1 size-3.5" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </ScrollArea>
    </div>
  )
}
