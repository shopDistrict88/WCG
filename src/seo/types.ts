export type SeoFields = {
  seoTitle: string
  seoDescription: string
  path: string
  h1?: string
  canonicalUrl?: string
  noIndex?: boolean
  noFollow?: boolean
  openGraphTitle?: string
  openGraphDescription?: string
  openGraphImage?: string
  openGraphImageAlt?: string
  openGraphType?: 'website' | 'article'
  structuredDataType?: string
  /** Use title as-is without appending site name */
  titleAsIs?: boolean
}

export type EditorialSeoFields = SeoFields & {
  authorName: string
  authorUrl: string
  datePublished: string
  dateModified: string
  articleSection: string
}

export type VentureSeoFields = SeoFields & {
  h1: string
  supportingH2?: string
  primaryTopic: string
  supportingTopics: string[]
  relatedJournalSlugs?: string[]
  relatedArchiveSlugs?: string[]
  relatedCapabilitySlugs?: string[]
  isClientCaseStudy?: boolean
}

export type BreadcrumbItem = {
  label: string
  href?: string
}
