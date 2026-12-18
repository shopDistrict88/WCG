/**
 * SEO validation — run: npm run seo:validate
 */
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { corePageSeo } from '../src/seo/pages'
import { ventureSeoBySlug } from '../src/seo/ventures'
import { journalEntries } from '../src/content/journal'
import { archiveEntries } from '../src/content/archive'
import { publicSitemapEntries, noIndexPaths } from '../src/seo/manifest'
import { growthPages } from '../src/content/growth/pages'
import { PRODUCTION_ORIGIN } from '../src/seo/config'

const errors: string[] = []
const warnings: string[] = []

const titles = new Map<string, string>()
const descriptions = new Map<string, string>()

function checkUnique(map: Map<string, string>, key: string, value: string, label: string) {
  if (map.has(value)) {
    errors.push(`Duplicate ${label}: "${value}" on ${key} and ${map.get(value)}`)
  } else {
    map.set(value, key)
  }
}

for (const [key, page] of Object.entries(corePageSeo)) {
  if (!page.seoTitle) errors.push(`Missing title: ${key}`)
  if (!page.seoDescription) errors.push(`Missing description: ${key}`)
  if (page.seoTitle.length > 70) warnings.push(`Long title (${page.seoTitle.length}): ${key}`)
  if (page.seoDescription.length > 170) warnings.push(`Long description (${page.seoDescription.length}): ${key}`)
  if (!page.noIndex) {
    checkUnique(titles, key, page.seoTitle, 'title')
    checkUnique(descriptions, key, page.seoDescription, 'description')
  }
}

for (const [slug, seo] of Object.entries(ventureSeoBySlug)) {
  const key = `venture:${slug}`
  if (!seo.seoTitle || !seo.seoDescription) errors.push(`Missing venture SEO: ${slug}`)
  checkUnique(titles, key, seo.seoTitle, 'title')
  checkUnique(descriptions, key, seo.seoDescription, 'description')
}

for (const page of growthPages) {
  const key = `growth:${page.path}`
  if (!page.seoTitle || !page.seoDescription || !page.h1) errors.push(`Missing growth SEO: ${page.path}`)
  if (page.seoTitle.length > 70) warnings.push(`Long title (${page.seoTitle.length}): ${page.path}`)
  if (page.seoDescription.length > 170) warnings.push(`Long description (${page.seoDescription.length}): ${page.path}`)
  checkUnique(titles, key, page.seoTitle, 'title')
  checkUnique(descriptions, key, page.seoDescription, 'description')
  if (!page.lede || page.lede.length < 80) warnings.push(`Thin lede: ${page.path}`)
}

for (const entry of journalEntries) {
  const key = `journal:${entry.slug}`
  if (!entry.seoTitle || !entry.seoDescription) errors.push(`Missing journal SEO: ${entry.slug}`)
  if (!entry.publicationDate || !entry.lastRevised) errors.push(`Missing dates: ${entry.slug}`)
  if (!entry.author) errors.push(`Missing author: ${entry.slug}`)
  checkUnique(titles, key, entry.seoTitle, 'title')
  checkUnique(descriptions, key, entry.seoDescription, 'description')
}

for (const record of archiveEntries) {
  const key = `archive:${record.slug}`
  if (!record.title || !record.summary) errors.push(`Missing archive fields: ${record.slug}`)
  checkUnique(titles, key, `${record.title} | WCG Archive`, 'title')
}

if (publicSitemapEntries.some((e) => noIndexPaths.includes(e.path) && e.indexable)) {
  errors.push('A noindex path appears as indexable in the sitemap manifest')
}

if (publicSitemapEntries.some((e) => e.path === '/hq' || e.path === '/portal' || e.path === '/')) {
  errors.push('Landing, portal, or HQ must not appear in the public sitemap')
}

for (const entry of publicSitemapEntries) {
  if (!entry.path.startsWith('/')) errors.push(`Relative path in sitemap: ${entry.path}`)
  if (!/^\d{4}-\d{2}-\d{2}/.test(entry.lastmod)) {
    errors.push(`Invalid lastmod on ${entry.path}: ${entry.lastmod}`)
  }
}

// Validate built discovery assets when dist exists
const distSitemap = resolve('dist/sitemap.xml')
const distRobots = resolve('dist/robots.txt')
const distFeed = resolve('dist/feed.xml')
if (existsSync(distSitemap)) {
  const xml = readFileSync(distSitemap, 'utf8')
  if (!xml.includes(PRODUCTION_ORIGIN)) errors.push('dist/sitemap.xml missing production origin')
  if (xml.includes('localhost')) errors.push('dist/sitemap.xml contains localhost')
}
if (existsSync(distRobots)) {
  const robots = readFileSync(distRobots, 'utf8')
  if (!robots.includes('Sitemap:')) errors.push('dist/robots.txt missing Sitemap directive')
  if (!robots.includes('Disallow: /portal')) errors.push('dist/robots.txt must disallow /portal')
  if (!robots.includes('Disallow: /os/')) errors.push('dist/robots.txt must disallow /os/')
}
if (existsSync(distFeed)) {
  const feed = readFileSync(distFeed, 'utf8')
  if (!feed.includes('<item>')) errors.push('dist/feed.xml has no items')
  if (feed.includes('localhost')) errors.push('dist/feed.xml contains localhost')
}

console.log('SEO Validation Report')
console.log('=====================')
console.log(`Pages in manifest: ${publicSitemapEntries.length}`)
console.log(`Ventures with SEO: ${Object.keys(ventureSeoBySlug).length}`)
console.log(`Journal entries: ${journalEntries.length}`)
console.log(`Archive records: ${archiveEntries.length}`)

if (warnings.length) {
  console.log('\nWarnings:')
  warnings.forEach((w) => console.log(`  ⚠ ${w}`))
}

if (errors.length) {
  console.log('\nErrors:')
  errors.forEach((e) => console.log(`  ✗ ${e}`))
  process.exit(1)
}

console.log('\n✓ No critical SEO errors')
