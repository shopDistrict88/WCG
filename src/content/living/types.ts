export type LivingStatus =
  | 'active'
  | 'pilot'
  | 'in-development'
  | 'planned'
  | 'long-term'
  | 'concept'
  | 'next'

export type LivingWorkKind = 'client' | 'concept'

export type PropertyType =
  | 'apartment-community'
  | 'townhome-development'
  | 'residential-development'
  | 'home-builder'
  | 'property-company'
  | 'architecture'
  | 'construction'
  | 'interior-design'
  | 'other'

export type ProjectServiceType =
  | 'branding'
  | 'website'
  | 'photography'
  | 'video'
  | 'content'
  | 'social'
  | 'property-launch'
  | 'creative-retainer'
  | 'multiple'
  | 'not-sure'

export interface LivingStatusMeta {
  id: LivingStatus
  label: string
  description: string
}

export interface LivingDivision {
  id: string
  code: string
  name: string
  status: LivingStatus
  description: string
  note?: string
  capabilities?: string[]
  potentialAreas?: string[]
  href?: string
  emphasize?: boolean
}

export interface LivingPhase {
  id: string
  number: string
  name: string
  status: LivingStatus
  description: string
  highlights?: string[]
}

export interface LivingServiceCategory {
  id: string
  name: string
  description: string
  items: string[]
}

export interface LivingPackage {
  id: string
  name: string
  priceLabel: string
  description: string
  inclusions: string[]
}

export interface LivingClientType {
  id: string
  name: string
}

export interface LivingDifferentiator {
  id: string
  title: string
  description: string
}

export interface LivingIndustry {
  id: string
  number: string
  name: string
  description: string
  href?: string
  badge?: string
  cta?: string
}

export interface LivingConceptStudy {
  id: string
  code: string
  slug: string
  title: string
  kind: LivingWorkKind
  statusLabel: string
  overview: string
  problem: string
  brandDirection: string
  improvements: string[]
  disclaimer: string
}

export type LivingLeadStatus =
  | 'new'
  | 'contacted'
  | 'meeting-scheduled'
  | 'proposal-sent'
  | 'won'
  | 'lost'
  | 'follow-up'
