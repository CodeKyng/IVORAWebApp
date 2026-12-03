# IVORA Web App

Marketing and product experience for **IVORA** — custom business automation systems powered by AI.

IVORA helps teams connect the tools they already use, automate repetitive work, and run operations from a single intelligent workflow layer. This repo is the Vite frontend that presents that story: hero, product capabilities, social proof, and FAQ.

**Related:** the cinematic marketing site lives in [CodeKyng/IVORA](https://github.com/CodeKyng/IVORA) (Next.js) and ships at [ivora-code-kyng.vercel.app](https://ivora-code-kyng.vercel.app).

---

## What IVORA does

IVORA builds and delivers **automation systems** for businesses — not generic chatbots, but end-to-end workflows that sit on top of real tools and data.

| Layer | Role |
|--------|------|
| **Connected sources** | Apps, documents, and business data |
| **Business context** | Knowledge, memory, and user context |
| **AI intelligence** | Reasoning, analysis, and decisions |
| **Workflow automation** | Triggers, actions, and processes |
| **Business outcomes** | Reports, insights, and results |

Typical outcomes clients care about:

- **Real-time collaboration** — shared updates and change tracking without tool-hopping  
- **Auto-generated reports** — structured output from live data  
- **Integrations hub** — Sheets, Drive, Docs, CRMs, and similar tools in one system  
- **Predictive insights** — forecasts and signals teams can act on  

Go-to-market on the main site follows a clear path: discover → design → improve, and for purchase: choose → pay → onboard → build → deliver, with a product catalog and order flow.

---

## What this WebApp is

A **Vite + React** product/marketing page that showcases IVORA’s positioning with interactive UI, not a full backend product console.

### Sections in the app

1. **Hero** (`src/components/hero.tsx`)  
   Headline, CTAs, trust metrics, and an interactive five-layer stack. Hover (or tap) expands the core into workflow layers with side cards for Connected Sources, Business Context, AI Intelligence, Workflow Automation, and Business Outcomes. Light/dark theme toggle.

2. **Features** (`src/components/ui/ink-orbit-features.tsx`)  
   Bento of live diagrams: collaboration → hub → reports, integrations sync, and a scrubbable forecast chart. Brand chip uses **IVORA**.

3. **Logo / social slider** (`src/components/ui/Slider.tsx`)  
   Infinite logo strip for partner/tool presence.

4. **FAQ** (`src/components/faq.tsx`)  
   Accordion FAQ with bubble-style Q&A (placeholder copy today — swap for real IVORA FAQs).

Entry point: `src/App.tsx` composes these sections and owns dark-mode state shared with Hero, Features, and FAQ.

---

## Stack

| Piece | Choice |
|--------|--------|
| Build | Vite 8 |
| UI | React 19 + TypeScript |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui (`src/components/ui/`) |
| Motion | `motion` (Framer Motion successor) |
| Icons | lucide-react |
| Fonts | Inter (hero/FAQ), Geist variable available |

Path alias: `@/*` → `src/*`.

---

## Getting started

```bash
npm install
npm run dev
```

```bash
npm run build   # production build
npm run preview # preview production build
```

Add more shadcn components:

```bash
npx shadcn@latest add card dialog input
```

Brand mark: place assets under `public/` (e.g. `public/logo.png`, already referenced by the hero).

---

## Project layout (high level)

```
src/
  App.tsx                 # page composition + dark mode
  components/
    hero.tsx              # IVORA hero + interactive layer stack
    faq.tsx               # FAQ accordion
    ui/
      ink-orbit-features.tsx
      Slider.tsx
      button.tsx
      bubble.tsx
      ...
  lib/utils.ts            # cn() helper
  index.css
```

---

## Roadmap notes

- Replace FAQ sample questions with real IVORA product/ops FAQs  
- Wire CTAs (Start Free, Get Started, order flow) to real destinations  
- Align copy and catalog with the main IVORA site (automations, packages, delivery)  
- Optional: restore full motion-heavy monolith hero from internal packages if needed  

---

Built for **IVORA** — automate the work that should not still be manual.
