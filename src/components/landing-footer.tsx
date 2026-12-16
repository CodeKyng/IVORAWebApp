import { ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WordmarkFooter } from "@/components/ui/wordmark-footer"

export function LandingFooter() {
  return <>
    <WordmarkFooter name="IVORA" legalName="IVORA" year={new Date().getFullYear()} description="Thoughtful tools and experiences, designed to help your business move forward." email="hello@ivora.com" status="Here to help" columns={[{ title: "Explore", links: [{ label: "Product", href: "/product" }, { label: "Solutions", href: "/solutions" }, { label: "Pricing", href: "/#pricing" }, { label: "Resources", href: "/resources" }] }, { title: "Company", links: [{ label: "Contact", href: "mailto:hello@ivora.com" }] }, { title: "Legal", links: [{ label: "Privacy", href: "#privacy" }, { label: "Terms", href: "#terms" }] }]} />
    <Button
      type="button"
      size="icon"
      aria-label="Back to top"
      title="Back to top"
      className="fixed right-4 bottom-4 z-40 size-11 rounded-full shadow-lg sm:right-6 sm:bottom-6"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
    >
      <ArrowUp aria-hidden="true" />
    </Button>
  </>
}
