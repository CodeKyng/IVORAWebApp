import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react"
import { Check, Star } from "lucide-react"
import { motion, useSpring } from "motion/react"
import { cn } from "@/lib/utils"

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
  theme?: "light" | "dark"
}

type PointerPosition = { x: number | null; y: number | null }

export function PricingSection({ title, subtitle, tiers, frequencies, theme = "light" }: PricingSectionProps) {
  const [selectedFrequency, setSelectedFrequency] = useState(frequencies[0] ?? "monthly")
  const [pointer, setPointer] = useState<PointerPosition>({ x: null, y: null })
  const containerRef = useRef<HTMLDivElement>(null)

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") setPointer({ x: event.clientX, y: event.clientY })
  }

  return (
    <section
      ref={containerRef}
      id="pricing"
      data-theme={theme}
      className="ivora-pricing w-full scroll-mt-[4.5rem]"
      style={{
        "--pointer-x": pointer.x === null ? "50%" : `${pointer.x - (containerRef.current?.getBoundingClientRect().left ?? 0)}px`,
        "--pointer-y": pointer.y === null ? "50%" : `${pointer.y - (containerRef.current?.getBoundingClientRect().top ?? 0)}px`,
      } as CSSProperties}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer({ x: null, y: null })}
    >
      <style>{PRICING_CSS}</style>
      <InteractiveStarfield pointer={pointer} containerRef={containerRef} />
      <div className="ivora-pricing-content mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20">
        <div className="mx-auto mb-8 max-w-3xl space-y-4 text-center sm:mb-10">
          <h2 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
          <p className="text-balance text-base text-muted-foreground sm:text-lg">{subtitle}</p>
        </div>
        <PricingToggle frequencies={frequencies} selected={selectedFrequency} onChange={setSelectedFrequency} />
        <div className="mt-10 grid grid-cols-1 auto-rows-fr items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:mt-12 sm:gap-5">
          {tiers.map((tier, index) => (
            <PricingCard key={tier.name} tier={tier} index={index} selectedFrequency={selectedFrequency} />
          ))}
        </div>
      </div>
    </section>
  )
}

function InteractiveStarfield({ pointer, containerRef }: { pointer: PointerPosition; containerRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div className="ivora-pricing-stars" aria-hidden="true">
      {Array.from({ length: 54 }, (_, index) => (
        <StarPoint key={index} index={index} pointer={pointer} containerRef={containerRef} />
      ))}
    </div>
  )
}

function StarPoint({ index, pointer, containerRef }: { index: number; pointer: PointerPosition; containerRef: RefObject<HTMLDivElement | null> }) {
  const left = (index * 67.7 + 9) % 100
  const top = (index * 39.1 + 13) % 100
  const size = 1 + (index % 3) * 0.55
  const springX = useSpring(0, { stiffness: 100, damping: 15, mass: 0.1 })
  const springY = useSpring(0, { stiffness: 100, damping: 15, mass: 0.1 })

  useEffect(() => {
    const container = containerRef.current
    if (!container || pointer.x === null || pointer.y === null) {
      springX.set(0)
      springY.set(0)
      return
    }
    const rect = container.getBoundingClientRect()
    const starX = rect.left + (left / 100) * rect.width
    const starY = rect.top + (top / 100) * rect.height
    const deltaX = pointer.x - starX
    const deltaY = pointer.y - starY
    const distance = Math.hypot(deltaX, deltaY)
    if (distance < 420) {
      const force = 1 - distance / 420
      springX.set(deltaX * force * 0.22)
      springY.set(deltaY * force * 0.22)
    } else {
      springX.set(0)
      springY.set(0)
    }
  }, [containerRef, left, pointer, springX, springY, top])

  return (
    <motion.span
      className="ivora-pricing-star"
      style={{ top: `${top}%`, left: `${left}%`, width: size, height: size, x: springX, y: springY }}
      animate={{ opacity: [0.2, 0.85, 0.2] }}
      transition={{ duration: 2.5 + (index % 5) * 0.5, repeat: Infinity, delay: (index % 7) * 0.3 }}
    />
  )
}

