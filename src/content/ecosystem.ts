import type { BuildStatus } from './build-status'

/**
 * The top-level map of what WCG builds across.
 *
 * This is the homepage's answer to "what is this company": broader than the
 * venture index and more concrete than a mission statement. Areas without a
 * dedicated destination yet link to the closest honest page rather than to a
 * placeholder.
 */
export interface EcosystemArea {
  id: string
  name: string
  status: BuildStatus
  description: string
  href: string
}

export const ecosystemStatement = {
  headline: 'More than a company.',
  body: 'WCG is building across industries, but every venture connects to the same philosophy.',
  principles: [
    'Build with clarity.',
    'Operate with intention.',
    'Create things worth keeping.',
  ],
}

export const ecosystemAreas: EcosystemArea[] = [
  {
    id: 'sports',
    name: 'Sports',
    status: 'in-development',
    description:
      'Competition, athletes, events, media, and the platform underneath them.',
    href: '/sports',
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    status: 'in-development',
    description:
      'Talent, music, film, creators, and intellectual property.',
    href: '/entertainment',
  },
  {
    id: 'living',
    name: 'Living',
    status: 'active',
    description:
      'Housing, property branding, residential experience, and long-term development.',
    href: '/living',
  },
  {
    id: 'technology',
    name: 'Technology',
    status: 'in-production',
    description:
      'Internal platforms, operating systems, and the software WCG runs on.',
    href: '/ventures',
  },
  {
    id: 'commerce',
    name: 'Commerce',
    status: 'in-production',
    description:
      'Clothing brands, consumer products, manufacturing, and the path to market.',
    href: '/ventures',
  },
  {
    id: 'media',
    name: 'Media',
    status: 'active',
    description:
      'Photography, creative direction, content, and cultural documentation.',
    href: '/capabilities',
  },
  {
    id: 'experiences',
    name: 'Experiences',
    status: 'future',
    description:
      'Events, activations, and the physical places where the rest of it meets people.',
    href: '/sports/future',
  },
]

/** The homepage sports feature. Kept here so the copy has one owner. */
export const sportsFeature = {
  eyebrow: 'Sports is coming.',
  headline: ['The game', 'is getting', 'bigger.'],
  body: 'WCG Sports is being built around competition, athletes, events, media, and culture.',
  formats: ['3v3 Basketball', '5v5 Soccer', '7v7 Football'],
  more: 'More on the way.',
  cta: { label: 'Explore WCG Sports', href: '/sports' },
  note: 'In development. No events are scheduled and nothing is open for registration.',
}
