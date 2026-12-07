import { useCallback, useEffect, useState } from "react"
import InkOrbitFeatures from "@/components/ui/ink-orbit-features"
import Hero from "@/components/hero"
import { Slider } from "./components/ui/Slider"
import { FaqAccordion } from "@/components/faq"
import { PAYMENT_FREQUENCIES, PRICING_TIERS, PricingSection } from "@/components/ui/pricing-section"
import { WordmarkFooter } from "@/components/ui/wordmark-footer"
import { toggleThemeWithDiagonal } from "@/lib/theme-transition"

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
      <Slider
        gap={24}
        reverse
        className="w-full overflow-hidden bg-background py-3 sm:py-4 md:py-5"
      >
        <img
          src="https://motion-primitives.com/apple_music_logo.svg"
          alt="Apple Music logo"
          className="h-10 w-auto sm:h-14 md:h-20 lg:h-[120px]"
        />
        <img
          src="https://motion-primitives.com/chrome_logo.svg"
          alt="Chrome logo"
          className="h-10 w-auto sm:h-14 md:h-20 lg:h-[120px]"
        />
        <img
          src="https://motion-primitives.com/strava_logo.svg"
          alt="Strava logo"
          className="h-10 w-auto sm:h-14 md:h-20 lg:h-[120px]"
        />
        <img
          src="https://motion-primitives.com/nintendo_logo.svg"
          alt="Nintendo logo"
          className="h-10 w-auto sm:h-14 md:h-20 lg:h-[120px]"
        />
        <img
          src="https://motion-primitives.com/jquery_logo.svg"
          alt="Jquery logo"
          className="h-10 w-auto sm:h-14 md:h-20 lg:h-[120px]"
        />
        <img
          src="https://motion-primitives.com/prada_logo.svg"
          alt="Prada logo"
          className="h-10 w-auto sm:h-14 md:h-20 lg:h-[120px]"
        />
      </Slider>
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
