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
    <section
      id="pricing"
      className="mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 md:py-20"
    >
      <div className="w-full max-w-2xl space-y-5 text-center sm:space-y-6">
        <div className="space-y-2 sm:space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
            Plans & pricing
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">{subtitle}</p>
        </div>
        <div
          className="mx-auto flex w-full max-w-full flex-wrap justify-center gap-1 rounded-full bg-muted p-1 sm:w-fit"
          aria-label="Billing frequency"
          role="group"
        >
          {frequencies.map((frequency) => (
            <button
              key={frequency}
              type="button"
              aria-pressed={selectedFrequency === frequency}
              onClick={() => setSelectedFrequency(frequency)}
              className={cn(
                "inline-flex min-h-10 flex-1 items-center justify-center gap-1 rounded-full",
                "px-3 py-2 text-sm font-medium capitalize leading-tight",
                "transition-colors sm:flex-none sm:min-w-[7.5rem] sm:px-5",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                selectedFrequency === frequency
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="whitespace-nowrap">{frequency}</span>
              {frequency === "yearly" && (
                <span className="whitespace-nowrap text-[11px] font-semibold text-primary sm:text-xs">
                  Save 20%
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
        {tiers.map((tier) => {
          const price = tier.price[selectedFrequency]
          return (
            <article
              key={tier.name}
              className={cn(
                "relative flex min-w-0 flex-col gap-5 overflow-hidden rounded-2xl border p-5 shadow-sm sm:gap-7 sm:p-6",
                tier.highlighted
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card",
                tier.popular && "ring-2 ring-primary"
              )}
            >
              {tier.popular && (
                <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  Popular
                </span>
              )}
              <div className="min-w-0">
                <h3 className="text-lg font-semibold sm:text-xl">{tier.name}</h3>
                <p
                  className={cn(
                    "mt-1.5 text-sm sm:mt-2",
                    tier.highlighted ? "text-primary-foreground/75" : "text-muted-foreground"
                  )}
                >
                  {tier.description}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-3xl font-semibold sm:text-4xl">
                  {typeof price === "number" ? `$${price}` : price ?? "Contact us"}
                </p>
                {typeof price === "number" && (
                  <p
                    className={cn(
                      "mt-1 text-xs",
                      tier.highlighted ? "text-primary-foreground/75" : "text-muted-foreground"
                    )}
                  >
                    per month
                  </p>
                )}
              </div>
              <ul className="flex-1 space-y-2.5 sm:space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="min-w-0">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                size="lg"
                className="mt-auto w-full min-w-0 justify-center gap-2 px-3"
                variant={tier.highlighted ? "secondary" : "default"}
              >
                <span className="min-w-0 truncate">{tier.cta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export const PAYMENT_FREQUENCIES = ["monthly", "yearly"]
export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Starter",
    price: { monthly: "Free", yearly: "Free" },
    description: "For getting started",
    features: ["Core platform access", "Community support", "One workspace"],
    cta: "Get started",
  },
  {
    name: "Professional",
    price: { monthly: 29, yearly: 23 },
    description: "For growing teams",
    features: ["Everything in Starter", "Advanced analytics", "Priority support"],
    cta: "Choose Professional",
    popular: true,
  },
  {
    name: "Business",
    price: { monthly: 79, yearly: 63 },
    description: "For established businesses",
    features: ["Everything in Professional", "Team management", "Dedicated support"],
    cta: "Choose Business",
  },
  {
    name: "Enterprise",
    price: { monthly: "Custom", yearly: "Custom" },
    description: "For organizations at scale",
    features: ["Custom integrations", "Security controls", "Dedicated account team"],
    cta: "Contact sales",
    highlighted: true,
  },
]
