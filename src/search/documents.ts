import { archiveEntries } from '../content/archive'
import { journalEntries } from '../content/journal'
import { growthPages } from '../content/growth/pages'
import { statusLabels } from '../content/site'
import { ventures } from '../content/ventures'
import { novaExhibition, novaPath } from '../content/ventures/divergent'
import { corePageSeo } from '../seo/pages'
import type { SearchDocument, SearchType } from './types'

const ventureAliases: Record<string, string[]> = {
  district88: ['sneakers', 'streetwear', 'collectibles', 'marketplace', 'e-commerce', 'authentication', 'independent sellers', 'sneaker culture', 'social commerce'],
  'wcg-hq-os': ['business operating system', 'business dashboard', 'venture management', 'project management', 'crm', 'business infrastructure', 'internal software', 'hq os', 'headquarters'],
  willa: ['ai assistant', 'artificial intelligence', 'willa ai', 'workflow', 'knowledge', 'intelligent assistance'],
  'offstage-office': ['independent artists', 'music', 'artist websites', 'music marketing', 'artist development', 'electronic press kit', 'epk', 'release planning', 'offstage'],
  hour25: ['beverage', 'consumer product', 'beverage brand', 'packaging', 'hour 25'],
  kaivin: ['minimalist fashion', 'elevated essentials', 'clothing', 'hoodies', 'neutral fashion'],
  'velvair-studios': ['operation bloom', 'artistic fashion', 'streetwear', 'after winter pants', 'hoodie 7', 'mens tee 7'],
  'vesper-novale': ['contemporary fashion', 'tailoring', 'refined clothing', 'vesper'],
  aftermidnightstatic: ['night', 'mental health', 'expression', 'digital museum', 'after midnight static'],
  canwejustalllove: ['empathy', 'human connection', 'message', 'creative fashion', 'can we just all love'],
  'eternal-consequences': ['conceptual fashion', 'choice', 'consequence', 'philosophy', 'accountability'],
  'last-exit': ['automotive', 'driving', 'car crews', 'group routes', 'navigation', 'driving community'],
  ora: ['collectible', 'character', 'designer toy', 'silhouette'],
  bithxr: ['beauty in the heart of the revealer', 'alternative fashion', 'grunge', 'vintage', 'experimental streetwear'],
  'divergent-studios': ['exhibition 001', 'nova', 'heavyweight streetwear', 'experimental fashion', 'tracksuit', 'rhinestones', 'void', 'fashion exhibition'],
  'behind-the-frame-photos': ['photography', 'client work', 'visual storytelling'],
}

const serviceAliases: Record<string, string[]> = {
  'web-design': ['website', 'web design', 'web development', 'website development', 'landing page', 'redesign', 'maintenance', 'web developer', 'online presence', 'build a website'],
  'ecommerce-development': ['online store', 'ecommerce', 'e-commerce', 'shop', 'checkout', 'marketplace development'],
  'software-development': ['software', 'app', 'application', 'dashboard', 'automation', 'ai', 'artificial intelligence', 'custom software', 'business software'],
  'digital-marketing': ['marketing', 'social media', 'seo', 'content', 'advertising', 'promotion'],
  branding: ['brand', 'logo', 'visual identity', 'brand identity', 'creative direction', 'graphic design'],
  'clothing-brand-development': ['clothing brand', 'fashion brand', 'streetwear', 'tech pack', 'apparel', 'garment', 'clothing line'],
  'venture-studio': ['startup', 'start a business', 'venture studio', 'business development', 'entrepreneur'],
  'artist-development': ['music', 'artist', 'musician', 'artist website', 'music marketing', 'epk', 'independent artist'],
}

function clip(value: string, max = 3500): string {
  const clean = value.replace(/\s+/g, ' ').trim()
  return clean.length > max ? clean.slice(0, max) : clean
}

function doc(partial: SearchDocument): SearchDocument {
  return {
    ...partial,
    description: clip(partial.description, 320),
    content: clip(partial.content),
  }
}

function pageType(path: string, slug: string): SearchType {
  if (slug === 'pricing' || path === '/pricing') return 'pricing'
  if (path.startsWith('/services/')) return 'service'
  if (path.startsWith('/locations/')) return 'location'
  if (path === '/work' || path === '/current-work') return 'project'
  if (path === '/faq') return 'faq'
  return 'company'
}

