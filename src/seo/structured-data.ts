import { seoConfig, absoluteUrl, PRODUCTION_ORIGIN } from './config'
import type { VentureSeoFields } from './types'
import type { JournalEntryFull } from '../content/journal/types'
import type { ArchiveRecord } from '../content/archive/types'
import { ventures } from '../content/ventures'
import { journalEntries } from '../content/journal'
import { categoryLabels } from '../content/journal/meta'
import { archiveEntries } from '../content/archive'

const ORG_ID = `${PRODUCTION_ORIGIN}/#organization`
const WEBSITE_ID = `${PRODUCTION_ORIGIN}/#website`
const FOUNDER_ID = `${PRODUCTION_ORIGIN}/founder#person`

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: seoConfig.siteName,
    legalName: seoConfig.legalName,
    alternateName: seoConfig.alternateName,
    url: absoluteUrl(seoConfig.homePath),
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(seoConfig.logoUrl),
    },
    image: absoluteUrl(seoConfig.defaultOgImage),
    description: seoConfig.defaultDescription,
    foundingDate: seoConfig.foundingDate,
    founder: {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: seoConfig.founder.name,
      url: absoluteUrl(seoConfig.founder.path),
    },
    email: 'support@wilsoncollectivegroup.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: seoConfig.location.locality,
      addressRegion: seoConfig.location.region,
      addressCountry: seoConfig.location.country,
    },
    areaServed: [
      { '@type': 'City', name: 'Raleigh' },
      { '@type': 'AdministrativeArea', name: 'North Carolina' },
      { '@type': 'Country', name: 'United States' },
    ],
    ...(seoConfig.sameAs.length > 0 ? { sameAs: seoConfig.sameAs } : {}),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: PRODUCTION_ORIGIN,
    name: seoConfig.siteName,
    alternateName: seoConfig.alternateName,
    publisher: { '@id': ORG_ID },
    inLanguage: seoConfig.language,
  }
}

export function webPageSchema(opts: {
  path: string
  name: string
  description: string
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'ProfilePage'
}) {
  const url = absoluteUrl(opts.path)
  return {
    '@context': 'https://schema.org',
    '@type': opts.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: seoConfig.language,
  }
}

export function founderProfileSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': absoluteUrl('/founder#webpage'),
    url: absoluteUrl('/founder'),
    name: 'Devin Wilson | Founder of Wilson Collective Group',
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: seoConfig.founder.name,
      url: absoluteUrl('/founder'),
      jobTitle: seoConfig.founder.jobTitle,
      worksFor: { '@id': ORG_ID },
      knowsAbout: [
        'Venture studios',
        'Brand development',
        'Digital product development',
        'Creative direction',
        'Independent company building',
      ],
    },
  }
}

export function serviceSchema(opts: { path: string; name: string; description: string }) {
  const url = absoluteUrl(opts.path)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: opts.name,
    description: opts.description,
    url,
    serviceType: opts.name,
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'City', name: 'Raleigh' },
      { '@type': 'AdministrativeArea', name: 'North Carolina' },
      { '@type': 'Country', name: 'United States' },
    ],
  }
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; url?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: absoluteUrl(item.url) } : {}),
    })),
  }
}

export function collectionPageSchema(
  path: string,
  name: string,
  description: string,
  items: { name: string; url: string }[],
) {
  const url = absoluteUrl(path)
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: seoConfig.language,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.url),
      })),
    },
  }
}

export function venturesCollectionSchema() {
  return collectionPageSchema(
    '/ventures',
    'Ventures & Projects | Wilson Collective Group',
    'Explore the brands, platforms, products, and collaborations being built through Wilson Collective Group.',
    ventures
      .filter((v) => v.visibility === 'public')
      .map((v) => ({ name: v.name, url: `/ventures/${v.slug}` })),
  )
}

export function journalCollectionSchema() {
  return collectionPageSchema(
    '/journal',
    'WCG Journal | Notes from inside the build',
    'First-person notes from Devin Wilson on building Wilson Collective Group.',
    journalEntries.map((e) => ({ name: e.title, url: `/journal/${e.slug}` })),
  )
}

export function archiveCollectionSchema() {
  return collectionPageSchema(
    '/archive',
    'WCG Archive | Concepts, Research and Earlier Work',
    'Past concepts, earlier versions, research, and delayed ideas from Wilson Collective Group.',
    archiveEntries.map((r) => ({ name: r.title, url: `/archive/${r.slug}` })),
  )
}

