# SEO Implementation Report — Wilson Collective Group

**Date:** 2026-09-04  
**Production origin:** `https://wilsoncollectivegroup.com`  
**Stack:** Vite 7 + React 19 + React Router 7 (SPA) on Vercel  

---

## Executive summary

This pass completes a durable SEO and discoverability foundation for the official WCG site without redesigning the visual system.

Implemented:

- Central typed SEO config (`src/seo/config.ts`) with production origin, entity facts, safe env hooks, and preview noindex behavior
- Unique titles/descriptions for all core pages, 15 ventures, 27 journal entries, and 22 archive records
- Content-driven XML sitemaps (84 indexable URLs), production `robots.txt`, journal RSS (`/feed.xml`), and `site.webmanifest`
- Build-time HTML shells for public routes so crawlers and social scrapers receive title, description, canonical, Open Graph, Twitter tags, H1, summary, links, and JSON-LD without relying only on client `useEffect`
- Organization / WebSite / AboutPage / ContactPage / ProfilePage / CollectionPage / BlogPosting / BreadcrumbList structured data
- HTTP 301 redirects for legacy public URLs via `vercel.json` and `public/_redirects`
- Skip link, portal/HQ/OS noindex controls, optional GA4 (env-gated), Search Console verification hook
- `npm run seo:validate` uniqueness and artifact checks

Intentionally preserved: entry experience, layout, motion, venture/journal/archive voice, and OS functionality.

---

## Framework / rendering findings

| Topic | Finding |
|-------|---------|
| Rendering | Client-rendered SPA; no full React SSR |
| SEO HTML | Post-build shells written to `dist/<route>/index.html` with real meta + crawler-visible body; React replaces `#root` on hydrate |
| Deploy | Vercel (`vercel.json`); Netlify-style `public/_redirects` also present |
| Hostname | Hardcoded production origin with optional `VITE_SITE_URL`; localhost / `*.vercel.app` never emitted as canonical in production artifacts |
| Trailing slash | Paths are slash-free (e.g. `/home`); shells live at `…/home/index.html` |

**Limitation:** Unknown paths still fall through Vercel’s SPA rewrite to `index.html` (HTTP 200). Client `NotFoundPage` renders for unmatched routes inside Layout, but a true HTTP 404 status for arbitrary missing URLs requires edge middleware and is documented as a remaining ops task.

---

## Final route matrix (indexable public)

| Route | Page type | Search purpose | Index? | Canonical | Schema (primary) | Social image |
|-------|-----------|----------------|--------|-----------|------------------|--------------|
| `/` | Landing / entry | Soft entry | **no** | `/` | — | default |
| `/home` | Home | Entity + model | yes | `/home` | Organization, WebSite, WebPage | default |
| `/company` | About | Org identity | yes | `/company` | AboutPage | default |
| `/founder` | Founder | Devin Wilson entity | yes | `/founder` | ProfilePage + Person | default |
| `/ventures` | Collection | Portfolio discovery | yes | `/ventures` | CollectionPage + ItemList | default |
| `/ventures/:slug` | Venture record | Named project | yes | `/ventures/:slug` | WebPage + CreativeWork | default |
| `/capabilities` | Capabilities | Brand/web/launch support | yes | `/capabilities` | WebPage | default |
| `/current-work` | Status | What is building now | yes | `/current-work` | WebPage | default |
| `/journal` | Journal index | Build notes authority | yes | `/journal` | CollectionPage | default |
| `/journal/:slug` | Article | Specific note | yes | `/journal/:slug` | BlogPosting | default |
| `/archive` | Archive index | Earlier work | yes | `/archive` | CollectionPage | default |
| `/archive/:slug` | Archive record | Concept history | yes | `/archive/:slug` | Article/WebPage | default |
| `/industries` | Industries | Category map | yes | `/industries` | WebPage | default |
| `/living` (+ studio/work/vision/contact) | Division | Housing division | yes | matching path | WebPage | default |
| `/partnerships` | Conversion | Work with WCG | yes | `/partnerships` | WebPage | default |
| `/apply` | Apply | Qualified inquiry | yes | `/apply` | WebPage | default |
| `/contact` | Contact | Branded contact | yes | `/contact` | ContactPage | default |
| `/directory` | Directory | Navigation hub | yes | `/directory` | WebPage | default |
| `/careers` | Careers | Employment | yes | `/careers` | WebPage | default |
| `/editorial-policy` | Policy | Trust | yes | `/editorial-policy` | WebPage | default |
| `/hq`, `/portal`, `/os/*` | Private / utility | — | **no** | n/a | — | — |
| `*` (client) | 404 UI | — | **no** | — | — | — |

**Titles (selected approved):**

