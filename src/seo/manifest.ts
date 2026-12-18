import { corePageSeo } from './pages'
import { growthPages } from '../content/growth/pages'
import { divergentStudioPages, ventureSeoBySlug } from './ventures'
import { journalEntries } from '../content/journal'
import { archiveEntries } from '../content/archive'
import { ventures } from '../content/ventures'

export type SitemapEntry = {
  path: string
  lastmod: string
  indexable: boolean
  segment: 'pages' | 'ventures' | 'journal' | 'archive'
}

/** Content-derived lastmod for static marketing pages. */
const PAGE_LASTMOD: Record<string, string> = {
  '/home': '2026-09-04',
  '/company': '2026-08-04',
  '/founder': '2026-08-04',
  '/ventures': '2026-09-04',
  '/industries': '2026-09-02',
  '/living': '2026-09-02',
  '/living/studio': '2026-09-02',
  '/living/work': '2026-09-02',
  '/living/vision': '2026-09-02',
  '/living/contact': '2026-09-02',
  '/entertainment': '2026-09-18',
  '/entertainment/system': '2026-09-18',
  '/entertainment/artists': '2026-09-18',
  '/entertainment/work': '2026-09-18',
  '/sports': '2026-09-20',
  '/sports/basketball': '2026-09-20',
  '/sports/soccer': '2026-09-20',
  '/sports/football': '2026-09-20',
  '/sports/events': '2026-09-20',
  '/sports/athletes': '2026-09-20',
  '/sports/media': '2026-09-20',
  '/sports/platform': '2026-09-20',
  '/sports/partners': '2026-09-20',
  '/sports/culture': '2026-09-20',
  '/sports/future': '2026-09-20',
  '/building': '2026-09-20',
  '/capabilities': '2026-08-04',
  '/current-work': '2026-08-04',
  '/journal': '2026-09-04',
  '/archive': '2026-09-03',
  '/partnerships': '2026-08-04',
  '/contact': '2026-09-04',
  '/directory': '2026-08-04',
  '/careers': '2026-08-04',
  '/apply': '2026-09-04',
  '/editorial-policy': '2026-08-04',
}

const growthSitemap: SitemapEntry[] = growthPages.map((page) => ({
  path: page.path,
  lastmod: '2026-12-17',
  indexable: true,
  segment: 'pages' as const,
}))

const staticPages: SitemapEntry[] = Object.values(corePageSeo)
  .filter((p) => !p.noIndex)
  .map((p) => ({
    path: p.path,
    lastmod: PAGE_LASTMOD[p.path] ?? '2026-08-04',
    indexable: true,
    segment: 'pages' as const,
  }))

const ventureBySlug = new Map(ventures.map((v) => [v.slug, v]))

const venturePages: SitemapEntry[] = Object.values(ventureSeoBySlug).map((v) => {
  const slug = v.path.replace('/ventures/', '')
  const content = ventureBySlug.get(slug)
  return {
    path: v.path,
    lastmod: content?.lastUpdated ?? '2026-08-04',
    indexable: content?.visibility !== 'limited',
    segment: 'ventures' as const,
  }
})

const studioPages: SitemapEntry[] = divergentStudioPages.map((page) => ({
  path: page.path,
  lastmod: '2026-12-17',
  indexable: true,
  segment: 'ventures' as const,
}))

const journalPages: SitemapEntry[] = journalEntries.map((e) => ({
  path: `/journal/${e.slug}`,
  lastmod: e.lastRevised,
  indexable: true,
  segment: 'journal' as const,
}))

const archivePages: SitemapEntry[] = archiveEntries.map((r) => ({
  path: `/archive/${r.slug}`,
  lastmod: r.lastRevised,
  indexable: true,
  segment: 'archive' as const,
}))

/** All indexable public URLs for sitemap generation and SEO validation. */
export const publicSitemapEntries: SitemapEntry[] = [
  ...staticPages,
  ...growthSitemap,
  ...venturePages.filter((e) => e.indexable),
  ...studioPages,
  ...journalPages.filter((e) => e.indexable),
  ...archivePages,
]

export const noIndexPaths = [
  '/hq',
  '/os/login',
  '/os',
  '/portal',
  '/entertainment/apply',
  '/search',
  '/',
]

export const legacyRedirects: Record<string, string> = {
  '/about': '/company',
  '/about/founder': '/founder',
  '/projects': '/ventures',
  '/insights': '/journal',
  '/living/services': '/living/studio',
  '/hq': '/home',
}

export function entriesBySegment(segment: SitemapEntry['segment']): SitemapEntry[] {
  return publicSitemapEntries.filter((e) => e.segment === segment)
}
