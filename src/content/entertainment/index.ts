import type {
  ArtistCaseStudy,
  CrossBranchRelationship,
  CurrentWorkItem,
  EntertainmentArchiveCategory,
  EntertainmentArchiveRecord,
  EntertainmentPhase,
  EntertainmentStatus,
  EntertainmentStatusMeta,
  ExplorationArea,
} from './types'

export const entertainmentMeta = {
  name: 'WCG Entertainment',
  descriptor: 'Talent, Media, Production & Intellectual Property',
  parent: 'Wilson Collective Group',
  divisionLine: 'WCG Entertainment is a division of Wilson Collective Group.',
  location: 'Raleigh, North Carolina',
  phaseLabel: 'PHASE 01: ARTIST DEVELOPMENT PILOT',
  recordId: 'ENT-001',
  lastUpdated: '2026-09',
  verticalCount: 34,
} as const

/**
 * The four-state status system. This is the credibility mechanism for the whole
 * branch: every vertical carries one, and the matrix page explains them.
 */
export const entertainmentStatusMeta: Record<EntertainmentStatus, EntertainmentStatusMeta> = {
  active: {
    id: 'active',
    label: 'Active',
    shortLabel: 'Active',
    description: 'Work WCG is doing today.',
    matrixNote:
      'Operating now, with real output. If it is labelled active, we can point to the work.',
  },
  pilot: {
    id: 'pilot',
    label: 'Pilot',
    shortLabel: 'Pilot',
    description: 'Running with a small number of real people and projects.',
    matrixNote:
      'Live but deliberately limited. We are testing the process before we make it a service.',
  },
  developing: {
    id: 'developing',
    label: 'Developing',
    shortLabel: 'Developing',
    description: 'Being actively built toward, not yet offered.',
    matrixNote:
      'We are building the capability: relationships, systems, or skill: but it is not something you can hire us for.',
  },
  future: {
    id: 'future',
    label: 'Future',
    shortLabel: 'Future',
    description: 'A direction on the map. Not operational.',
    matrixNote:
      'On the map because it is where this leads. Not staffed, not funded, not available.',
  },
}

export const entertainmentNavLinks = [
  { label: 'Overview', href: '/entertainment' },
  { label: 'The System', href: '/entertainment/system' },
  { label: 'Artist Development', href: '/entertainment/artists' },
  { label: 'Work', href: '/entertainment/work' },
  { label: 'Request Access', href: '/entertainment/apply' },
] as const

/* ------------------------------------------------------------------ */
/* Positioning copy                                                    */
/* ------------------------------------------------------------------ */

export const entertainmentIntro =
  'WCG Entertainment is Wilson Collective Group\'s talent, media, and intellectual-property division. We develop artists, produce work, build the digital and physical infrastructure around them, and look for the point where a project becomes a property. Music is where we started. It is not the boundary.'

export const ecosystemStatements = [
  'An artist can become a brand.',
  'A creator can become a company.',
  'A song can become a visual world.',
  'A character can become an IP.',
  'A community can become a platform.',
  'A performance can become an experience.',
  'An idea can become an entire entertainment property.',
]

export const ecosystemBody = [
  'WCG Entertainment is being built as a multidisciplinary division rather than a single-service business. We work across talent, media, production, technology, experiences, and intellectual property: because those things are already connected everywhere except on a company org chart.',
  'A record needs a visual world. A visual world needs photography and direction. Direction needs someone who has built brands before. A brand needs product, and product needs sourcing and fulfilment. An audience becomes a community, and a community is a platform problem. None of that is a detour from music. It is what music is attached to.',
  'WCG already builds in most of those areas. Entertainment is the branch where they point at the same person.',
]

export const philosophyStatement = {
  headline: ['Talent is everywhere.', "Infrastructure isn't."],
  paragraphs: [
    'There are talented artists everywhere. There are talented creators, filmmakers, designers, producers, photographers, and storytellers everywhere. Access to tools stopped being the constraint years ago.',
    'What is usually missing is the structure around the talent: the identity, the plan, the team, the digital infrastructure, the ability to turn attention into a business. Most independent artists are not short on ability. They are short on everything that surrounds it.',
    'WCG wants to build that infrastructure. Not for everyone, and not all at once. For the people and projects where we see something worth building.',
  ],
}

export const rangeStatement = {
  headline: 'Range is not a lack of focus. Focus is the process of building.',
  paragraphs: [
    'Thirty-four directions is not a promise to launch thirty-four companies. The vision is broad on purpose; execution is narrow on purpose.',
    'Build one. Prove it. Learn from it. Build the next one. Connect the pieces. That sequence is slower than an announcement and it is the only version that produces a company rather than a portfolio of press releases.',
  ],
}