- Home: `Wilson Collective Group | Independent Venture Studio`
- Company: `About WCG | What We Build and Why`
- Ventures: `Ventures & Projects | Wilson Collective Group`
- Journal: `WCG Journal | Ideas, Decisions and Build Notes`
- Archive: `WCG Archive | Concepts, Research and Earlier Work`
- Contact: `Contact Wilson Collective Group | Raleigh, NC`
- Founder: `Devin Wilson | Founder of Wilson Collective Group`
- District88 / Willa / Offstage Office / Hour25 / Kaivin: approved venture patterns applied

---

## Files changed (purpose)

| Path | Purpose |
|------|---------|
| `src/seo/config.ts` | Origin, entity facts, env readers, title helpers, JSON-LD escape |
| `src/seo/pages.ts` | Core page metadata + portal noindex |
| `src/seo/ventures.ts` | Approved venture titles/descriptions |
| `src/seo/manifest.ts` | Content-driven sitemap entries + legacy redirects |
| `src/seo/structured-data.ts` | Organization graph, collections, articles |
| `src/components/wcg/SeoHead.tsx` | Meta, OG/Twitter, feed, manifest, preview noindex |
| `src/components/wcg/Analytics.tsx` | Optional GA4 + SPA pageviews (no PII) |
| `src/components/Layout.tsx` | Skip link, main landmark id, Analytics |
| `src/pages/*` | Schema wiring (home/company/contact/ventures/journal/archive) |
| `src/pages/NotFoundPage.tsx` | Branded client 404 + noindex |
| `src/os/pages/portal/ClientPortal.tsx` | Explicit noindex |
| `src/app/router.tsx` | Catch-all NotFound |
| `src/styles/global.css` | Skip-link styles |
| `src/content/site.ts` | Default description alignment |
| `scripts/seo-postbuild.ts` | Sitemaps, robots, RSS, manifest, HTML shells |
| `scripts/validate-seo.ts` | Uniqueness + artifact validation |
| `vite.config.ts` | Pass `VERCEL_ENV` through; remove hardcoded sitemap plugin |
| `vercel.json` | 301s + X-Robots-Tag for private paths |
| `public/_redirects` | Netlify-compatible 301s + SPA fallback |
| `index.html` | Baseline production meta for local/dev entry |
| `.env.example` | Documented SEO env vars |
| `package.json` | `build` runs postbuild; `seo:build` / `seo:validate` |

Removed: `scripts/seo-sitemap-plugin.ts` (hardcoded slug lists).

---

## Redirect / canonical decisions

| Decision | Choice |
|----------|--------|
| Canonical host | `https://wilsoncollectivegroup.com` (no www in config) |
| Trailing slash | No trailing slash on canonical paths |
| Query strings | Stripped from canonical construction |
| Legacy | `/about`→`/company`, `/about/founder`→`/founder`, `/projects`→`/ventures`, `/insights`→`/journal`, `/living/services`→`/living/studio`, `/hq`→`/home` (301 at edge) |
| Landing `/` | noindex; primary indexed home is `/home` |
| Preview | `VERCEL_ENV=preview` / preview hostnames force noindex in SeoHead; build shells also respect preview env |

---

## Structured-data map

| Entity | Where |
|--------|-------|
| Organization + WebSite | Home (+ company shells) |
| AboutPage | `/company` |
| ProfilePage + Person | `/founder` |
| ContactPage | `/contact` |
| CollectionPage + ItemList | `/ventures`, `/journal`, `/archive` |
| WebPage + CreativeWork about | Venture detail |
| BlogPosting | Journal entries |
| Article/WebPage | Archive records |
| BreadcrumbList | Existing Breadcrumbs component pages |

No LocalBusiness, FAQ, Review, Product, or JobPosting schema was added.

---

## Sitemap / robots / feed

- **Sitemap index:** `/sitemap.xml` → pages, ventures, journal, archive  
- **Count:** 84 canonical indexable URLs  
- **lastmod:** From content (`lastRevised` / `lastUpdated` / page map) — not build timestamp  
- **Excluded:** `/`, `/hq`, `/portal`, `/os/*`, drafts if ever marked non-public  
- **robots.txt:** Allow `/`; Disallow `/os/`, `/hq`, `/portal`; Sitemap absolute URL  
- **RSS:** `/feed.xml` for all journal entries; autodiscovery link in head  

---

## Content improvements

- Homepage default description and title aligned to approved venture-studio positioning  
- Company, ventures index, journal, archive, contact, apply titles/descriptions updated  
- Key venture SEO copy updated (District88, Willa, Offstage Office, Hour25, Kaivin)  
- Footer already exposes identity, location, email, Instagram, and section nav  
- Homepage already states what WCG is, founder link, location labels, and crawlable section links  
- Client 404 page added with helpful internal links  

