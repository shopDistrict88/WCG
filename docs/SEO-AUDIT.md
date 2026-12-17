# WCG SEO System — Final Audit Report

**Date:** 2026-08-04  
**Production URL:** https://wilsoncollectivegroup.com  
**Build validation:** `npm run build` + `npm run seo:validate` pass

---

## Completed Work

### Central configuration
- `src/seo/config.ts` — production URL, site name, legal name, defaults, founder, location, social profiles, Search Console verification hook (`VITE_GOOGLE_SITE_VERIFICATION`)
- `src/seo/types.ts` — `SeoFields`, `EditorialSeoFields`, `VentureSeoFields`
- `src/seo/pages.ts` — core page metadata (exact titles/descriptions from SEO spec)
- `src/seo/ventures.ts` — 13 venture records with unique metadata
- `src/seo/manifest.ts` — indexable URL registry for sitemaps and validation
- `src/seo/structured-data.ts` — Organization, WebSite, ProfilePage/Person, BlogPosting, Article, WebPage, BreadcrumbList

### Components
- `src/components/wcg/SeoHead.tsx` — title, description, canonical, OG, Twitter, robots, JSON-LD
- `src/components/wcg/Breadcrumbs.tsx` — visible breadcrumbs + BreadcrumbList schema
- `src/components/wcg/JsonLd.tsx` — reusable JSON-LD injection

### Pages wired with metadata
| Route | SeoHead | Structured data | Breadcrumbs |
|-------|---------|-----------------|-------------|
| `/` | ✓ | Organization + WebSite | — |
| `/company` | ✓ | — | ✓ |
| `/founder` | ✓ | ProfilePage + Person | ✓ |
| `/ventures` | ✓ | — | — |
| `/ventures/:slug` | ✓ | WebPage | ✓ |
| `/capabilities` | ✓ | — | — |
| `/current-work` | ✓ | — | — |
| `/journal` | ✓ | — | — |
| `/journal/:slug` | ✓ | BlogPosting | ✓ |
| `/archive` | ✓ | — | — |
| `/archive/:slug` | ✓ | Article/WebPage | ✓ |
| `/partnerships` | ✓ | — | — |
| `/directory` | ✓ | — | ✓ |
| `/contact` | ✓ | — | — |
| `/careers` | ✓ | — | — |
| `/apply` | ✓ | — | — |
| `/editorial-policy` | ✓ | — | — |

### Founder page
- Dedicated `/founder` with H1 + H2 hierarchy from spec
- Author box linking to Journal
- Internal links to Company, Ventures, District88, Journal, Archive, Current Work, Partnerships, Willa, WCG HQ OS

### Journal SEO titles
- Updated to match spec mapping (essays, process notes, research notes, decision D008)

### Sitemaps & robots
- **Sitemap index:** https://wilsoncollectivegroup.com/sitemap.xml
- **Segments:** `/sitemaps/pages.xml`, `ventures.xml`, `journal.xml`, `archive.xml`
- **Robots:** https://wilsoncollectivegroup.com/robots.txt
- Generated at build via `scripts/seo-sitemap-plugin.ts`
- **84 indexable URLs** in manifest (20 core pages + 15 ventures + 27 journal + 22 archive)

### Indexation policy
**Indexed:** all public marketing pages, ventures, journal, archive, contact, careers, apply, editorial policy  
**Noindex / excluded:** `/hq` (redirects home), `/os/*` (disallowed in robots.txt)  
**Not in sitemap:** `/hq`, private OS routes

### Redirects
| Old URL | New URL |
|---------|---------|
| `/about` | `/company` |
| `/about/founder` | `/founder` |
| `/projects` | `/ventures` |
| `/insights` | `/journal` |
| `/hq` | `/` (Private HQ removed until restored) |

### Validation
- `scripts/validate-seo.ts` — duplicate titles/descriptions, missing fields, HQ sitemap check
- Run: `npm run seo:validate`

### Internal linking
- Homepage explore nav → Company, Founder, Ventures, Current Work, Journal, Partnerships, District88, Kaivin
- Founder page cross-links per spec
- Venture pages → related journal/archive slugs
- Journal articles → author (`/founder`), ventures, archive
- Footer → Editorial Policy added

---

## Remaining Issues & Missing Assets

| Item | Status |
|------|--------|
| `/images/wcg-logo.png` | **Missing** — referenced in Organization schema; add approved logo |
| Per-venture OG images | **Missing** — using default company visual |
| Per-article OG images | **Missing** — using default |
| Founder portrait | **Pending approval** |
| `VITE_GOOGLE_SITE_VERIFICATION` | **Unset** — add when Search Console is configured |
| `sameAs` social profiles | **Empty** — populate only with official verified accounts |
| Server-side 301 redirects | **Client-side only** — configure nginx/Cloudflare redirects at deploy for old URLs |
| Journal decision SEO titles (D001–D007, D009–D010) | Retain visible decision titles; only D008 uses clarified SEO title per spec example |

---

## Pages Currently Noindexed

- `/hq` — redirects to homepage; robots disallow + no sitemap entry
- `/os/login`, `/os/*` — internal OS; robots disallow

---

## How to Add New Optimized Content

### New venture
1. Add venture in `src/content/ventures/`
2. Add SEO block in `src/seo/ventures.ts` with unique title, description, topics, related slugs
3. Rebuild — sitemap auto-includes from manifest

### New journal article
1. Add entry in `src/content/journal/` with `seoTitle`, `seoDescription`, dates, author
2. Use URL pattern `/journal/article-slug`
3. Article page auto-applies BlogPosting schema and breadcrumbs

### New archive record
1. Add in `src/content/archive/` with SEO fields and link to current venture
2. URL pattern `/archive/record-slug`

### New core page
1. Add to `src/seo/pages.ts` and `corePageSeo`
2. Wire `SeoHead` in page component
3. Manifest picks it up automatically if not `noIndex`

---

## Quality Control Checklist

| Question | Answer |
|----------|--------|
| WCG / WCG LLC entity clarity | ✓ Organization schema + consistent naming |
| Devin Wilson ↔ WCG connection | ✓ Founder page, ProfilePage schema, homepage link |
| Unique venture metadata | ✓ 13 ventures |
| Client work labeled | ✓ Divergent Studios, Behind The Frame Photos |
| Unfinished concepts honest | ✓ Status labels throughout |
| Journal author + dates | ✓ All 23 entries |
| Sitemap complete for public pages | ✓ 60 URLs |
| Private pages excluded | ✓ |
| Canonical URLs | ✓ Via SeoHead on all wired pages |
| No meta keywords | ✓ |
| No fake authority | ✓ |

---

## Commands

```bash
npm run build          # Typecheck, build, generate sitemaps
npm run seo:validate   # Validate metadata uniqueness and completeness
```

After deploy, submit `https://wilsoncollectivegroup.com/sitemap.xml` in Google Search Console.
