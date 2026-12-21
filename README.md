# IVORA Web App

Marketing and product experience for **IVORA** — custom business automation systems powered by AI.

IVORA helps teams connect the tools they already use, automate repetitive work, and run operations from a single intelligent workflow layer. This repo is the Vite frontend that presents that story: hero, product capabilities, social proof, and FAQ.

**Related:** the cinematic marketing site lives in [CodeKyng/IVORA](https://github.com/CodeKyng/IVORA) (Next.js) and ships at [ivora-code-kyng.vercel.app](https://ivora-code-kyng.vercel.app).

---

## What this WebApp is

A **Vite + React** product console and marketing surface for IVORA automations.

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

Set Firebase env vars from `.env.example` (`VITE_FIREBASE_*`).

---

## Automation platform (Option A)

Catalog automations use **one shared n8n workflow per product**. Each user stores their own config + OAuth connections; credentials are injected at runtime.

| Area | Location |
|------|----------|
| Types | `src/types/automation.ts` |
| Catalog | `src/data/catalog.ts` |
| n8n webhooks | `src/lib/n8n.ts` |
| Connections service | `src/lib/services/connections.ts` |
| Automations service | `src/lib/services/automations.ts` |
| Hooks | `src/hooks/useConnections.ts`, `useUserAutomations.ts` |
| Activate UI | `src/components/automations/` |
| Firestore rules example | `firestore.rules.example` |

**Firestore**

- `users/{uid}/connections/{gmail|slack}` — connection status (tokens via backend in production)
- `userAutomations/{uid}_{productId}` — activation, config, stats, shared `workflowId`

**Live n8n webhooks**

| Product | Webhook |
|---------|---------|
| AI Customer Support (`ivora-support`) | `https://kyngcode.app.n8n.cloud/webhook/ivora-support` |

Activation and Help → Contact support POST JSON to this URL (`src/lib/n8n.ts`).

**Still required for production**

1. Real Gmail / Slack OAuth via Cloud Functions (do not store tokens from the browser)
2. Encrypt tokens (KMS / Secret Manager)
3. Deploy `firestore.rules.example` (adjust for admin writes)
4. Additional catalog products as their n8n webhooks go live

Dev **Connect** buttons mark a provider active so you can exercise Activate → Configure → My Automations without live OAuth.

---

Built for **IVORA** — automate the work that should not still be manual.