No thin city doorway pages or keyword dumps were created.

---

## Performance work

| Item | Notes |
|------|-------|
| Bundle | Production JS ~1.75 MB / ~455 KB gzip — large due to OS + public app sharing one bundle |
| LCP candidate | Home company visual `/images/wcg-company-visual.png` (also default OG) |
| Fonts | Google Fonts with `display=swap` (preconnect present); self-hosting deferred |
| Code-splitting | Warning remains; route-level lazy loading of `/os` would help but was out of SEO-critical scope |
| Measured Lighthouse | Not run in CI this pass; recommend field CWV after deploy |

Remaining constraint: single large client bundle. Prefer lazy `React.lazy` for OS routes in a follow-up performance PR.

---

## Analytics events

| Name | Trigger | Privacy |
|------|---------|---------|
| `page_view` | SPA route change when `VITE_GA_MEASUREMENT_ID` set and deployment indexable | Path + title only |
| Helpers | `trackEvent()` in `src/seo/analytics.ts` for `view_project`, `apply_submit`, etc. | Do not pass emails/message bodies |

Search Console: `VITE_GOOGLE_SITE_VERIFICATION` meta when set.

---

## Validation results

| Command | Result |
|---------|--------|
| `npm run build` (`tsc -b && vite build && seo-postbuild`) | **Passed** |
| `npm run seo:validate` | **Passed** (warnings: long Living descriptions) |
| Inspected `dist/home/index.html` | Title, description, canonical, OG, Twitter, JSON-LD, H1 present |
| `dist/robots.txt`, `dist/feed.xml`, `dist/site.webmanifest`, venture/journal shells | Present |

---

## Manual post-deployment actions

1. Confirm production property `https://wilsoncollectivegroup.com` in Google Search Console  
2. Add DNS or HTML verification; set `VITE_GOOGLE_SITE_VERIFICATION` in Vercel if using meta tag  
3. Submit `https://wilsoncollectivegroup.com/sitemap.xml`  
4. Inspect live `/home`, one venture, one journal URL (view source, not only DOM)  
5. Confirm preview deployments send `noindex`  
6. Optionally set `VITE_GA_MEASUREMENT_ID`  
7. Validate JSON-LD with Google Rich Results Test on live URLs  
8. Bing Webmaster Tools import from GSC if desired  

---

## Known limitations

1. **Not full React SSR** — shells provide crawler HTML; interactive UI still hydrates client-side  
2. **Soft 404 status** — unmatched URLs may still return HTTP 200 via SPA rewrite  
3. **Per-entry OG images** — all pages share the branded default until venture/journal-specific 1200×630 assets exist  
4. **Shared JS bundle size** — OS + marketing in one chunk  
5. **Journal `editorial-review-required`** — these entries remain publicly listed and indexable (visible on site); treat as editorial label, not draft  
6. **www vs apex** — enforce preferred host at DNS/CDN if both resolve  

---

## 90-day measurement plan

Watch (do not promise rankings):

1. Indexed canonical pages vs sitemap coverage  
2. Crawl / sitemap errors in GSC  
3. Branded impressions/clicks: Wilson Collective Group, WCG, Devin Wilson  
4. Venture-studio and capability queries (Raleigh / brand / web / launch)  
5. Exact project-name discovery (District88, Willa, Offstage Office, Hour25, Kaivin, …)  
6. Journal entries earning impressions  
7. Core Web Vitals field data (mobile)  
8. Organic apply/contact conversions  
9. High-impression / low-CTR titles needing rewrite  
10. Crawled-not-indexed thin or duplicate URLs  

Editorial cadence: fewer strong original build notes over high-volume generic articles.

---

## Acceptance checklist (implementation status)

| Criterion | Status |
|-----------|--------|
| Production domain centralized; no localhost in SEO output | Done |
| Unique titles/descriptions for indexable routes | Done |
| Title template does not double-append brand | Done |
| Self-referencing absolute canonicals | Done |
| OG / Twitter complete with absolute images | Done |
| Accurate Organization / WebSite / founder / article / collection schema | Done |
| Relationship-aware venture copy | Preserved in content + SEO |
| robots production-aware | Done |
| Preview noindex without poisoning production | Done |
| Sitemap = canonical public only | Done |
| Truthful lastmod | Done |
| Journal RSS + autodiscovery | Done |
| Important content in generated HTML shells | Done |
| Crawlable nav links | Preserved |
| H1s + skip link | Done |
| Favicon / touch / manifest | Done |
| Analytics optional, no PII | Done |
| Auth/admin/portal excluded | Done |
| Visual identity preserved | Done |
| Build + validate pass | Done |
| True HTTP 404 for all missing URLs | Partial (client 404; edge status TBD) |