export function buildSearchDocuments(): SearchDocument[] {
  const documents: SearchDocument[] = []

  for (const venture of ventures) {
    if (venture.visibility !== 'public') continue
    const record = venture.record
    const headings = [
      record.introduction,
      ...(record.featureGroups?.map((group) => group.title) ?? []),
      ...(record.collections?.map((collection) => collection.name) ?? []),
      ...(record.modules?.map((module) => module.name) ?? []),
    ].filter(Boolean)
    documents.push(doc({
      id: `venture:${venture.slug}`,
      title: venture.name,
      url: `/ventures/${venture.slug}`,
      type: 'venture',
      description: venture.shortDescription,
      content: [
        venture.fullDescription,
        record.introduction,
        record.whyItExists,
        record.currentDirection,
        record.productOrPlatform ?? '',
        record.statusStatement,
      ].join(' '),
      headings: headings.slice(0, 12),
      keywords: [...(venture.searchTerms ?? []), ...(ventureAliases[venture.slug] ?? []), ...venture.category],
      aliases: [venture.slug.replace(/-/g, ' '), venture.id],
      status: statusLabels[venture.status] ?? venture.status,
      publishedAt: venture.lastUpdated,
    }))
  }

  documents.push(doc({
    id: 'collection:nova',
    title: novaExhibition.fullTitle,
    url: novaPath,
    type: 'collection',
    description: novaExhibition.summary,
    content: [novaExhibition.statement, novaExhibition.focus, novaExhibition.tracksuit.intro, novaExhibition.tracksuit.why].join(' '),
    headings: [novaExhibition.tracksuit.heading, 'VOID'],
    keywords: ['nova', 'exhibition 001', 'divergent', 'heavyweight', 'tracksuit', 'rhinestone', 'void', 'streetwear'],
    aliases: ['nova', 'exhibition 001 nova'],
    status: novaExhibition.status,
  }))

  for (const entry of journalEntries) {
    if (entry.draftStatus !== 'published') continue
    documents.push(doc({
      id: `journal:${entry.slug}`,
      title: entry.title,
      url: `/journal/${entry.slug}`,
      type: 'journal',
      description: entry.subtitle || entry.summary,
      content: entry.sections.flatMap((section) => section.paragraphs).join(' '),
      headings: entry.sections.map((section) => section.title).filter((title): title is string => Boolean(title)),
      keywords: [...(entry.tags ?? []), entry.category, entry.series?.name ?? '', entry.author],
      aliases: entry.series ? [`${entry.series.navLabel ?? entry.series.name} ${entry.series.number}`] : [],
      status: entry.kicker,
      publishedAt: entry.publicationDate,
    }))
  }

  for (const record of archiveEntries) {
    documents.push(doc({
      id: `archive:${record.slug}`,
      title: record.title,
      url: `/archive/${record.slug}`,
      type: 'resource',
      description: record.summary,
      content: record.sections.flatMap((section) => section.paragraphs).join(' '),
      headings: record.sections.map((section) => section.title),
      keywords: [record.category, record.status],
      aliases: [record.recordNumber],
      publishedAt: record.archiveDate,
    }))
  }

  for (const page of growthPages) {
    const type = pageType(page.path, page.slug)
    documents.push(doc({
      id: `page:${page.path}`,
      title: page.h1,
      url: page.path,
      type,
      description: page.lede,
      content: [
        ...page.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
        ...(page.points?.flatMap((group) => [group.heading, ...group.items]) ?? []),
        ...(page.faqs?.flatMap((faq) => [faq.q, faq.a]) ?? []),
      ].join(' '),
      headings: page.sections.map((section) => section.heading),
      keywords: [
        ...(serviceAliases[page.slug] ?? []),
        ...(page.slug === 'pricing' ? ['price', 'cost', 'affordable', 'quote', 'estimate', 'budget', 'rates'] : []),
        ...(page.slug === 'start' ? ['start a project', 'inquiry', 'quote', 'contact'] : []),
        ...(page.slug === 'raleigh' ? ['raleigh', 'cary', 'garner', 'apex', 'wake forest'] : []),
        ...(page.slug === 'research-triangle' ? ['durham', 'chapel hill', 'research triangle', 'cary'] : []),
        ...(page.slug === 'north-carolina' ? ['north carolina', 'charlotte'] : []),
        ...(page.slug === 'united-states' ? ['nationwide', 'remote', 'united states'] : []),
        page.kicker,
      ],
      aliases: [page.kicker, page.seoTitle],
    }))
    for (const faq of page.faqs ?? []) {
      documents.push(doc({
        id: `faq:${page.path}:${faq.q}`,
        title: faq.q,
        url: `${page.path}#faq-heading`,
        type: 'faq',
        description: faq.a,
        content: faq.a,
        headings: [],
        keywords: serviceAliases[page.slug] ?? [],
        aliases: [],
      }))
    }
  }

  for (const page of Object.values(corePageSeo)) {
    if (page.noIndex || page.path === '/search') continue
    if (documents.some((item) => item.url === page.path)) continue
    documents.push(doc({
      id: `core:${page.path}`,
      title: page.h1,
      url: page.path,
      type: pageType(page.path, page.path),
      description: page.seoDescription,
      content: page.seoDescription,
      headings: [],
      keywords: [],
      aliases: [page.seoTitle],
    }))
  }

  return documents.filter((item) => item.url.startsWith('/') && !item.url.startsWith('/os') && !item.url.startsWith('/portal') && item.url !== '/hq')
}

export const searchDocuments = buildSearchDocuments()

export function searchIndexHealth() {
  const byType: Record<string, number> = {}
  for (const item of searchDocuments) {
    byType[item.type] = (byType[item.type] ?? 0) + 1
  }
  return { total: searchDocuments.length, byType }
}
