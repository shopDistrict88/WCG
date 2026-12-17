/**
 * WCG Sports & Entertainment: the sports branch.
 *
 * Entertainment already has its own content module under src/content/entertainment.
 * These two branches form one division; the crossover material lives here because
 * sports is the newer half and the intersection is its strongest argument.
 */

export const sportsMeta = {
  name: 'WCG Sports',
  divisionName: 'WCG Sports & Entertainment',
  descriptor: 'Competition, Athletes, Events, Media & Culture',
  parent: 'Wilson Collective Group',
  divisionLine: 'WCG Sports is a division of Wilson Collective Group.',
  location: 'Raleigh, North Carolina',
  phaseLabel: 'PHASE 01: IN DEVELOPMENT',
  recordId: 'SP-001',
  lastUpdated: '2026-09',
  formatCount: 3,
} as const

export const sportsNavLinks = [
  { label: 'Overview', href: '/sports' },
  { label: 'Basketball 3V3', href: '/sports/basketball' },
  { label: 'Soccer 5V5', href: '/sports/soccer' },
  { label: 'Football 7V7', href: '/sports/football' },
  { label: 'Events', href: '/sports/events' },
  { label: 'Athletes', href: '/sports/athletes' },
  { label: 'Future Sports', href: '/sports/future' },
] as const

/* ------------------------------------------------------------------ */
/* Positioning                                                         */
/* ------------------------------------------------------------------ */

export const sportsHero = {
  eyebrow: 'WCG Sports & Entertainment',
  title: ['Sports.', 'Built different.'],
  lead: 'WCG is building a new sports platform centred on competition, culture, athletes, media, and experiences.',
  body: 'From small-sided competition to athlete development, tournaments, content, events, and everything surrounding the game.',
  primaryCta: { label: 'Explore Sports', href: '#formats' },
  secondaryCta: { label: 'Partner With WCG', href: '/sports/partners' },
}

export const divisionPositioning = {
  headline: 'Building the business, culture, and infrastructure around the people who play, create, and entertain.',
  body: 'Sports is more than the game. Entertainment is more than the stage. WCG builds the systems, brands, media, products, and experiences around both.',
}

/** The seven areas the combined division is being built around. */
export const divisionAreas = [
  'Talent',
  'Sports',
  'Media',
  'Events',
  'Commerce',
  'Experiences',
  'Ventures',
]

export const notAnAgency = {
  headline: 'This is not an agency.',
  paragraphs: [
    'An agency sells its time. A venture studio builds things that keep operating after the invoice. WCG Sports & Entertainment is being built as the second kind: a division that owns formats, produces events, runs the platform underneath them, and builds businesses around the people involved.',
    'The distinction is not a marketing preference. It determines what gets built first. An agency would start by selling services. WCG is starting by building the competition formats, the athlete record, and the operating system, because those are the things that compound.',
  ],
}

export const sportsPriorities = [
  'Design the three competitive formats properly before running any of them.',
  'Build the athlete and team record as the foundation rather than a feature.',
  'Architect event operations as one connected system instead of five tools.',
  'Develop the media layer using capability WCG already has.',
  'Establish the safety, officiating, and compliance workflows youth competition requires.',
  'Run a first event only when it can be run well.',
  'Publish results and rankings only once they are real.',
]

/** Display codes for the Sports journal entries, resolved against the journal. */
export const sportsJournalRefs = [
  { code: 'SP / 001', slug: 'why-i-keep-coming-back-to-sports' },
  { code: 'SP / 002', slug: '3v3-5v5-7v7' },
  { code: 'SP / 003', slug: 'the-athlete-has-to-come-first' },
] as const

export { buildStatusMeta, buildStatusOrder, buildStatusIntro } from '../build-status'
export type { BuildStatus, BuildStatusMeta } from '../build-status'

export {
  sportsFormats,
  formatsBySlug,
  getSportsFormat,
  futureFormats,
  futureFormatsIntro,
  gameModelIntro,
  statModels,
  gameRecordFields,
} from './formats'

export {
  allDayComponents,
  allDayNote,
  athleteBrandPipeline,
  athleteBrandProjects,
  athleteBrandsIntro,
  athleteBrandsNote,
  athleteCardConcept,
  athleteProfileSections,
  athletesIntro,
  brandsSportsIntro,
  brandsSportsServices,
  campaignFormula,
  commandCenterIntro,
  commandCenterMetrics,
  commandCenterModules,
  communityCapabilities,
  communityIntro,
  crossoverArguments,
  crossoverBody,
  crossoverProjects,
  crossoverStatement,
  divisionLinks,
  ecosystemActors,
  eventConcepts,
  eventStages,
  eventStructureIntro,
  eventsIntro,
  experienceTypes,
  experiencesIntro,
  facilityIntro,
  facilityNote,
  facilityZones,
  gamingAreas,
  gamingIntro,
  gamingNote,
  mediaFormats,
  mediaProperties,
  mediaPropertiesNote,
  noFakeDataNote,
  operationalLayers,
  operationsIntro,
  partnerCategories,
  partnerOpportunities,
  partnersNote,
  platformAudiences,
  platformBody,
  platformIntro,
  platformModules,
  platformStatement,
  rankingsIntro,
  roleCapabilities,
  sportsLegalNote,
  sportsMediaIntro,
  sportsPillars,
  studioServices,
  studiosIntro,
  talentCategories,
  talentIntro,
  talentServices,
  teamManagement,
  teamProfileFields,
  teamsIntro,
  vaultCategories,
  vaultFeatures,
  vaultIntro,
  vaultNote,
  willaCapabilities,
  willaExample,
  willaIntro,
  willaNote,
  youthComplianceNote,
} from './platform'

export type {
  CapabilityGroup,
  CrossoverProject,
  DivisionLink,
  EcosystemActor,
  EventConcept,
  EventStage,
  FutureFormat,
  ManagementCapability,
  MediaProperty,
  OperationalLayer,
  PartnerCategory,
  PlatformModule,
  ProfileField,
  ProfileSection,
  ServiceArea,
  SportsFormat,
  SportsFormatSlug,
  SportsPillar,
  StatModel,
} from './types'
