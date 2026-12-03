import { useState } from "react"
import InkOrbitFeatures from "@/components/ui/ink-orbit-features"
import Hero from "@/components/hero"
import { Slider } from "./components/ui/Slider"
import { FaqAccordion } from "@/components/faq";

export default function App() {
  const [darkMode, setDarkMode] = useState(false)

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
  ];
  

  return (
    <div className="min-h-screen">
      <Hero darkMode={darkMode} onToggleDarkMode={() => setDarkMode((current) => !current)} />
      <InkOrbitFeatures theme={darkMode ? "dark" : "light"} brand="IVORA" />
      <Slider gap={24} reverse className="w-full h-full bg-white">
      <img
        src="https://motion-primitives.com/apple_music_logo.svg"
        alt="Apple Music logo"
        className="h-[120px] w-auto"
      />
      <img
        src="https://motion-primitives.com/chrome_logo.svg"
        alt="Chrome logo"
        className="h-[120px] w-auto"
      />
      <img
        src="https://motion-primitives.com/strava_logo.svg"
        alt="Strava logo"
        className="h-[120px] w-auto"
      />
      <img
        src="https://motion-primitives.com/nintendo_logo.svg"
        alt="Nintendo logo"
        className="h-[120px] w-auto"
      />
      <img
        src="https://motion-primitives.com/jquery_logo.svg"
        alt="Jquery logo"
        className="h-[120px] w-auto"
      />
      <img
        src="https://motion-primitives.com/prada_logo.svg"
        alt="Prada logo"
        className="h-[120px] w-auto"
      />
    </Slider>
    <FaqAccordion
      data={defaultData}
      className="w-full"
      darkMode={darkMode}
      timestamp="Updated daily at 12:00 PM"
    />
    </div>
  )
}
