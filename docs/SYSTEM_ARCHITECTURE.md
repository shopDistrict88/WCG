# WCG OS — Enterprise System Architecture

> Wilson Collective Group Internal Operating System. Notion + Linear + Stripe + Meta Ads + Slack-level capability.

## Operations Core (Runs Everything)

**Client → Order → Project → Tasks → Payment → Delivery — ALL LINKED**

| System | Route | Purpose |
|--------|-------|---------|
| **Command Center** | `/os/operations` | Real-time dashboard: revenue, active orders, overdue, alerts, team workload |
| **Clients (CRM)** | `/os/operations/clients` | Full profiles, status pipeline (Lead→VIP), LTV, notes, at-risk alerts |
| **Orders** | `/os/operations/orders` | Order types (service/physical/digital), status pipeline, task breakdown |
| **Invoicing** | `/os/operations/invoicing` | Invoice gen, payment tracking, deposits, recurring, Stripe-ready |
| **Fulfillment** | `/os/operations/fulfillment` | Services: tasks, files, revisions, approval. Products: inventory, shipping |
| **Client Portal** | `/portal` | Clients log in → orders, progress, messages, files, invoices |

**Service Templates (pre-built):** Website Build, Branding Package, Photoshoot — auto-creates tasks per order.

---

## 13 Core Systems (Enterprise Expansion)

| # | System | Route | Purpose |
|---|--------|-------|---------|
| 1 | **Idea Management** | `/os/systems/ideas` | Capture → validate → prioritize → fund → execute. VC-level pipeline. |
| 2 | **Creative Decisions** | `/os/systems/creative` | Remove random decisions. Brief builder, A/B testing, brand fit scoring. |
| 3 | **Brand Identity** | `/os/systems/brand-identity` | DNA profiles, voice, color system, logo versioning, rulebooks. |
| 4 | **Risk & Culture** | `/os/systems/risk` | Risk dashboard, cancel-risk analyzer, crisis playbooks, legal checklists. |
| 5 | **Product Intelligence** | `/os/systems/products` | SKU analytics, demand forecasting, profitability, drop performance. |
| 6 | **Quality & Ethics** | `/os/systems/quality` | QA checklists, vendor ratings, ethical sourcing, compliance. |
| 7 | **Education & Playbooks** | `/os/systems/academy` | Internal academy, SOPs, certification, onboarding, AI-trained assistant. |
| 8 | **Services Marketplace** | `/os/systems/services` | Service listings, client portal, proposals, order management. |
| 9 | **Inspiration** | `/os/systems/inspiration` | Moodboards, trend tracking, save anything, remix tool, AI idea gen. |
| 10 | **Notes** | `/os/systems/notes` | Rich notes, smart tags, search everything, AI summaries, meeting→tasks. |
| 11 | **Collaboration Hub** | `/os/systems/hub` | Chat by project/brand/role, threaded, decision logs, message→task. |
| 12 | **Media Vault** | `/os/systems/vault` | Unlimited storage, AI tagging, version control, usage rights. |
| 13 | **Settings** | `/os/systems/settings` | RBAC, integrations, 2FA, white-label, data backups. (Admin only) |

## Database Schema (Supabase)

**Operations Core:** Run `supabase/schema-operations-core.sql` for:
- `clients`, `client_notes`, `client_attachments`
- `orders`, `order_tasks`, `order_notes`, `order_attachments`
- `invoices`, `order_deliverables`, `inventory_items`, `shipments`
- `client_messages`, `service_templates`

**Enterprise Systems:** Run `supabase/schema-expansion.sql` after the base schema to add:

- `ideas_v2` — Full idea lifecycle, scoring, ROI, validation
- `creative_briefs`, `creative_concepts` — Brief builder, A/B variants
- `brand_dna` — Mission, voice, colors, typography, logo versions
- `risks`, `crisis_playbooks` — Risk tracking, playbook steps
- `products` — SKU, lifecycle, demand, profitability
- `quality_checklists`, `quality_issues`, `vendors` — QA, ethics
- `academy_courses`, `sops` — Training, playbooks
- `services` — Service marketplace
- `notes` — Rich notes with links to projects/ideas/brands
- `inspiration_items`, `moodboards` — Inspiration feed
- RLS enabled on all new tables

## Tech Stack

- **Frontend:** React 19, Vite 7, Tailwind 4, Framer Motion
- **State:** DataContext + Supabase (with localStorage fallback)
- **Auth:** Custom (sessionStorage + credentials). Sign-in only.
- **Routing:** React Router 7

## Role Permissions (Extended)

| Role | New System Access |
|------|-------------------|
| Admin | All (incl. Settings) |
| Manager | All systems except Settings |
| Developer | products, notes, hub |
| Designer | creative-decisions, brand-identity, inspiration, notes, hub |
| Moderator | risk, notes, hub |
| Contributor | inspiration, notes, hub |

## UI/UX Conventions

- **Dark theme:** `#0a0a0f`, `#0d0d14`
- **SystemShell:** Reusable dashboard shell (icon, title, subtitle, stats, actions)
- **Cards:** `bg-white/[0.02] border border-white/[0.06] rounded-xl`
- **Modular, data-dense, premium feel**

## Next Steps (Phased Build)

1. **Phase 1:** Wire Idea Management + Brand Identity to Supabase (CRUD)
2. **Phase 2:** Creative Decisions (brief builder), Risk System (risk logging)
3. **Phase 3:** Product Intelligence, Quality, Notes (localStorage-first)
4. **Phase 4:** Collaboration Hub (enhance Messages), Services Marketplace
5. **Phase 5:** Academy, Inspiration, Media Vault enhancements
6. **Phase 6:** Settings RBAC UI, integrations, 2FA

## File Structure

```
src/os/
├── components/
│   └── SystemShell.tsx      # Reusable system dashboard shell
├── pages/
│   └── systems/             # 13 enterprise system pages
│       ├── IdeaManagement.tsx
│       ├── CreativeDecisions.tsx
│       ├── BrandIdentity.tsx
│       ├── RiskSystem.tsx
│       ├── ProductIntelligence.tsx
│       ├── QualityEthics.tsx
│       ├── EducationPlaybooks.tsx
│       ├── ServicesMarketplace.tsx
│       ├── Inspiration.tsx
│       ├── Notes.tsx
│       ├── CollaborationHub.tsx
│       ├── MediaVault.tsx
│       └── Settings.tsx
│   └── operations/          # Operations Core
│       ├── CommandCenter.tsx
│       ├── Clients.tsx
│       ├── Orders.tsx
│       ├── Invoicing.tsx
│       └── Fulfillment.tsx
│   └── portal/
│       └── ClientPortal.tsx
├── store/
│   └── OperationsContext.tsx
├── supabase/
└── types.ts
```
