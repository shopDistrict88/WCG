# WCG Public Website Rebuild — Foundation (Prompt 01)

**Date:** 2026-08-04  
**Stage:** Corporate Foundation, Design System, Information Architecture, Homepage Direction

## Pre-Rebuild Audit Summary

### Framework
- **Vite 7 + React 19 + TypeScript** with React Router 7
- **Tailwind CSS 4** (CSS-first `@theme` tokens)
- **Framer Motion** for animations (retained; reduced on public site)
- **Supabase** for internal OS only — not used on public site

### Previous Public Site (preserved content, replaced structure)
| Route | Status |
|-------|--------|
| `/` | Rebuilt as corporate briefing homepage |
| `/about` | Redirects → `/company` |
| `/projects` | Redirects → `/ventures` |
| `/insights` | Redirects → `/journal` |
| `/apply`, `/careers`, `/contact` | Retained; styling inherits new light theme |
| LandingPage splash | **Removed** — blocked SEO and content access |

### What Was Preserved
- Web3Forms integration on Apply, Contact, Careers
- Internal OS at `/os/*` (unchanged, dark theme)
- Vercel SPA deployment config
- Founder voice and venture names from existing copy

### What Was Removed/Replaced
- Dark stone marketing theme → light institutional archive theme
- Generic hero ("We help you build your dream") → honest corporate briefing
- 5-venture portfolio → 15-venture structured registry with honest labels
- Inline page content arrays → `src/content/` structured data layer
- Landing page gate overlay

---

## Design System Decisions

### Theme: Active Institutional Archive
The public site uses a light corporate palette communicating headquarters, records, and documentation — not a dark startup aesthetic.

### Color
| Token | Value | Use |
|-------|-------|-----|
| `--color-paper` | `#fafaf8` | Primary background |
| `--color-paper-warm` | `#f5f2ed` | Section alternates |
| `--color-mineral` | `#e8e6e1` | Rules, borders |
| `--color-charcoal` | `#2a2a28` | Body text |
| `--color-ink` | `#1a1a18` | Headings |
| `--color-accent` | `#2d4a6f` | Archive Blue — single accent |

No gradients. No glass effects. Square corners by default.

### Typography
| Role | Font |
|------|------|
| Display / headings | Source Serif 4 |
| Body / UI | IBM Plex Sans |
| Metadata only | IBM Plex Mono |

### Grid & Spacing
- 12-column editorial grid
- Content max: 72rem
- Reading max: 42rem
- Spacing tokens: `--space-section`, `--space-block`, `--space-element`

### Motion
- Respects `prefers-reduced-motion`
- No splash screen, no scroll-jacking, no character animations
- Transitions: 150–400ms, ease-out

---

## Content Architecture

All public content lives in `src/content/`:

| File | Contents |
|------|----------|
| `types.ts` | TypeScript interfaces for ventures, capabilities, journal |
| `site.ts` | Company metadata, classification/status labels |
| `ventures.ts` | **15 ventures** with honest classifications |
| `company.ts` | Purpose, founder narrative, beliefs, operating model |
| `capabilities.ts` | 14 capabilities, current work, journal, archive, contact categories |
| `navigation.ts` | Primary nav, footer sections, directory departments |

### Venture Registry
Every venture from Prompt 01 is included with:
- Classification (flagship, active, internal, client, experimental, sub-brand)
- Status (active, in-development, research)
- WCG relationship (owned, internal-tool, client-partnership, etc.)
- Structured fields for future custom page layouts

**Update ventures:** Edit `src/content/ventures.ts` only.

---

## Site Architecture

| Route | Page |
|-------|------|
| `/` | Homepage (corporate briefing) |
| `/company` | Company story, purpose, founder, beliefs |
| `/ventures` | Venture directory with filters |
| `/ventures/:slug` | Venture record (foundation layout) |
| `/capabilities` | Capabilities index |
| `/current-work` | Active development log |
| `/journal` | Editorial contents page |
| `/archive` | Historical records |
| `/partnerships` | Partnership information |
| `/directory` | Company directory |
| `/hq` | Private HQ access → `/os/login` |
| `/contact`, `/apply`, `/careers` | Forms (legacy pages, light theme) |

---

## Components

WCG-specific primitives in `src/components/wcg/`:

- `SeoHead.tsx` — per-page title, meta, OG, canonical
- `ArchiveComponents.tsx` — PageHeader, RecordLabel, MetadataRow, Rule, PlaceholderMedia, VentureStatusBadge
- `VentureComponents.tsx` — VentureIndexRow, VentureFilterBar, EditorialBlock, BeliefItem, JournalPreviewRow, CurrentWorkRow

---

## SEO

- Global defaults in `index.html`
- Per-page metadata via `SeoHead` component
- Canonical URLs set dynamically
- **Not yet:** sitemap.xml, robots.txt, JSON-LD, OG images

---

## Accessibility Foundations

- Semantic HTML (`header`, `nav`, `main`, `article`, `section`, `footer`)
- Visible focus states (`.wcg-focus`)
- ARIA labels on mobile menu toggle
- `prefers-reduced-motion` respected
- Placeholder media uses `role="img"` and `aria-label`

---

## Next Stages (Not in Prompt 01)

- ~~Individual venture custom layouts (editorial, technical, cultural modes)~~ → **Prompt 02: venture record modes implemented**
- Full journal article pages
- Contact form category routing and styling update
- OG image assets and favicon
- Migrate Apply/Careers/Contact to WCG form primitives
- sitemap.xml and JSON-LD structured data
- Integrate real venture assets from `public/assets/ventures/` (see `docs/VENTURE-ASSET-INVENTORY.md`)

---

## Prompt 02 Additions (2026-08-04)

- All 15 ventures with full record content, identification codes (WCG-V001, etc.)
- Extended status labels (sampling, prototype, client-development, evolving, etc.)
- Public relationship labels (WCG Flagship Venture, WCG Client Partnership, etc.)
- Venture directory: Index, Editorial, By Status, By Industry, By Relationship views
- Standard venture record structure with 10+ sections per project
- Page modes: platform, fashion, cultural, product-concept, client-case-study, photography
- District88 deepest record (product areas, marketplace, seller tiers, social systems)
- Fashion, technology, and creative ecosystem sections on `/ventures`
- Asset inventory documented in `docs/VENTURE-ASSET-INVENTORY.md`
- Content lives in `src/content/ventures/all.ts` and `sharedContent.ts`

---

## File Reference

```
src/content/          — All structured content
src/components/wcg/   — Design system components
src/styles/global.css — Design tokens and utilities
src/pages/            — Page components
docs/REBUILD-FOUNDATION.md — This document
```
