export const overviewStats = [
  { label: "Active Automations", value: "3", delta: "+12.5%", hint: "2 running now · 1 scheduled" },
  { label: "Runs This Week", value: "1,284", delta: "+18.2%", hint: "vs 1,085 last week" },
  { label: "Leads Generated", value: "342", delta: "+24.8%", hint: "vs 274 last week" },
  { label: "Uptime", value: "99.9%", delta: "0.04%", hint: "All systems operational" },
] as const

export const activityFeed = [
  { title: "Lead Bot found 12 new leads", meta: "LinkedIn · Lead Qualification", time: "2m ago", color: "bg-violet-500" },
  { title: "Content Bot published post", meta: "Instagram · 10 AI hacks", time: "18m ago", color: "bg-fuchsia-500" },
  { title: "DM Bot replied to 8 DMs", meta: "Instagram · Auto-reply flow", time: "42m ago", color: "bg-blue-500" },
  { title: "Content Bot scheduled 5 posts", meta: "LinkedIn · Next 3 days", time: "1h ago", color: "bg-indigo-500" },
  { title: "Lead Bot exported 42 leads", meta: "Google Sheets · CRM Sync", time: "2h ago", color: "bg-purple-500" },
] as const

export const myAutomations = [
  { id: "lead-bot", name: "Lead Bot", description: "Lead generation & qualification", status: "active" as const, integrations: ["LinkedIn", "Instagram"], runs: 847, metricLabel: "Leads", metric: 128, lastRun: "2m ago" },
  { id: "content-bot", name: "Content Bot", description: "Content creation & publishing", status: "active" as const, integrations: ["Instagram", "LinkedIn"], runs: 217, metricLabel: "Posts", metric: 34, lastRun: "18m ago" },
  { id: "dm-bot", name: "DM Bot", description: "Auto DM & reply automation", status: "active" as const, integrations: ["Instagram", "WhatsApp"], runs: 220, metricLabel: "Replies", metric: 186, lastRun: "42m ago" },
]

export const automationCards = [
  { id: "lead-gen", name: "Lead Generation Bot", description: "Finds, enriches and scores new leads, then syncs them to your CRM.", status: "active" as const, integrations: ["LinkedIn", "HubSpot"], m1: { label: "LEADS", value: "342", hint: "↑ 18% this week" }, m2: { label: "RUNS", value: "1,284", hint: "in last 30 days" }, progress: 64, lastRun: "4 min ago" },
  { id: "dm-reply", name: "DM Auto-Reply Bot", description: "Instantly replies to DMs with AI, qualifies intent and routes hot leads.", status: "active" as const, integrations: ["Instagram", "WhatsApp"], m1: { label: "REPLIES", value: "856", hint: "↑ 12% this week" }, m2: { label: "RESPONSE RATE", value: "98%", hint: "↑ 2% vs last week" }, progress: 84, lastRun: "12 min ago" },
  { id: "content-poster", name: "Content Poster", description: "Creates and schedules Reels, carousels and captions in your brand voice.", status: "paused" as const, integrations: ["Instagram", "TikTok", "LinkedIn"], m1: { label: "POSTS", value: "45", hint: "total published" }, m2: { label: "LAST RUN", value: "2 days", hint: "paused by you" }, progress: 75, lastRun: "2 days ago" },
]

export const marketplaceBots = [
  { id: "1", name: "Lead Generation Bot", description: "Finds, enriches & scores leads from LinkedIn and Google — auto-pushes to your CRM.", price: 49, rating: 4.9, reviews: "2.3k", runs: "12k", badge: "BESTSELLER", owned: false, integrations: ["LinkedIn", "Google Sheets", "HubSpot"], category: "Lead Gen" },
  { id: "2", name: "DM Auto-Reply Bot", description: "Auto-replies to Instagram & TikTok DMs in your voice, 24/7.", price: 29, rating: 4.8, reviews: "1.8k", runs: "9.4k", owned: false, integrations: ["Instagram", "TikTok", "Slack"], category: "Social Media" },
  { id: "3", name: "Content Poster", description: "Plans, writes & posts content across socials on autopilot.", price: 39, rating: 4.7, reviews: "1.2k", runs: "8.1k", owned: false, integrations: ["Instagram", "Twitter", "LinkedIn"], category: "Content" },
  { id: "4", name: "Email Outreach", description: "Personalized cold email sequences that send, follow up & book meetings.", price: 59, rating: 4.9, reviews: "986", runs: "6.7k", owned: false, integrations: ["Gmail", "Outlook"], category: "Sales" },
  { id: "5", name: "Review Responder", description: "Replies to Google & Trustpilot reviews in your brand voice.", price: 19, rating: 4.6, reviews: "743", runs: "5.2k", owned: false, integrations: ["Google", "Trustpilot"], category: "Sales" },
  { id: "6", name: "AI Customer Support", description: "Resolves tickets instantly using your help center.", price: 79, rating: 5.0, reviews: "3.1k", runs: "21k", owned: true, integrations: ["Zendesk", "Intercom", "Notion"], category: "Sales" },
]

export const resultsRows = [
  { date: "May 12, 2025", time: "10:24 AM", automation: "Lead Gen Bot", contact: "Sarah Johnson", email: "sarah@bloom.co", type: "New Lead", status: "Qualified", value: "$250" },
  { date: "May 12, 2025", time: "09:41 AM", automation: "Lead Gen Bot", contact: "Marcus Thompson", email: "marcus@northpeak.io", type: "New Lead", status: "Contacted", value: "$180" },
  { date: "May 11, 2025", time: "04:18 PM", automation: "Outreach Sequence", contact: "Elena Rodriguez", email: "elena@studioara.com", type: "Reply", status: "Replied", value: "—" },
  { date: "May 11, 2025", time: "02:03 PM", automation: "Social Poster", contact: "James Carter", email: "james@launchlab.co", type: "Post Published", status: "Published", value: "$420" },
  { date: "May 10, 2025", time: "11:37 AM", automation: "DM Auto-Responder", contact: "Priya Patel", email: "priya@finlytic.com", type: "New Lead", status: "Qualified", value: "$310" },
  { date: "May 10, 2025", time: "09:15 AM", automation: "Lead Gen Bot", contact: "David Kim", email: "david@cloudlab.co", type: "Reply", status: "Sent", value: "$150" },
  { date: "May 09, 2025", time: "05:52 PM", automation: "Outreach Sequence", contact: "Aisha Bello", email: "aisha@studio.co", type: "New Lead", status: "Qualified", value: "$290" },
  { date: "May 09, 2025", time: "02:30 PM", automation: "Social Poster", contact: "Liam OConnor", email: "liam@oconnor.agency", type: "Post Published", status: "Published", value: "$95" },
]

export const chartData = [
  { day: "Wed", runs: 90, leads: 40 },
  { day: "Thu", runs: 140, leads: 55 },
  { day: "Fri", runs: 180, leads: 70 },
  { day: "Sat", runs: 220, leads: 85 },
  { day: "Sun", runs: 260, leads: 100 },
  { day: "Mon", runs: 320, leads: 120 },
  { day: "Tue", runs: 384, leads: 145 },
]