export function journalArticleSchema(entry: JournalEntryFull) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${absoluteUrl(`/journal/${entry.slug}`)}#article`,
    headline: entry.title,
    description: entry.seoDescription,
    datePublished: entry.publicationDate,
    dateModified: entry.lastRevised,
    mainEntityOfPage: absoluteUrl(`/journal/${entry.slug}`),
    author:
      entry.author === 'Devin Wilson'
        ? {
            '@type': 'Person',
            '@id': FOUNDER_ID,
            name: entry.author,
            url: absoluteUrl('/founder'),
          }
        : {
            '@type': 'Organization',
            '@id': ORG_ID,
            name: entry.author,
          },
    ...(entry.tags?.length ? { keywords: entry.tags.join(', ') } : {}),
    publisher: { '@id': ORG_ID },
    image: {
      '@type': 'ImageObject',
      url: absoluteUrl(seoConfig.defaultOgImage),
      description: seoConfig.defaultOgImageAlt,
    },
    articleSection: categoryLabels[entry.category],
    inLanguage: seoConfig.language,
    isPartOf: { '@id': WEBSITE_ID },
  }
}

export function archiveRecordSchema(record: ArchiveRecord) {
  const url = absoluteUrl(`/archive/${record.slug}`)
  const isArticle = record.sections.length >= 2
  return {
    '@context': 'https://schema.org',
    '@type': isArticle ? 'Article' : 'WebPage',
    '@id': `${url}#record`,
    url,
    name: record.title,
    description: record.summary,
    datePublished: record.archiveDate,
    dateModified: record.lastRevised,
    author: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: seoConfig.siteName,
    },
    publisher: { '@id': ORG_ID },
    inLanguage: seoConfig.language,
    isPartOf: { '@id': WEBSITE_ID },
  }
}

export function ventureWebPageSchema(slug: string, seo: VentureSeoFields) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absoluteUrl(`/ventures/${slug}`)}#webpage`,
    url: absoluteUrl(`/ventures/${slug}`),
    name: seo.seoTitle,
    description: seo.seoDescription,
    isPartOf: { '@id': WEBSITE_ID },
    about: {
      '@type': 'CreativeWork',
      name: seo.h1,
      description: seo.primaryTopic,
      creator: { '@id': ORG_ID },
    },
    inLanguage: seoConfig.language,
  }
}

/** WCG Entertainment is a division of the organization, not a separate company. */
export function entertainmentDivisionSchema(name: string, description: string) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${absoluteUrl('/entertainment')}#webpage`,
      url: absoluteUrl('/entertainment'),
      name,
      description,
      isPartOf: { '@id': WEBSITE_ID },
      about: {
        '@type': 'Organization',
        name: 'WCG Entertainment',
        description,
        parentOrganization: { '@id': ORG_ID },
        url: absoluteUrl('/entertainment'),
        areaServed: seoConfig.location.display,
      },
      inLanguage: seoConfig.language,
    },
  ]
}

export function entertainmentSystemSchema(
  verticals: { name: string; id: string }[],
  name: string,
  description: string,
) {
  return collectionPageSchema(
    '/entertainment/system',
    name,
    description,
    verticals.map((vertical) => ({
      name: vertical.name,
      url: `/entertainment/system#${vertical.id}`,
    })),
  )
}

/**
 * WCG Sports is a division of the organization, not a separate company and not
 * a SportsOrganization: it does not operate a league, team, or event series.
 * `SportsActivityLocation` and `SportsEvent` are deliberately avoided for the
 * same reason: nothing has been scheduled.
 */
export function sportsDivisionSchema(name: string, description: string) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${absoluteUrl('/sports')}#webpage`,
      url: absoluteUrl('/sports'),
      name,
      description,
      isPartOf: { '@id': WEBSITE_ID },
      about: {
        '@type': 'Organization',
        name: 'WCG Sports & Entertainment',
        description,
        parentOrganization: { '@id': ORG_ID },
        url: absoluteUrl('/sports'),
        areaServed: seoConfig.location.display,
      },
      inLanguage: seoConfig.language,
    },
  ]
}

export function sportsFormatsSchema(
  formats: { name: string; slug: string }[],
  name: string,
  description: string,
) {
  return collectionPageSchema(
    '/sports',
    name,
    description,
    formats.map((format) => ({ name: format.name, url: `/sports/${format.slug}` })),
  )
}

export function buildingCollectionSchema(
  items: { name: string; url: string }[],
  name: string,
  description: string,
) {
  return collectionPageSchema('/building', name, description, items)
}

export function homePageSchema() {
  return [organizationSchema(), websiteSchema(), webPageSchema({
    path: '/home',
    name: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
  })]
}

export function aboutPageSchema(title: string, description: string) {
  return [
    organizationSchema(),
    webPageSchema({ path: '/company', name: title, description, type: 'AboutPage' }),
  ]
}

export function contactPageSchema(title: string, description: string) {
  return webPageSchema({ path: '/contact', name: title, description, type: 'ContactPage' })
}
