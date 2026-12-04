import { useState } from "react"
import { Check, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export interface PricingTier {
  name: string
  price: Record<string, number | string>
  description: string
  features: string[]
  cta: string
  highlighted?: boolean
  popular?: boolean
}

interface PricingSectionProps {
  title: string
  subtitle: string
  tiers: PricingTier[]
  frequencies: string[]
}

export function PricingSection({ title, subtitle, tiers, frequencies }: PricingSectionProps) {
  const [selectedFrequency, setSelectedFrequency] = useState(frequencies[0] ?? "monthly")

  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-20">
      <div className="space-y-6 text-center">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Plans & pricing</p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">{title}</h2>
          <p className="text-muted-foreground">{subtitle}</p>
        </div>
        <div className="mx-auto flex w-fit rounded-full bg-muted p-1" aria-label="Billing frequency">
          {frequencies.map((frequency) => (
            <button key={frequency} type="button" aria-pressed={selectedFrequency === frequency}
              onClick={() => setSelectedFrequency(frequency)}
              className={cn("rounded-full px-5 py-2 text-sm font-medium capitalize transition-colors", selectedFrequency === frequency ? "bg-background shadow-sm" : "text-muted-foreground")}>{frequency}{frequency === "yearly" && <span className="ml-2 text-xs text-primary">Save 20%</span>}</button>
          ))}
        </div>
      </div>
      <div className="grid w-full gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {tiers.map((tier) => {
          const price = tier.price[selectedFrequency]
          return <article key={tier.name} className={cn("relative flex flex-col gap-7 overflow-hidden rounded-2xl border p-6 shadow-sm", tier.highlighted ? "border-primary bg-primary text-primary-foreground" : "bg-card", tier.popular && "ring-2 ring-primary")}>
            {tier.popular && <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Popular</span>}
            <div><h3 className="text-xl font-semibold">{tier.name}</h3><p className={cn("mt-2 text-sm", tier.highlighted ? "text-primary-foreground/75" : "text-muted-foreground")}>{tier.description}</p></div>
            <div><p className="text-4xl font-semibold">{typeof price === "number" ? `$${price}` : price ?? "Contact us"}</p>{typeof price === "number" && <p className={cn("mt-1 text-xs", tier.highlighted ? "text-primary-foreground/75" : "text-muted-foreground")}>per month</p>}</div>
            <ul className="flex-1 space-y-3">{tier.features.map((feature) => <li key={feature} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0" />{feature}</li>)}</ul>
            <Button className="w-full" variant={tier.highlighted ? "secondary" : "default"}>{tier.cta}<ArrowRight className="ml-2 h-4 w-4" /></Button>
          </article>
        })}
      </div>
    </section>
  )
}

export const PAYMENT_FREQUENCIES = ["monthly", "yearly"]
export const PRICING_TIERS: PricingTier[] = [
  { name: "Starter", price: { monthly: "Free", yearly: "Free" }, description: "For getting started", features: ["Core platform access", "Community support", "One workspace"], cta: "Get started" },
  { name: "Professional", price: { monthly: 29, yearly: 23 }, description: "For growing teams", features: ["Everything in Starter", "Advanced analytics", "Priority support"], cta: "Choose Professional", popular: true },
  { name: "Business", price: { monthly: 79, yearly: 63 }, description: "For established businesses", features: ["Everything in Professional", "Team management", "Dedicated support"], cta: "Choose Business" },
  { name: "Enterprise", price: { monthly: "Custom", yearly: "Custom" }, description: "For organizations at scale", features: ["Custom integrations", "Security controls", "Dedicated account team"], cta: "Contact sales", highlighted: true },
]
