import type { SiteMeta, VentureStatus } from './types'

export const siteMeta: SiteMeta = {
  legalName: 'Wilson Collective Group LLC',
  shortName: 'WCG',
  tagline: 'Independent venture studio',
  description:
    'Wilson Collective Group is a Raleigh-based venture studio building brands, products, platforms, and systems across culture, technology, commerce, sports, entertainment, and housing.',
  founder: 'Devin Wilson',
  location: 'Raleigh, North Carolina',
  email: 'support@wilsoncollectivegroup.com',
  instagram: 'https://www.instagram.com/wilsoncollectivegroupllc/',
  siteRevision: '2026.08.04',
  documentEdition: 'Public Edition 02',
}

export const classificationLabels: Record<string, string> = {
  'flagship-venture': 'Flagship Venture',
  'active-venture': 'Active Venture',
  'venture-in-development': 'Venture in Development',
  'internal-platform': 'Internal Platform',
  'creative-initiative': 'Creative Initiative',
  'experimental-concept': 'Experimental Concept',
  'client-partnership': 'Client Partnership',
  'selected-client-work': 'Selected Client Work',
  'sub-brand': 'Sub-brand',
  'archived-research': 'Archived Research',
  'future-exploration': 'Future Exploration',
}

export const statusLabels: Record<string, string> = {
  active: 'Active',
  'in-production': 'In Production',
  'in-development': 'In Development',
  research: 'Research',
  'pre-launch': 'Pre-Launch',
  sampling: 'Sampling',
  prototype: 'Prototype',
  'internal-testing': 'Internal Testing',
  'client-development': 'Client Development',
  paused: 'Paused',
  archived: 'Archived',
  evolving: 'Evolving',
}

/** Mega-menu stages mapped onto the more specific venture statuses in the directory. */
export const ventureStageMap: Record<string, VentureStatus[]> = {
  active: ['active', 'evolving'],
  'in-production': ['in-production', 'sampling'],
  'in-development': ['in-development', 'prototype', 'client-development', 'pre-launch', 'internal-testing'],
  exploring: ['research'],
  archived: ['archived', 'paused'],
}

export const ventureStageLabels: Record<string, string> = {
  active: 'Active',
  'in-production': 'In Production',
  'in-development': 'In Development',
  exploring: 'Exploring',
  archived: 'Archived',
}

export const relationshipLabels: Record<string, string> = {
  'wcg-flagship': 'WCG Flagship Venture',
  'wcg-owned': 'WCG-Owned Venture',
  'wcg-internal-platform': 'WCG Internal Platform',
  'wcg-internal-ai': 'WCG Internal Artificial Intelligence Platform',
  'wcg-creative-initiative': 'WCG Creative Initiative',
  'wcg-experimental': 'WCG Experimental Concept',
  'wcg-sub-brand': 'WCG Sub-Brand',
  'wcg-client-partnership': 'WCG Client Partnership',
  'wcg-client-project': 'WCG Selected Client Work',
  'wcg-research': 'WCG Research Project',
  'wcg-archived': 'WCG Archived Concept',
}

export const categoryLabels: Record<string, string> = {
  fashion: 'Fashion',
  technology: 'Technology',
  culture: 'Culture',
  photography: 'Photography',
  community: 'Community',
  'consumer-product': 'Consumer Products',
  'business-software': 'Business Software',
  ai: 'Artificial Intelligence',
  commerce: 'Commerce',
  automotive: 'Automotive',
  'mental-health': 'Mental Health',
  'creative-services': 'Creative Services',
}

export const pageModeLabels: Record<string, string> = {
  platform: 'Platform Record',
  fashion: 'Fashion Record',
  cultural: 'Cultural Record',
  'product-concept': 'Product Concept Record',
  'client-case-study': 'Client Case Study',
  photography: 'Photography Record',
}

export const venturesIntroCopy = `Wilson Collective Group does not operate one type of company. Projects vary because the same building capabilities can be applied across different industries: a clothing venture may begin with a garment problem, a software venture with an operational problem, a cultural project with a human need. WCG provides strategy, design, development, systems and long-term support, but every project is expected to develop its own identity. This directory is a record of active companies, internal products, client partnerships, experiments and ideas still being tested.`

export const clientWorkIntroCopy = `WCG occasionally works with outside founders and creators when the company can contribute beyond a single deliverable. The strongest partnerships involve product thinking, identity, digital development, operations and long-term direction. Client work is shown here as client work: not as WCG-owned ventures.`