export const mapNotComplete = {
  headline: "The map isn't complete.",
  paragraphs: [
    'Thirty-four verticals is where our thinking currently sits, not a ceiling. Entertainment keeps producing new categories, and a company that fixes its map too early ends up defending it instead of using it.',
    'These are areas we are watching. Some will matter. Most will not. None of them are things WCG does today.',
  ],
}

export const currentPriorities = [
  'Build the Entertainment branch as a real part of WCG.',
  'Work with a small number of artists rather than a roster.',
  'Run the artist development pilot end to end.',
  'Give the first artists meaningful creative and strategic support at no cost.',
  'Document the process while it happens.',
  'Turn completed work into published case studies.',
  'Build relationships with producers, photographers, videographers, designers, and creators.',
  'Turn what works into repeatable systems.',
  'Convert proven systems into paid services, management relationships, and original productions.',
]

export const entertainmentLegalNote =
  'WCG Entertainment currently provides creative direction, branding, digital, photography, content, strategy, and release-planning support. It is not a record label, music publisher, licensed talent agency, management company, promoter, distributor, or investment firm. Verticals marked Developing or Future describe direction, not available services.'

export const pilotTerms = [
  'The first round of artist development work is done at no cost.',
  'This is not charity and it is not a favour. WCG needs real projects to build genuine experience, working systems, and publishable case studies.',
  'The artist gets creative and strategic resources they would otherwise have to assemble alone.',
  'Both sides are building something they do not have yet.',
  'Participation is selective, and the intake is deliberately long.',
]

/* ------------------------------------------------------------------ */
/* Roadmap                                                             */
/* ------------------------------------------------------------------ */

export const entertainmentPhases: EntertainmentPhase[] = [
  {
    id: 'ent-phase-01',
    number: '01',
    name: 'Artist Development',
    status: 'pilot',
    description:
      'Work directly with a small number of independent artists across identity, creative direction, digital infrastructure, content, and release planning. Learn the work by doing it.',
    highlights: ['Real projects', 'Documented process', 'Case studies', 'Relationships'],
  },
  {
    id: 'ent-phase-02',
    number: '02',
    name: 'Production',
    status: 'developing',
    description:
      'Build repeatable production capability: photography, video, and campaign work that does not have to be reassembled from scratch for every project.',
    highlights: ['Music video', 'Photography', 'Campaigns'],
  },
  {
    id: 'ent-phase-03',
    number: '03',
    name: 'Services',
    status: 'developing',
    description:
      'Turn what proved out in the pilot into defined paid services for artists, producers, and creators who want the infrastructure without the pilot.',
  },
  {
    id: 'ent-phase-04',
    number: '04',
    name: 'Representation',
    status: 'future',
    description:
      'Take on career-level responsibility for a small number of artists and creators, where the relationship and the results justify it.',
  },
  {
    id: 'ent-phase-05',
    number: '05',
    name: 'Originals',
    status: 'future',
    description:
      'Produce work WCG owns: films, series, events, and characters: rather than only work made for other people.',
  },
  {
    id: 'ent-phase-06',
    number: '06',
    name: 'Properties',
    status: 'future',
    description:
      'Develop and license intellectual property across formats, and invest directly in entertainment projects and companies.',
  },
]

/* ------------------------------------------------------------------ */
/* Current work: real projects only                                   */
/* ------------------------------------------------------------------ */

export const entertainmentCurrentWork: CurrentWorkItem[] = [
  {
    id: 'artist-pilot',
    code: 'IN PRODUCTION / 01',
    name: 'Artist Development Pilot',
    status: 'pilot',
    description:
      'A limited first round of artist development work with independent musicians: identity, creative direction, digital infrastructure, content, and release planning, at no cost, documented as it happens.',
    href: '/entertainment/artists',
  },
  {
    id: 'offstage-office',
    code: 'IN PRODUCTION / 02',
    name: 'Offstage Office',
    status: 'active',
    description:
      'The WCG venture built around independent artist services: the back office musicians should not have to assemble alone. Service structure, the artist website system, and the first client workflow are in production.',
    href: '/ventures/offstage-office',
  },
  {
    id: 'creative-direction-work',
    code: 'IN PRODUCTION / 03',
    name: 'Creative Direction & Photography',
    status: 'pilot',
    description:
      'Visual identity, art direction, and photography for pilot artists. The capability WCG brought into entertainment rather than one it had to learn.',
    href: '/entertainment/system#creative-direction',
  },
  {
    id: 'branch-infrastructure',
    code: 'IN PRODUCTION / 04',
    name: 'Entertainment Infrastructure',
    status: 'active',
    description:
      'The systems behind the division: the intake, the access-controlled onboarding, the application records, and the internal review process this page sits on top of.',
  },
]