function PricingToggle({ frequencies, selected, onChange }: { frequencies: string[]; selected: string; onChange: (frequency: string) => void }) {
  const [celebrate, setCelebrate] = useState(0)
  const yearly = frequencies[1] ?? "yearly"

  function select(frequency: string) {
    if (frequency === selected) return
    onChange(frequency)
    if (frequency === yearly) setCelebrate((count) => count + 1)
  }

  return (
    <div className="flex justify-center">
      <div className="ivora-pricing-toggle relative flex w-fit items-center rounded-full bg-muted p-1" role="group" aria-label="Billing frequency">
        {frequencies.map((frequency) => {
          const active = selected === frequency
          return (
            <button
              key={frequency}
              type="button"
              aria-pressed={active}
              onClick={() => select(frequency)}
              className={cn("relative z-10 min-h-10 rounded-full px-4 text-sm font-medium capitalize transition-colors sm:px-6", active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              {frequency}
              {frequency === yearly && <span className={cn("hidden sm:inline", active ? "text-primary-foreground/80" : "")}> (Save 20%)</span>}
              {active && <motion.span layoutId="ivora-pricing-toggle-pill" className="absolute inset-0 -z-10 rounded-full bg-primary" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
            </button>
          )
        })}
        {celebrate > 0 && (
          <span key={celebrate} className="ivora-pricing-confetti" aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => <i key={index} style={{ "--confetti-index": index } as CSSProperties} />)}
          </span>
        )}
      </div>
    </div>
  )
}

function PricingCard({ tier, index, selectedFrequency }: { tier: PricingTier; index: number; selectedFrequency: string }) {
  const [pressed, setPressed] = useState(false)
  const price = tier.price[selectedFrequency]

  const href = tier.name.toLowerCase() === "enterprise"
    ? "mailto:hello@ivora.com?subject=IVORA%20Enterprise%20Pricing"
    : "/signup"

  return (
    <motion.article
      data-pressed={pressed || undefined}
      onPointerDown={event => { if (event.button === 0) setPressed(true) }}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      initial={{ y: 36, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, type: "spring", stiffness: 100, damping: 20, delay: index * 0.1 }}
      className={cn("ivora-pricing-card relative flex h-full min-h-full flex-col rounded-2xl p-4 backdrop-blur-sm sm:p-5", tier.popular ? "is-popular" : "", tier.highlighted ? "is-highlighted" : "")}
    >
      {tier.popular && (
        <div className="ivora-pricing-popular absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground">
          <Star className="size-4 fill-current" aria-hidden="true" /> Most Popular
        </div>
      )}
      <div className="flex flex-1 flex-col text-center">
        <h3 className="text-xl font-semibold">{tier.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
        <div className="mt-6 flex items-baseline justify-center gap-1">
          <span className="text-4xl font-bold tracking-tight sm:text-5xl">
            {typeof price === "number" ? `$${price}` : price ?? "Contact us"}
          </span>
          {typeof price === "number" && <span className="text-sm font-semibold text-muted-foreground">/mo</span>}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {typeof price === "number" && selectedFrequency === "yearly"
            ? `Billed $${price * 12} per year`
            : typeof price === "number"
              ? "Billed monthly"
              : price === "Free"
                ? "No charge"
                : "Custom quote"}
        </p>
        <ul className="mt-7 space-y-3 text-left text-sm leading-6 text-muted-foreground">
          {tier.features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <Check className="mt-0.5 size-5 flex-none text-primary" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <a href={href} className={cn("mt-auto block w-full rounded-lg px-4 py-3 text-center text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", tier.popular || tier.highlighted ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border bg-background/70 text-foreground hover:bg-accent hover:text-accent-foreground")}>
          {tier.cta}
        </a>
      </div>
    </motion.article>
  )
}

export const PAYMENT_FREQUENCIES = ["monthly", "yearly"]
export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Starter",
    price: { monthly: "Free", yearly: "Free" },
    description: "A no-cost way to explore IVORA in one workspace.",
    features: ["Core platform access", "One workspace", "Community support"],
    cta: "Get started",
  },
  {
    name: "Professional",
    price: { monthly: 29, yearly: 23 },
    description: "Advanced reporting and priority help for a growing team.",
    features: ["Everything in Starter", "Advanced analytics", "Priority support"],
    cta: "Choose Professional",
    popular: true,
  },
  {
    name: "Business",
    price: { monthly: 79, yearly: 63 },
    description: "Team management and dedicated support for shared workflows.",
    features: ["Everything in Professional", "Team management", "Dedicated support"],
    cta: "Choose Business",
  },
  {
    name: "Enterprise",
    price: { monthly: "Custom", yearly: "Custom" },
    description: "Tailored integrations and controls for larger organizations.",
    features: ["Everything in Business", "Custom integrations", "Security controls", "Dedicated account team"],
    cta: "Contact sales",
    highlighted: true,
  },
]

const PRICING_CSS = `
.ivora-pricing{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(135deg,#f7f6ff 0%,#f7f6ff 54%,#ece9ff 54%,#ece9ff 100%);color:var(--foreground)}
.ivora-pricing::before{position:absolute;inset:0;z-index:-1;background:radial-gradient(520px circle at var(--pointer-x,50%) var(--pointer-y,50%),rgba(84,36,245,.12),transparent 70%);content:"";pointer-events:none}
.ivora-pricing[data-theme="dark"]{background:linear-gradient(135deg,#0c0b20 0%,#0c0b20 54%,#171337 54%,#171337 100%)}
.ivora-pricing[data-theme="dark"]::before{background:radial-gradient(520px circle at var(--pointer-x,50%) var(--pointer-y,50%),rgba(112,71,255,.2),transparent 70%)}
.ivora-pricing-content{position:relative;z-index:1}
.ivora-pricing-stars{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.ivora-pricing-star{position:absolute;border-radius:999px;background:currentColor;color:var(--primary);box-shadow:0 0 8px color-mix(in srgb,var(--primary) 60%,transparent)}
.ivora-pricing-card{min-width:0;border:1px solid var(--border);background:color-mix(in srgb,var(--card) 76%,transparent);color:var(--foreground);box-shadow:0 12px 36px -28px rgba(17,16,57,.4)}
.ivora-pricing-card.is-popular{border:2px solid var(--primary);box-shadow:0 18px 55px -32px color-mix(in srgb,var(--primary) 62%,transparent)}
.ivora-pricing-card.is-highlighted{background:linear-gradient(150deg,color-mix(in srgb,var(--primary) 13%,var(--card)),var(--card))}
.ivora-pricing[data-theme="dark"] .ivora-pricing-card{background:color-mix(in srgb,#15132f 82%,transparent);border-color:#393354}
.ivora-pricing[data-theme="dark"] .ivora-pricing-card.is-popular{border-color:#9b80ff}
.ivora-pricing[data-theme="dark"] .ivora-pricing-card.is-highlighted{background:linear-gradient(150deg,#30225d,#17152f)}
.ivora-pricing-confetti{position:absolute;inset:50% auto auto 50%;pointer-events:none}
.ivora-pricing-confetti i{position:absolute;left:0;top:0;width:5px;height:8px;border-radius:1px;background:hsl(calc(var(--confetti-index)*30) 85% 62%);animation:pricing-confetti .75s ease-out both;transform:rotate(calc(var(--confetti-index)*30deg)) translateY(-7px);}
@keyframes pricing-confetti{to{opacity:0;transform:rotate(calc(var(--confetti-index)*30deg)) translateY(-45px)}}
.ivora-pricing-card{transition:translate .18s ease,scale .12s ease,box-shadow .18s ease}
.ivora-pricing-card a::after{content:"";position:absolute;inset:0;border-radius:1rem}
@media(hover:hover){.ivora-pricing .ivora-pricing-card:hover{translate:0 -5px;box-shadow:0 16px 38px -18px color-mix(in srgb,var(--primary) 60%,transparent)}}
.ivora-pricing .ivora-pricing-card:is(:active,[data-pressed]){scale:.98;translate:0 0;transition-duration:0s}
.ivora-pricing-card:focus-within{outline:2px solid var(--primary);outline-offset:3px}
@media(prefers-reduced-motion:reduce){.ivora-pricing .ivora-pricing-card:is(:hover,:active,[data-pressed]){translate:none;scale:none}.ivora-pricing-card{transition:none}}
@media(max-width:639px){.ivora-pricing-card.is-popular{margin-top:10px}}
@media(prefers-reduced-motion:reduce){.ivora-pricing-confetti i{animation:none}.ivora-pricing-star{display:none}}
`;
