import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { Link, useLocation } from "react-router-dom"
import { useCallback, useEffect } from "react"
import InkOrbitFeatures from "@/components/ui/ink-orbit-features"
import Hero from "@/components/hero"
import { Slider } from "@/components/ui/Slider"
import { FaqAccordion } from "@/components/faq"
import { PAYMENT_FREQUENCIES, PRICING_TIERS, PricingSection } from "@/components/ui/pricing-section"
import { LandingFooter } from "@/components/landing-footer"
import { useTheme } from "@/contexts/theme-context"

const INTEGRATION_LOGOS = [
  { name: "Slack", slug: "slack" },
  { name: "Notion", slug: "notion" },
  { name: "Google Sheets", slug: "googlesheets" },
  { name: "Gmail", slug: "gmail" },
  { name: "Airtable", slug: "airtable" },
  { name: "HubSpot", slug: "hubspot" },
  { name: "Salesforce", slug: "salesforce" },
  { name: "Zapier", slug: "zapier" },
  { name: "Make", slug: "make" },
  { name: "n8n", slug: "n8n" },
  { name: "Trello", slug: "trello" },
  { name: "Asana", slug: "asana" },
  { name: "Stripe", slug: "stripe" },
  { name: "Shopify", slug: "shopify" },
  { name: "GitHub", slug: "github" },
  { name: "Jira", slug: "jira" },
  { name: "Discord", slug: "discord" },
  { name: "Microsoft Teams", slug: "microsoftteams" },
  { name: "Dropbox", slug: "dropbox" },
  { name: "OpenAI", slug: "openai" },
] as const

function logoSrc(slug: string) {
  return `https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/${slug}.svg`
}

export default function LandingPage() {
  const { user } = useAuth()
  const { hash } = useLocation()
  useEffect(() => {
    if (hash === "#pricing") document.getElementById("pricing")?.scrollIntoView()
  }, [hash])
  const { darkMode, toggleTheme } = useTheme()
  const handleToggleDarkMode = useCallback(() => void toggleTheme(), [toggleTheme])

  const defaultData = [
    {
      id: 1,
      question: "What is IVORA?",
      answer: "IVORA designs AI-powered automation systems that connect your business tools, context, and repeatable processes. The goal is to reduce manual work and help your team run workflows more smoothly.",
    },
    {
      id: 2,
      question: "What kinds of work can IVORA automate?",
      answer: "Common use cases include lead capture and qualification, reporting, content workflows, customer support, and other repetitive operations. We shape each workflow around the process your team wants to improve.",
    },
    {
      id: 3,
      question: "Can IVORA connect to the tools we already use?",
      answer: "IVORA is designed to connect the tools a team already uses, including common spreadsheets, documents, CRMs, and communication apps. The exact integrations depend on your tools and workflow, so we confirm what is supported during planning.",
    },
    {
      id: 4,
      question: "How do I choose the right plan?",
      answer: "Starter includes core platform access for one workspace. Professional adds advanced analytics and priority support; Business adds team management and dedicated support; Enterprise adds custom integrations, security controls, and a dedicated account team.",
    },
    {
      id: 5,
      question: "Can IVORA support custom requirements?",
      answer: "Yes. Enterprise is intended for organizations that need tailored integrations or security controls. Contact the team to discuss your tools, workflow, and requirements before choosing a custom plan.",
    },
  ]

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Hero darkMode={darkMode} onToggleDarkMode={handleToggleDarkMode} />
      <InkOrbitFeatures theme={darkMode ? "dark" : "light"} brand="IVORA" />
      <section id="integrations" aria-label="Integrations" className="w-full border-y border-border/60 bg-background">
        <p className="px-4 pt-6 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground sm:pt-8 sm:text-sm">
          Connects with the tools your team already uses
        </p>
        <Slider gap={40} duration={40} reverse className="w-full overflow-hidden py-6 sm:py-8 md:py-10">
          {INTEGRATION_LOGOS.map((logo) => (
            <div key={logo.slug} className="flex h-12 shrink-0 items-center justify-center gap-2.5 sm:h-14 md:h-16" title={logo.name}>
              <img src={logoSrc(logo.slug)} alt={`${logo.name} logo`} width={40} height={40} loading="lazy" decoding="async" className="h-8 w-8 object-contain opacity-70 transition-opacity hover:opacity-100 sm:h-9 sm:w-9 md:h-10 md:w-10 dark:invert dark:opacity-80 dark:hover:opacity-100" />
              <span className="hidden text-sm font-medium tracking-tight text-muted-foreground sm:inline">{logo.name}</span>
            </div>
          ))}
        </Slider>
      </section>
      <PricingSection title="Plans that grow with you" subtitle="Straightforward options for every stage of your business." frequencies={PAYMENT_FREQUENCIES} tiers={PRICING_TIERS} theme={darkMode ? "dark" : "light"} />
      <section id="referrals" aria-labelledby="referral-heading" className="border-y border-border bg-background px-5 py-14 text-foreground sm:py-20">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-[1fr_2fr]">
          <div className="flex flex-col justify-center gap-2 bg-gradient-to-br from-violet-100 to-indigo-50 px-8 py-9 text-violet-950 dark:from-violet-950 dark:to-indigo-950 dark:text-violet-100 sm:p-12">
            <span className="text-6xl font-semibold tracking-tighter sm:text-8xl">10%</span>
            <span className="text-sm font-medium">Referral commission</span>
          </div>
          <div className="space-y-4 p-8 sm:p-12">
            <h2 id="referral-heading" className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Refer a client to IVORA</h2>
            <p className="max-w-xl leading-relaxed text-muted-foreground">Share your personal link before your client signs up. When they use it to join IVORA, you earn 10% of each confirmed automation purchase they make.</p>
            <p className="text-sm text-muted-foreground">Find your link and track your earnings under Referrals in your dashboard.</p>
            <Button render={<Link to={user ? "/dashboard/referrals" : "/signup"} />} className="rounded-full">
              {user ? "Open my referrals" : "Sign up to refer clients"} <ArrowUpRight aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
      <FaqAccordion data={defaultData} className="w-full" darkMode={darkMode} timestamp="Updated daily at 12:00 PM" />
      <LandingFooter />
    </div>
  )
}

