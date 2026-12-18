/**
 * SEO post-build: sitemaps, robots.txt, RSS, web manifest, and prerendered HTML shells.
 * Driven by src/seo/manifest + content modules — no hardcoded slug lists.
 *
 * Run via: npx tsx scripts/seo-postbuild.ts
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PRODUCTION_ORIGIN, seoConfig, absoluteUrl, escapeJsonLd } from '../src/seo/config'
import { publicSitemapEntries, entriesBySegment, legacyRedirects } from '../src/seo/manifest'
import { corePageSeo } from '../src/seo/pages'
import { divergentStudioPages, ventureSeoBySlug } from '../src/seo/ventures'
import { journalEntries } from '../src/content/journal'
import { archiveEntries } from '../src/content/archive'
import { ventures } from '../src/content/ventures'
import { growthBody, growthPages } from '../src/content/growth/pages'
import {
  organizationSchema,
  websiteSchema,
  homePageSchema,
} from '../src/seo/structured-data'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const distDir = resolve(root, 'dist')
const publicDir = resolve(root, 'public')

const SITE = PRODUCTION_ORIGIN
const allowIndex = (process.env.VERCEL_ENV ?? process.env.VITE_VERCEL_ENV) !== 'preview'

type ShellPage = {
  path: string
  title: string
  description: string
  h1: string
  body: string
  noIndex?: boolean
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  links?: { href: string; label: string }[]
  jsonLd?: object | object[]
}

function esc(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function urlEntry(path: string, lastmod: string) {
  return `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
}

function writeSitemap(dir: string, filename: string, urls: string[]) {
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  mkdirSync(dir, { recursive: true })
  writeFileSync(resolve(dir, filename), body, 'utf8')
}

function writeDiscoveryAssets(outDir: string) {
  const sitemapDir = resolve(outDir, 'sitemaps')
  mkdirSync(sitemapDir, { recursive: true })

  for (const segment of ['pages', 'ventures', 'journal', 'archive'] as const) {
    const urls = entriesBySegment(segment).map((e) => urlEntry(e.path, e.lastmod))
    writeSitemap(sitemapDir, `${segment}.xml`, urls)
  }

  const index = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${SITE}/sitemaps/pages.xml</loc></sitemap>
  <sitemap><loc>${SITE}/sitemaps/ventures.xml</loc></sitemap>
  <sitemap><loc>${SITE}/sitemaps/journal.xml</loc></sitemap>
  <sitemap><loc>${SITE}/sitemaps/archive.xml</loc></sitemap>
</sitemapindex>
`
  writeFileSync(resolve(outDir, 'sitemap.xml'), index, 'utf8')

  const robots = `User-agent: *
Allow: /
Disallow: /os/
Disallow: /hq
Disallow: /portal
Disallow: /entertainment/apply

Sitemap: ${SITE}/sitemap.xml
`
  writeFileSync(resolve(outDir, 'robots.txt'), robots, 'utf8')

  // RSS for published journal entries
  const feedItems = [...journalEntries]
    .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate))
    .map((e) => {
      const link = absoluteUrl(`/journal/${e.slug}`)
      return `  <item>
    <title>${esc(e.title)}</title>
    <link>${link}</link>
    <guid isPermaLink="true">${link}</guid>
    <pubDate>${new Date(e.publicationDate).toUTCString()}</pubDate>
    <description>${esc(e.seoDescription)}</description>
    <author>${esc(e.author)}</author>
  </item>`
    })
    .join('\n')

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>WCG Journal</title>
    <link>${absoluteUrl('/journal')}</link>
    <description>${esc(corePageSeo.journal.seoDescription)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${absoluteUrl(seoConfig.feedPath)}" rel="self" type="application/rss+xml"/>
${feedItems}
  </channel>
</rss>
`
  writeFileSync(resolve(outDir, 'feed.xml'), feed, 'utf8')

  const manifest = {
    name: seoConfig.siteName,
    short_name: seoConfig.alternateName,
    description: seoConfig.defaultDescription,
    start_url: '/home',
    display: 'standalone',
    background_color: seoConfig.themeColor,
    theme_color: seoConfig.themeColor,
    lang: 'en-US',
    icons: [
      { src: '/favicon.png', sizes: '32x32', type: 'image/png' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/images/wcg-logo.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  }
  writeFileSync(resolve(outDir, 'site.webmanifest'), JSON.stringify(manifest, null, 2), 'utf8')
}

function buildShellPages(): ShellPage[] {
  const pages: ShellPage[] = []

  for (const page of Object.values(corePageSeo)) {
    if (page.path === '/hq' || page.path === '/portal') {
      pages.push({
        path: page.path,
        title: page.seoTitle,
        description: page.seoDescription,
        h1: page.h1,
        body: page.seoDescription,
        noIndex: true,
      })
      continue
    }
    if (page.noIndex && page.path === '/') {
      pages.push({
        path: '/',
        title: page.seoTitle,
        description: page.seoDescription,
        h1: page.h1,
        body: page.seoDescription,
        noIndex: true,
        links: [
          { href: '/home', label: 'Enter the site' },
          { href: '/ventures', label: 'Ventures' },
          { href: '/journal', label: 'Journal' },
        ],
      })
      continue
    }
    if (page.noIndex) continue

    const links: { href: string; label: string }[] = [
      { href: '/home', label: 'Home' },
      { href: '/company', label: 'Company' },
      { href: '/founder', label: 'Founder' },
      { href: '/ventures', label: 'Ventures' },
      { href: '/journal', label: 'Journal' },
      { href: '/archive', label: 'Archive' },
      { href: '/partnerships', label: 'Partnerships' },
      { href: '/contact', label: 'Contact' },
    ]

    let jsonLd: object | object[] | undefined
    if (page.path === '/home') jsonLd = homePageSchema()
    if (page.path === '/company') jsonLd = [organizationSchema(), websiteSchema()]

    pages.push({
      path: page.path,
      title: page.seoTitle,
      description: page.seoDescription,
      h1: page.h1,
      body: page.seoDescription,
      links,
      jsonLd,
    })
  }

  for (const v of ventures.filter((x) => x.visibility === 'public')) {
    const seo = ventureSeoBySlug[v.slug]
    if (!seo) continue
    pages.push({
      path: `/ventures/${v.slug}`,
      title: seo.seoTitle,
      description: seo.seoDescription,
      h1: seo.h1,
      body: `${v.shortDescription} Relationship: ${v.relationship}. Status: ${v.status}.`,
      links: [
        { href: '/ventures', label: 'All ventures' },
        { href: '/journal', label: 'Journal' },
        { href: '/company', label: 'About WCG' },
        ...(seo.relatedJournalSlugs?.slice(0, 2).map((s) => ({
          href: `/journal/${s}`,
          label: 'Related journal note',
        })) ?? []),
      ],
    })
  }

  for (const page of divergentStudioPages) {
    pages.push({
      path: page.path,
      title: page.title,
      description: page.description,
      h1: page.h1,
      body: page.body,
      links: [
        { href: '/ventures/divergent-studios', label: 'Divergent Studios' },
        { href: '/ventures', label: 'All ventures' },
        { href: '/journal', label: 'Journal' },
      ],
    })
  }

  for (const e of journalEntries) {
    pages.push({
      path: `/journal/${e.slug}`,
      title: e.seoTitle,
      description: e.seoDescription,
      h1: e.title,
      body: e.seoDescription,
      type: 'article',
      publishedTime: e.publicationDate,
      modifiedTime: e.lastRevised,
      links: [
        { href: '/journal', label: 'WCG Journal' },
        { href: '/founder', label: e.author },
        ...(e.relatedVentures?.slice(0, 2).map((s) => ({
          href: `/ventures/${s}`,
          label: s,
        })) ?? []),
      ],
    })
  }

  for (const r of archiveEntries) {
    pages.push({
      path: `/archive/${r.slug}`,
      title: `${r.title} | WCG Archive`,
      description: r.summary,
      h1: r.title,
      body: r.summary,
      links: [
        { href: '/archive', label: 'WCG Archive' },
        { href: '/ventures', label: 'Current ventures' },
      ],
    })
  }

  pages.push({
    path: '/search',
    title: 'Search Wilson Collective Group | Services, Ventures & Journal',
    description:
      'Search Wilson Collective Group to discover website development, branding, marketing, independent ventures, journal articles, and business services.',
    h1: 'Find a service, a venture, or a record.',
    body: 'Search services, ventures, journal entries, and company records. Query URLs are not listed for indexing.',
    noIndex: true,
    links: [
      { href: '/services', label: 'Services' },
      { href: '/ventures', label: 'Ventures' },
      { href: '/journal', label: 'Journal' },
      { href: '/contact', label: 'Contact' },
    ],
  })

  for (const page of growthPages) {
    pages.push({
      path: page.path,
      title: page.seoTitle,
      description: page.seoDescription,
      h1: page.h1,
      body: growthBody(page),
      links: page.links,
    })
  }

  return pages
}

function extractAssetTags(indexHtml: string): string {
  const links = [...indexHtml.matchAll(/<link[^>]+>/g)].map((m) => m[0])
  const scripts = [...indexHtml.matchAll(/<script[^>]*src="[^"]+"[^>]*><\/script>/g)].map((m) => m[0])
  // Keep modulepreload / stylesheet / script from Vite build; drop old canonical/title duplicates later
  return [...links.filter((l) => /rel="(stylesheet|modulepreload)"/.test(l) || /href="\/assets\//.test(l)), ...scripts].join(
    '\n    ',
  )
}

function writeHtmlShells(outDir: string) {
  const indexPath = resolve(outDir, 'index.html')
  if (!existsSync(indexPath)) {
    console.warn('seo-postbuild: dist/index.html missing — skip HTML shells')
    return
  }
  const indexHtml = readFileSync(indexPath, 'utf8')
  const assetTags = extractAssetTags(indexHtml)
  const shells = buildShellPages()

  for (const page of shells) {
    const canonical = absoluteUrl(page.path)
    const image = absoluteUrl(seoConfig.defaultOgImage)
    const robots = [
      page.noIndex || !allowIndex ? 'noindex' : 'index',
      page.noIndex ? 'nofollow' : 'follow',
      'max-image-preview:large',
    ].join(', ')

    const linkHtml = (page.links ?? [])
      .map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`)
      .join(' · ')

    const jsonLdBlock = page.jsonLd
      ? `<script type="application/ld+json" id="wcg-json-ld">${escapeJsonLd(
          Array.isArray(page.jsonLd)
            ? {
                '@context': 'https://schema.org',
                '@graph': page.jsonLd.map((item) => {
                  const rest = { ...(item as Record<string, unknown>) }
                  delete rest['@context']
                  return rest
                }),
              }
            : page.jsonLd,
        )}</script>`
      : ''

    const html = `<!doctype html>
<html lang="en-US">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <meta name="robots" content="${robots}" />
    <meta name="theme-color" content="${seoConfig.themeColor}" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="alternate" type="application/rss+xml" title="WCG Journal" href="${absoluteUrl(seoConfig.feedPath)}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:type" content="${page.type ?? 'website'}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:site_name" content="${esc(seoConfig.siteName)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(seoConfig.defaultOgImageAlt)}" />
    <meta property="og:locale" content="${seoConfig.locale}" />
    ${page.publishedTime ? `<meta property="article:published_time" content="${page.publishedTime}" />` : ''}
    ${page.modifiedTime ? `<meta property="article:modified_time" content="${page.modifiedTime}" />` : ''}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.title)}" />
    <meta name="twitter:description" content="${esc(page.description)}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${esc(seoConfig.defaultOgImageAlt)}" />
    ${jsonLdBlock}
    ${assetTags}
  </head>
  <body>
    <a class="wcg-skip-link" href="#main-content">Skip to content</a>
    <div id="root">
      <main id="main-content">
        <p><strong>${esc(seoConfig.siteName)}</strong> · ${esc(seoConfig.location.display)}</p>
        <h1>${esc(page.h1)}</h1>
        <p>${esc(page.body)}</p>
        ${linkHtml ? `<nav aria-label="Related">${linkHtml}</nav>` : ''}
      </main>
    </div>
  </body>
</html>
`

    if (page.path === '/') {
      writeFileSync(resolve(outDir, 'index.html'), html, 'utf8')
      continue
    }

    const dir = join(outDir, page.path.replace(/^\//, ''))
    mkdirSync(dir, { recursive: true })
    writeFileSync(resolve(dir, 'index.html'), html, 'utf8')
  }

  // Keep a client-entry shell for SPA fallback routes (404 etc.) using original assets
  // The root index is the landing shell above; SPA catch-all still works via Vercel rewrite
  // for paths without a generated folder.
  console.log(`seo-postbuild: wrote ${shells.length} HTML shells + discovery assets`)
  console.log(`seo-postbuild: sitemap URLs = ${publicSitemapEntries.length}`)
  console.log(`seo-postbuild: legacy redirects documented = ${Object.keys(legacyRedirects).length}`)
}

function main() {
  writeDiscoveryAssets(publicDir)
  if (existsSync(distDir)) {
    writeDiscoveryAssets(distDir)
    writeHtmlShells(distDir)
  } else {
    console.warn('seo-postbuild: dist/ not found — wrote discovery assets to public/ only')
  }
}

main()
