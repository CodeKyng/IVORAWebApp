import { Link, Outlet, useLocation } from "react-router-dom"
import { useEffect } from "react"
import { ArrowUpRight, Bot, Cable, SlidersHorizontal } from "lucide-react"
import { Card } from "@/components/ui/card"
import { LandingNav } from "@/components/hero"
import { LandingFooter } from "@/components/landing-footer"
import { useTheme } from "@/contexts/theme-context"
import { catalogProducts } from "@/data/catalog"

const pages = ["Product", "Solutions", "Resources"]
const tile = "rounded-3xl border-border bg-card p-6 sm:p-8"
const action = "inline-flex items-center gap-1 text-sm font-semibold text-violet-700 dark:text-violet-300 hover:underline"

export function PublicLayout() {
  const { darkMode, toggleTheme } = useTheme()
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const title = pages.find(page => "/" + page.toLowerCase() === pathname)
    const previous = document.title
    document.title = (title ?? "Explore") + " | IVORA"
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
    return () => { document.title = previous }
  }, [pathname, hash])
  return <div className="min-h-screen w-full min-w-0 overflow-x-hidden">
    <LandingNav darkMode={darkMode} onToggleDarkMode={() => void toggleTheme()} />
    <div className="public-surface" data-theme={darkMode ? "dark" : "light"}>
      <main className="mx-auto w-full max-w-[1280px] px-[1.15rem] pb-16 pt-[5.5rem] min-[901px]:px-6 min-[901px]:pt-[7.5rem]"><Outlet /></main>
    </div>
    <LandingFooter />
  </div>
}

function Intro({ title, description }: { title: string; description: string }) {
  return <header className="max-w-3xl py-12 sm:py-20"><h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</p></header>
}

export function ProductPage() {
  return <><Intro title="Your automation workspace" description="Choose a workflow, connect the tools it needs, and set the rules for how it runs." />
    <div className="grid gap-4 md:grid-cols-2">
      <Card className={tile + " md:row-span-2 bg-gradient-to-br from-violet-100 to-card dark:from-violet-950"}>
        <Bot className="size-8 text-violet-600" /><h2 className="text-2xl font-semibold">Automation marketplace</h2>
        <p className="text-muted-foreground">Explore workflows for everyday operations, from filtering email alerts to following up with leads.</p>
        <ul className="divide-y divide-border">{catalogProducts.slice(0,3).map(p => <li key={p.productId} className="flex justify-between gap-3 py-3"><span>{p.name}</span><span className="text-sm text-muted-foreground">{p.category}</span></li>)}</ul>
        <Link className={action} to="/solutions">Explore all use cases <ArrowUpRight size={16}/></Link>
      </Card>
      <Card className={tile}><Cable /><h2 className="text-xl font-semibold">Connect your tools</h2><p>Each automation lists the accounts it needs, so you can check compatibility before configuring it.</p></Card>
      <Card className={tile}><SlidersHorizontal /><h2 className="text-xl font-semibold">Choose what triggers a run</h2><p>For Gmail alerts, select the inbox labels and keywords to watch, then choose the Slack channel that receives the message.</p></Card>
    </div></>
}

export function SolutionsPage() {
  return <><Intro title="Find a workflow for your team" description="Browse IVORA’s catalog by the work you want to automate and the tools your team already uses." />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{catalogProducts.map(p => <Card key={p.productId} className={tile}>
      <p className="text-sm font-medium text-violet-700 dark:text-violet-300">{p.category}</p>
      <h2 className="text-xl font-semibold">{p.name}</h2><p className="text-muted-foreground">{p.description}</p>
      <p className="mt-auto border-t border-border pt-4 text-sm">{p.integrations.join(" · ")}</p>
    </Card>)}</div><Link className={action + " mt-8"} to="/#pricing">Compare workspace plans <ArrowUpRight size={16}/></Link></>
}

const guides = [
  ["Choose your first workflow", "Start with one repeated task. Write down the event that starts it, the information it needs, and where the result should go. Compare that list with the workflows on the Solutions page.", "/solutions", "Browse solutions"],
  ["Prepare your tool connections", "Check the integrations listed for your automation. For a Gmail-to-Slack alert, choose a mailbox label and destination channel, then confirm that you have access to both accounts.", "/product", "Explore the product"],
  ["Refer a client", "Sign in and open Referrals in the dashboard. Share your personal signup link before your client creates an account. The referral page shows your 10% commission on confirmed automation purchases.", "/dashboard/referrals", "Open referrals"],
]

export function ResourcesPage() {
  return <><Intro title="Guides for getting started" description="Plan your first automation, prepare the accounts it needs, or find your client referral link." />
    <div className="grid items-start gap-4 md:grid-cols-[2fr_1fr]">
      <Card className={tile}><h2 className="text-xl font-semibold">Workspace guides</h2>{guides.map(([title,body,to,label]) => <details key={title} className="border-t border-border pt-4">
        <summary className="cursor-pointer font-medium">{title}</summary><p className="my-4 leading-relaxed text-muted-foreground">{body}</p><Link className={action} to={to}>{label}<ArrowUpRight size={16}/></Link>
      </details>)}</Card>
      <Card className={tile}><h2 className="text-xl font-semibold">Talk to IVORA</h2><p className="text-muted-foreground">Tell us which tools you use and what you want to automate.</p><a className={action} href="mailto:hello@ivora.com">Email the team <ArrowUpRight size={16}/></a></Card>
    </div></>
}