/* ------------------------------------------------------------------ */
/* Cross-branch relationships                                          */
/* ------------------------------------------------------------------ */

export const crossBranchRelationships: CrossBranchRelationship[] = [
  {
    id: 'x-fashion',
    code: '01',
    partner: 'Entertainment × Fashion',
    status: 'active',
    description:
      'WCG builds clothing brands and now works with artists. This is the one crossover that already functions in both directions: campaigns, editorials, styling, and eventual capsules between WCG fashion ventures and the artists we work with.',
    examples: ['Kaivin', 'Velvair Studios', 'Vesper Novale'],
    href: '/ventures',
  },
  {
    id: 'x-offstage',
    code: '02',
    partner: 'Entertainment × Offstage Office',
    status: 'active',
    description:
      'Offstage Office is the WCG venture built specifically for independent artist services. Entertainment is the division around it: the strategy, creative direction, and long-term ambition that a service company alone does not carry.',
    examples: ['Artist services', 'Artist website system', 'Client workflow'],
    href: '/ventures/offstage-office',
  },
  {
    id: 'x-district88',
    code: '03',
    partner: 'Entertainment × District88',
    status: 'developing',
    description:
      'District88 is being built as a cultural platform across sneakers, fashion, photography, commerce, and community. Artists and creators are already part of that culture: the connection is obvious and the platform is still in development.',
    examples: ['Creators', 'Community', 'Culture', 'Events'],
    href: '/ventures/district88',
  },
  {
    id: 'x-ip',
    code: '04',
    partner: 'Entertainment × Original IP',
    status: 'developing',
    description:
      'Ora is an existing WCG character concept explored across figures, colourways, and packaging. It is the clearest proof that WCG already thinks in properties rather than products: which is the same instinct entertainment IP requires.',
    examples: ['Ora', 'Characters', 'Collectibles'],
    href: '/ventures/ora',
  },
  {
    id: 'x-technology',
    code: '05',
    partner: 'Entertainment × Technology',
    status: 'future',
    description:
      'WCG builds software, and Willa is the planned intelligence layer across the company. Fan platforms, artist apps, and creator tools are a plausible extension of that: and none of it is in development.',
    examples: ['Willa', 'Fan platforms', 'Artist apps'],
    href: '/ventures/willa',
  },
  {
    id: 'x-sports',
    code: '06',
    partner: 'Entertainment × Sports',
    status: 'developing',
    description:
      'Sports and Entertainment are two branches of the same division. Athletes, artists, and creators share the same infrastructure problem: and the crossover projects only exist because both sit inside one company.',
    examples: ['Talent', 'Media', 'Events', 'Culture'],
    href: '/sports/culture',
  },
  {
    id: 'x-living',
    code: '07',
    partner: 'Entertainment × WCG Living',
    status: 'future',
    description:
      'WCG Living is the housing and residential division. Where entertainment eventually needs physical space: studios, venues, installations, residencies: the two branches meet. This is a long-term idea, not a plan.',
    examples: ['Spaces', 'Events', 'Residencies'],
    href: '/living',
  },
]

/* ------------------------------------------------------------------ */
/* Explorations: watched, not committed                               */
/* ------------------------------------------------------------------ */

