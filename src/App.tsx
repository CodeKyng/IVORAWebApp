import { useCallback, useEffect, useState } from "react"
import InkOrbitFeatures from "@/components/ui/ink-orbit-features"
import Hero from "@/components/hero"
import { Slider } from "./components/ui/Slider"
import { FaqAccordion } from "@/components/faq"
import { PAYMENT_FREQUENCIES, PRICING_TIERS, PricingSection } from "@/components/ui/pricing-section"
import { WordmarkFooter } from "@/components/ui/wordmark-footer"
import { toggleThemeWithDiagonal } from "@/lib/theme-transition"

/** Tools teams commonly wire into workflow automations */
const INTEGRATION_LOGOS = [
  { name: "Slack", slug: "slack", color: "4A154B" },
  { name: "Notion", slug: "notion", color: "000000" },
  { name: "Google Sheets", slug: "googlesheets", color: "34A853" },
  { name: "Gmail", slug: "gmail", color: "EA4335" },
  { name: "Airtable", slug: "airtable", color: "18BFFF" },
  { name: "HubSpot", slug: "hubspot", color: "FF7A59" },
  { name: "Salesforce", slug: "salesforce", color: "00A1E0" },
  { name: "Zapier", slug: "zapier", color: "FF4A00" },
  { name: "Make", slug: "make", color: "6D00CC" },
  { name: "n8n", slug: "n8n", color: "EA4B71" },
  { name: "Trello", slug: "trello", color: "0052CC" },
  { name: "Asana", slug: "asana", color: "F06A6A" },
  { name: "Stripe", slug: "stripe", color: "635BFF" },
  { name: "Shopify", slug: "shopify", color: "7AB55C" },
  { name: "GitHub", slug: "github", color: "181717" },
  { name: "Jira", slug: "jira", color: "0052CC" },
  { name: "Discord", slug: "discord", color: "5865F2" },
  { name: "Microsoft Teams", slug: "microsoftteams", color: "6264A7" },
  { name: "Dropbox", slug: "dropbox", color: "0061FF" },
  { name: "OpenAI", slug: "openai", color: "412991" },
] as const

export default function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [transitioning, setTransitioning] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode)
    document.documentElement.dataset.theme = darkMode ? "dark" : "light"
  }, [darkMode])

  const handleToggleDarkMode = useCallback(async () => {
    if (transitioning) return
    setTransitioning(true)
    try {
      // Apply React state inside the view-transition update so the hero
      // data-theme and the document .dark class change in the same frame.
      await toggleThemeWithDiagonal(darkMode, (next) => {
        setDarkMode(next)
      })
    } finally {
      setTimeout(() => setTransitioning(false), 50)
    }
  }, [darkMode, transitioning])

  const defaultData = [
    {
      answer: "The internet doesn't close. It's available 24/7.",
      icon: "❤️",
      iconPosition: "right" as const,
      id: 1,
      question: "How late does the internet close?",
    },
    {
      answer: "No, you don't need a license to browse this website.",
      id: 2,
      question: "Do I need a license to browse this website?",
    },
    {
      answer: "Our cookies are digital, not edible. They're used for website functionality.",
      id: 3,
      question: "What flavour are the cookies?",
    },
    {
      answer: "Yes, but we do have a return policy",
      icon: "⭐",
      iconPosition: "left" as const,
      id: 4,
      question: "Can I get lost here?",
    },
    {
      answer: "Don't worry, you can always go back or refresh the page.",
      id: 5,
      question: "What if I click the wrong button?",
    },
  ]

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Hero darkMode={darkMode} onToggleDarkMode={handleToggleDarkMode} />
      <InkOrbitFeatures theme={darkMode ? "dark" : "light"} brand="IVORA" />
      <section
        aria-label="Integrations"
        className="w-full border-y border-border/60 bg-background"
      >
        <p className="px-4 pt-6 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground sm:pt-8 sm:text-sm">
          Connects with the tools your team already uses
        </p>
        <Slider
          gap={40}
          duration={40}
          reverse
          className="w-full overflow-hidden py-6 sm:py-8 md:py-10"
        >
          {INTEGRATION_LOGOS.map((logo) => (
            <div
              key={logo.slug}
              className="flex h-12 shrink-0 items-center justify-center gap-2.5 sm:h-14 md:h-16"
              title={logo.name}
            >
              <img
                src={`https://cdn.simpleicons.org/${logo.slug}/${logo.color}`}
                alt={`${logo.name} logo`}
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="h-8 w-8 object-contain opacity-80 transition-opacity hover:opacity-100 sm:h-9 sm:w-9 md:h-10 md:w-10 dark:opacity-90 dark:brightness-110"
              />
              <span className="hidden text-sm font-medium tracking-tight text-muted-foreground sm:inline">
                {logo.name}
              </span>
            </div>
          ))}
        </Slider>
      </section>
      <PricingSection
        title="Plans that grow with you"
        subtitle="Straightforward options for every stage of your business."
        frequencies={PAYMENT_FREQUENCIES}
        tiers={PRICING_TIERS}
      />
      <FaqAccordion
        data={defaultData}
        className="w-full"
        darkMode={darkMode}
        timestamp="Updated daily at 12:00 PM"
      />
      <WordmarkFooter
        name="IVORA"
        legalName="IVORA"
        year={new Date().getFullYear()}
        description="Thoughtful tools and experiences, designed to help your business move forward."
        email="hello@ivora.com"
        status="Here to help"
        columns={[
          {
            title: "Explore",
            links: [
              { label: "Features", href: "#features" },
              { label: "Pricing", href: "#pricing" },
              { label: "FAQs", href: "#faq" },
            ],
          },
          { title: "Company", links: [{ label: "Contact", href: "mailto:hello@ivora.com" }] },
          {
            title: "Legal",
            links: [
              { label: "Privacy", href: "#privacy" },
              { label: "Terms", href: "#terms" },
            ],
          },
        ]}
      />
    </div>
  )
}
