import type { EcosystemEntry } from './types'

export const fashionEcosystem: EcosystemEntry[] = [
  {
    slug: 'kaivin',
    name: 'Kaivin',
    role: 'Premium everyday essentials',
    primaryValue: 'Fabric weight, fit, construction, restraint',
  },
  {
    slug: 'velvair-studios',
    name: 'Velvair Studios',
    role: 'Story-driven collections',
    primaryValue: 'Narrative, creative world, campaign, collection concept',
  },
  {
    slug: 'vesper-novale',
    name: 'Vesper Novale',
    role: 'Luxury menswear and womenswear',
    primaryValue: 'Refinement, tailoring, mature silhouettes, formal construction',
  },
  {
    slug: 'eternal-consequences',
    name: 'Eternal Consequences',
    role: 'Developing conceptual apparel',
    primaryValue: 'Still evolving: potential graphic or cultural direction',
  },
  {
    slug: 'bithxr',
    name: 'BITHXR',
    role: 'Alternative fashion',
    primaryValue: 'Imperfection, revelation, and emotionally expressive clothing',
  },
  {
    slug: 'divergent-studios',
    name: 'Divergent Studios',
    role: 'Experimental fashion studio',
    primaryValue: 'Familiar garments reconsidered through construction and exhibitions',
  },
]

export const technologyEcosystem = {
  summary:
    'WCG technology products serve different roles. District88 and Last Exit are external platforms. WCG HQ OS is the internal operating system. Willa is the planned intelligence layer. These may eventually connect: HQ OS as structured company data, Willa acting on that data with permission, external platforms feeding analytics back: but this is architectural direction, not a completed technical ecosystem.',
  entries: [
    {
      slug: 'district88',
      name: 'District88',
      role: 'External cultural and commerce platform',
    },
    {
      slug: 'last-exit',
      name: 'Last Exit',
      role: 'External automotive social platform',
    },
    {
      slug: 'wcg-hq-os',
      name: 'WCG HQ OS',
      role: 'Internal operating system for ventures and operations',
    },
    {
      slug: 'willa',
      name: 'Willa',
      role: 'Internal intelligence and automation layer',
    },
  ],
  connections: [
    'WCG HQ OS stores structured company information across ventures',
    'Willa may understand and act on that information with explicit permissions',
    'District88 and Last Exit are being developed as external products. Neither has a public user base on this record',
    'Operational and analytics data may eventually flow into HQ OS',
    'Willa may help monitor and coordinate ventures without replacing human judgment',
  ],
}

export const creativeEcosystem = {
  summary:
    'These projects demonstrate WCG\'s interest in human stories, visual culture, emotional expression, creative communities, and cultural documentation. They share capabilities but are not one company.',
  entries: [
    { slug: 'offstage-office', name: 'Offstage Office', focus: 'Independent artist creative and operational support' },
    { slug: 'aftermidnightstatic', name: 'Aftermidnightstatic', focus: 'Mental-health-centered creative expression' },
    { slug: 'canwejustalllove', name: 'CanWeJustAllLove', focus: 'Human connection and social reflection' },
    { slug: 'velvair-studios', name: 'Velvair Studios', focus: 'Narrative fashion and campaign worlds' },
    { slug: 'district88', name: 'District88 Culture', focus: 'Editorial and cultural programming within District88' },
    { slug: 'ora', name: 'Ora', focus: 'Character design and collectible concepts' },
    { slug: 'hour25', name: 'Hour25', focus: 'Functional beverage for intentional creative time' },
  ],
}
