/** Structured content types for the WCG public website. */

export type VentureClassification =
  | 'flagship-venture'
  | 'active-venture'
  | 'venture-in-development'
  | 'internal-platform'
  | 'creative-initiative'
  | 'experimental-concept'
  | 'client-partnership'
  | 'selected-client-work'
  | 'sub-brand'
  | 'archived-research'
  | 'future-exploration'

export type VentureStatus =
  | 'active'
  | 'in-production'
  | 'in-development'
  | 'research'
  | 'pre-launch'
  | 'sampling'
  | 'prototype'
  | 'internal-testing'
  | 'client-development'
  | 'paused'
  | 'archived'
  | 'evolving'

export type VentureCategory =
  | 'fashion'
  | 'technology'
  | 'culture'
  | 'photography'
  | 'community'
  | 'consumer-product'
  | 'business-software'
  | 'ai'
  | 'commerce'
  | 'automotive'
  | 'mental-health'
  | 'creative-services'

export type WcgRelationship =
  | 'wcg-flagship'
  | 'wcg-owned'
  | 'wcg-internal-platform'
  | 'wcg-internal-ai'
  | 'wcg-creative-initiative'
  | 'wcg-experimental'
  | 'wcg-sub-brand'
  | 'wcg-client-partnership'
  | 'wcg-client-project'
  | 'wcg-research'
  | 'wcg-archived'

export type VenturePageMode =
  | 'platform'
  | 'fashion'
  | 'cultural'
  | 'product-concept'
  | 'client-case-study'
  | 'photography'

export type AssetStatus = 'available' | 'partial' | 'missing' | 'placeholder'

export interface VentureMilestone {
  label: string
  date?: string
  type?:
    | 'idea'
    | 'identity'
    | 'prototype'
    | 'sample'
    | 'website'
    | 'packaging'
    | 'client'
    | 'testing'
    | 'launch'
    | 'revision'
    | 'pause'
    | 'archive'
}

export interface VentureFeatureGroup {
  title: string
  description?: string
  items: string[]
}

export interface VentureModule {
  name: string
  description: string
  capabilities: string[]
}

export interface VentureCollection {
  name: string
  description: string
  themes?: string[]
  products?: string[]
}

export interface VentureRecordSections {
  introduction: string
  whyItExists: string
  coreIdea: string
  currentDirection: string
  productOrPlatform?: string
  wcgRole: string
  currentStatus: string
  statusStatement: string
  futureDirection: string
  developmentRecord?: { label: string; note: string; date?: string }[]
  milestones?: VentureMilestone[]
  openQuestions?: string[]
  featureGroups?: VentureFeatureGroup[]
  modules?: VentureModule[]
  collections?: VentureCollection[]
  themes?: string[]
  safetyNotes?: string[]
  clientScope?: {
    need: string
    wcgContribution: string[]
    deliverables: string[]
    releaseConcepts?: string[]
  }
  fashionComparison?: string
  technologyNotes?: string[]
  subRecord?: boolean
  parentSlug?: string
}

export interface Venture {
  id: string
  slug: string
  name: string
  shortDescription: string
  fullDescription: string
  classification: VentureClassification
  category: VentureCategory[]
  status: VentureStatus
  startYear: number
  relationship: WcgRelationship
  currentPhase: string
  featured: boolean
  prominence: 'primary' | 'standard' | 'compact'
  pageMode: VenturePageMode
  identityColor: string
  keyObjectives: string[]
  capabilitiesUsed: string[]
  relatedVentures?: string[]
  relatedJournal?: string[]
  /** Extra phrases used by directory and journal search. */
  searchTerms?: string[]
  officialLinks?: { label: string; url: string }[]
  lastUpdated: string
  visibility: 'public' | 'limited'
  assetStatus: AssetStatus
  record: VentureRecordSections
  /** @deprecated use pageMode */
  layoutMode?: string
}

export interface Capability {
  id: string
  title: string
  description: string
  detail: string
}

export interface CurrentWorkItem {
  id: string
  title: string
  category: string
  status: string
  ventureSlug?: string
  description: string
  updated: string
}

export interface JournalEntry {
  id: string
  slug: string
  issueNumber: string
  title: string
  category: string
  date: string
  readingTime: string
  excerpt: string
  published: boolean
}

export interface CompanyBelief {
  principle: string
  explanation: string
}

export interface OperatingStage {
  id: string
  name: string
  description: string
}

export interface ContactCategory {
  id: string
  label: string
  description: string
  href: string
}

export type FounderStoryBlock =
  | { type: 'paragraph'; content: string }
  | { type: 'list'; items: string[] }

export interface SiteMeta {
  legalName: string
  shortName: string
  tagline: string
  description: string
  founder: string
  location: string
  email: string
  instagram: string
  siteRevision: string
  documentEdition: string
}

export type DirectoryViewMode = 'index' | 'editorial' | 'status' | 'industry' | 'relationship'

export interface EcosystemEntry {
  slug: string
  name: string
  role: string
  primaryValue: string
}
