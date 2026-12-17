import type { BuildStatus } from './build-status'
import { buildStatusMeta, buildStatusOrder } from './build-status'
import type { VentureStatus } from './types'
import { ventures } from './ventures'
import { sportsFormats } from './sports/formats'

/**
 * The public WCG roadmap.
 *
 * Venture and format entries are derived from their own content modules rather
 * than re-listed here, so a status can only be changed in one place. Division
 * and concept entries are declared explicitly because they have no other home.
 */

export type BuildingCategory =
  | 'division'
  | 'venture'
  | 'platform'
  | 'format'
  | 'concept'

export interface BuildingEntry {
  id: string
  name: string
  category: BuildingCategory
  status: BuildStatus
  description: string
  /** Which part of WCG owns it. */
  division: string
  /** Where it goes next, in one line. Omitted when honestly unknown. */
  direction?: string
  href?: string
}

export const buildingCategoryLabels: Record<BuildingCategory, string> = {
  division: 'Division',
  venture: 'Venture',
  platform: 'Platform',
  format: 'Format',
  concept: 'Concept',
}

/** Venture statuses describe a product lifecycle; the roadmap describes
 *  availability. This is the translation between the two vocabularies. */
const ventureStatusToBuildStatus: Record<VentureStatus, BuildStatus> = {
  active: 'active',
  'in-production': 'in-production',
  'in-development': 'in-development',
  'client-development': 'active',
  'internal-testing': 'in-production',
  sampling: 'in-production',
  'pre-launch': 'coming-soon',
  prototype: 'in-development',
  evolving: 'in-development',
  research: 'exploring',
  paused: 'future',
  archived: 'exploring',
}

const divisionEntries: BuildingEntry[] = [
  {
    id: 'div-living',
    name: 'WCG Living',
    category: 'division',
    status: 'active',
    description:
      'The housing and residential division. Studio services: property branding, websites, photography, and content: are available today.',
    division: 'Living',
    direction: 'Toward property technology, ownership, and development.',
    href: '/living',
  },
  {
    id: 'div-entertainment',
    name: 'WCG Entertainment',
    category: 'division',
    status: 'in-development',
    description:
      'Talent, media, production, and intellectual property across 34 mapped directions, beginning with a limited artist development pilot.',
    division: 'Entertainment',
    direction: 'From pilot work toward defined services and original productions.',
    href: '/entertainment',
  },
  {
    id: 'div-sports',
    name: 'WCG Sports',
    category: 'division',
    status: 'in-development',
    description:
      'Competition, athletes, events, media, and the platform underneath them. Three formats in design, none operating.',
    division: 'Sports',
    direction: 'Toward a first event that can be run properly.',
    href: '/sports',
  },
]

const platformEntries: BuildingEntry[] = [
  {
    id: 'plat-sports-platform',
    name: 'WCG Sports Platform',
    category: 'platform',
    status: 'in-development',
    description:
      'The connected system behind competition: identity, registration, brackets, results, media, and the athlete record.',
    division: 'Sports',
    direction: 'Identity and competition modules first; media and community later.',
    href: '/sports/platform',
  },
  {
    id: 'plat-command-center',
    name: 'Sports Command Center',
    category: 'platform',
    status: 'in-development',
    description:
      'The internal operations counterpart to the public sports platform, built inside the existing WCG operating system.',
    division: 'Sports',
    href: '/sports/platform',
  },
  {
    id: 'plat-property-os',
    name: 'WCG Property OS',
    category: 'platform',
    status: 'future',
    description:
      'Residential technology for the properties and operators WCG Living works with.',
    division: 'Living',
    href: '/living/vision',
  },
]

const conceptEntries: BuildingEntry[] = [
  {
    id: 'con-talent',
    name: 'WCG Talent',
    category: 'concept',
    status: 'in-development',
    description:
      'A selective representation and talent-development platform across athletes, artists, creators, and entertainers.',
    division: 'Sports & Entertainment',
    direction: 'Deliberately small. Representation is a responsibility, not a service tier.',
    href: '/sports/partners',
  },
  {
    id: 'con-studios',
    name: 'WCG Studios',
    category: 'concept',
    status: 'in-development',
    description:
      'The production division: photography, video, documentary, and campaign work for athletes, artists, brands, and WCG ventures.',
    division: 'Sports & Entertainment',
    href: '/sports/media',
  },
  {
    id: 'con-all-day',
    name: 'WCG All Day',
    category: 'concept',
    status: 'future',
    description:
      'A full-day experience combining sport, music, fashion, food, art, and creators. Not produced, scheduled, or announced.',
    division: 'Sports & Entertainment',
    href: '/sports/future',
  },
  {
    id: 'con-vault',
    name: 'WCG Vault',
    category: 'concept',
    status: 'future',
    description:
      'A collectibles and memorabilia concept built around provenance. No authentication service exists.',
    division: 'Sports & Entertainment',
    href: '/sports/future',
  },
  {
    id: 'con-gaming',
    name: 'WCG Gaming',
    category: 'concept',
    status: 'exploring',
    description:
      'Esports, gaming creators, and competitive gaming events. A direction, not a project.',
    division: 'Sports & Entertainment',
    href: '/sports/future',
  },
  {
    id: 'con-athletic-club',
    name: 'WCG Athletic Club',
    category: 'concept',
    status: 'long-term',
    description:
      'A facility combining courts, training, recovery, content production, retail, and community. WCG owns no property and has no site.',
    division: 'Sports',
    direction: 'The furthest-out thing WCG publishes, published as exactly that.',
    href: '/sports/future',
  },
]

const formatEntries: BuildingEntry[] = sportsFormats.map((format) => ({
  id: `fmt-${format.slug}`,
  name: `${format.sport} ${format.format}`,
  category: 'format' as const,
  status: format.status,
  description: format.tagline,
  division: 'Sports',
  href: `/sports/${format.slug}`,
}))

const ventureEntries: BuildingEntry[] = ventures
  .filter((v) => v.visibility === 'public' && v.status !== 'archived' && v.status !== 'paused')
  .map((v) => ({
    id: `ven-${v.slug}`,
    name: v.name,
    category: 'venture' as const,
    status: ventureStatusToBuildStatus[v.status],
    description: v.shortDescription,
    division: 'Ventures',
    href: `/ventures/${v.slug}`,
  }))

export const buildingEntries: BuildingEntry[] = [
  ...divisionEntries,
  ...formatEntries,
  ...platformEntries,
  ...ventureEntries,
  ...conceptEntries,
]

export const buildingIntro = {
  headline: 'Building.',
  lead: 'Not everything has a name yet.',
  paragraphs: [
    'This is the public record of what Wilson Collective Group is working on: what is operating, what is under construction, and what is only a direction.',
    'Most companies publish the finished things and stay quiet about the rest. WCG publishes the rest as well, because the rest is what the company actually is most of the time. Every entry carries an accurate label. Nothing here gets a better status than it has earned.',
  ],
}

export function entriesByStatus(status: BuildStatus): BuildingEntry[] {
  return buildingEntries.filter((e) => e.status === status)
}

export function groupedBuildingEntries() {
  return buildStatusOrder
    .map((status) => ({
      status,
      meta: buildStatusMeta[status],
      entries: entriesByStatus(status),
    }))
    .filter((group) => group.entries.length > 0)
}