export const explorationAreas: ExplorationArea[] = [
  { id: 'animation', name: 'Animation', status: 'future' },
  { id: 'theater', name: 'Theater', status: 'future' },
  { id: 'talent-academies', name: 'Talent Academies', status: 'future' },
  { id: 'creator-education', name: 'Creator Education', status: 'developing' },
  { id: 'music-technology', name: 'Music Technology', status: 'future' },
  { id: 'virtual-production', name: 'Virtual Production', status: 'future' },
  { id: 'ar', name: 'AR Experiences', status: 'future' },
  { id: 'vr', name: 'VR Entertainment', status: 'future' },
  { id: 'collectibles', name: 'Collectibles', status: 'developing' },
  { id: 'character-development', name: 'Character Development', status: 'developing' },
  { id: 'publishing', name: 'Publishing', status: 'future' },
  { id: 'books', name: 'Books', status: 'future' },
  { id: 'comics', name: 'Comics', status: 'future' },
  { id: 'audio-entertainment', name: 'Audio Entertainment', status: 'future' },
  { id: 'digital-radio', name: 'Digital Radio', status: 'future' },
  { id: 'festival-production', name: 'Festival Production', status: 'future' },
  { id: 'nightlife', name: 'Nightlife Concepts', status: 'future' },
  { id: 'hospitality', name: 'Hospitality Entertainment', status: 'future' },
  { id: 'entertainment-real-estate', name: 'Entertainment Real Estate', status: 'future' },
  { id: 'creative-coworking', name: 'Creative Coworking', status: 'future' },
  { id: 'production-equipment', name: 'Production Equipment', status: 'future' },
  { id: 'studio-rental', name: 'Studio Rental', status: 'future' },
  { id: 'sound-design', name: 'Sound Design', status: 'future' },
  { id: 'post-production', name: 'Post-Production', status: 'developing' },
  { id: 'vfx', name: 'VFX', status: 'future' },
  { id: 'motion-graphics', name: 'Motion Graphics', status: 'developing' },
  { id: 'set-design', name: 'Set Design', status: 'future' },
  { id: 'styling', name: 'Costume & Styling', status: 'developing' },
  { id: 'entertainment-technology', name: 'Entertainment Technology', status: 'future' },
  { id: 'fan-commerce', name: 'Fan Commerce', status: 'developing' },
  { id: 'digital-collectibles', name: 'Digital Collectibles', status: 'future' },
  { id: 'interactive-storytelling', name: 'Interactive Storytelling', status: 'future' },
  { id: 'original-games', name: 'Original Games', status: 'future' },
  { id: 'original-characters', name: 'Original Characters', status: 'developing' },
  { id: 'original-universes', name: 'Original Universes', status: 'future' },
]

/* ------------------------------------------------------------------ */
/* Archive taxonomy: populated only by real completed work            */
/* ------------------------------------------------------------------ */

export const entertainmentArchiveCategoryLabels: Record<EntertainmentArchiveCategory, string> = {
  artists: 'Artists',
  music: 'Music',
  film: 'Film',
  creators: 'Creators',
  events: 'Events',
  fashion: 'Fashion',
  ip: 'IP',
  experiences: 'Experiences',
  originals: 'Originals',
}

/**
 * Intentionally empty. The pilot is underway; nothing is finished. Filing
 * invented work here would defeat the purpose of the status system.
 */
export const entertainmentArchiveRecords: EntertainmentArchiveRecord[] = []

export const entertainmentArchiveEmptyState = {
  headline: 'The archive is just beginning.',
  body: 'Entertainment work enters this record once it is finished and the people involved have agreed to publish it. The first artist development projects are underway. Nothing is filed yet.',
  note: 'Completed entertainment records will also be filed in the main WCG Archive.',
}

/**
 * Also intentionally empty. Case studies require completed work and written
 * consent from the artist.
 */
export const artistCaseStudies: ArtistCaseStudy[] = []

export const caseStudyEmptyState = {
  headline: 'Case studies in development.',
  body: 'The first artist development projects are in progress. Each one is being documented from the intake forward: starting point, creative direction, build, release, and result.',
  note: 'Nothing is published without the artist agreeing to it in writing.',
  slots: ['Artist / 001', 'Artist / 002', 'Artist / 003'],
}

/* ------------------------------------------------------------------ */
/* Journal                                                             */
/* ------------------------------------------------------------------ */

/** Display codes for the Entertainment journal entries, resolved against the journal. */
export const entertainmentJournalRefs = [
  { code: 'ENT / 001', slug: 'why-music-keeps-finding-its-way-into-wcg' },
  { code: 'ENT / 002', slug: 'offstage' },
  { code: 'ENT / 003', slug: 'i-dont-want-wcg-entertainment-to-look-like-everyone-else' },
] as const

export { entertainmentVerticals, verticalGroups, getVerticalsByGroup, getVertical } from './verticals'
export {
  intakeChapters,
  totalIntakeChapters,
  totalIntakeQuestions,
  intakeIdentityFields,
  getChapter,
} from './intake'
export { applicationStatusLabels } from './types'
export type {
  AccessCodeRecord,
  AccessCodeStatus,
  ApplicationStatus,
  ArtistApplication,
  ArtistCaseStudy,
  CrossBranchRelationship,
  CurrentWorkItem,
  EntertainmentArchiveCategory,
  EntertainmentArchiveRecord,
  EntertainmentPhase,
  EntertainmentStatus,
  EntertainmentStatusMeta,
  EntertainmentVertical,
  ExplorationArea,
  IntakeChapter,
  IntakeFieldKind,
  IntakeQuestion,
  UploadedAsset,
  VerticalGroup,
  VerticalGroupId,
} from './types'
