import type { Venture } from '../types'

/**
 * Public content record for BITHXR.
 *
 * The public website is file-based. This module is the venture record,
 * the editorial page copy, and the extension slots for later work.
 * The internal OS brand store is separate operational data and is not
 * seeded with team, cost, or manufacturing records that do not exist.
 *
 * Nothing in this file is a confirmed product, price, or release.
 */

export const bithxrPublicationDate = '2026-12-17'

export const BITHXR_SERIES = 'BITHXR — Development Notes'

export const bithxrJournalSlugs = [
  'beauty-beyond-the-surface-introducing-bithxr',
  'the-art-of-imperfection-bithxr',
  'building-a-brand-beyond-definition-bithxr',
] as const

/** Kinds of record the venture page can carry later. Empty until something is real. */
export type BithxrExtensionKind =
  | 'collection'
  | 'lookbook'
  | 'campaign'
  | 'development-note'
  | 'garment-concept'
  | 'artist-collaboration'
  | 'photographer-collaboration'
  | 'music-project'
  | 'interview'
  | 'film'
  | 'exhibition'
  | 'release'
  | 'community-submission'
  | 'research'
  | 'material-study'
  | 'manufacturing-update'
  | 'retrospective'
  | 'packaging'
  | 'documentation'
  | 'milestone'
  | 'press'
  | 'stockist'
  | 'storefront'
  | 'newsletter'

export interface BithxrExtensionRecord {
  kind: BithxrExtensionKind
  slug: string
  title: string
  summary: string
  status: 'draft' | 'published'
  href?: string
}

/** Published extensions only. The page renders nothing when this is empty. */
export const bithxrExtensions: BithxrExtensionRecord[] = []

export const bithxrEditorial = {
  wordmark: 'BITHXR',
  legalName: 'Beauty In The Heart Of The Revealer',
  parentLine: 'A Wilson Collective Group venture',
  categoryLabel: 'Fashion & Culture',
  businessModel: 'Independent fashion label',
  ownership: 'Wilson Collective Group',
  statements: {
    primary: 'Beauty is not always found on the surface.',
    secondary: 'What we reveal is not always what the world expects to see.',
    hero: 'An exploration of the things we hide, the identities we construct, and the beauty that exists beyond what can be seen.',
    close: 'Not everything beautiful is meant to be understood at first glance.',
  },
  name: {
    heading: 'The meaning of the name.',
    beauty:
      'Beauty does not refer exclusively to physical attractiveness. It represents authenticity, complexity, individuality, emotional honesty, and the significance found within things that are imperfect.',
    heart:
      'The heart is the internal world of a person: experiences, memories, contradictions, insecurities, beliefs, and aspirations.',
    revealer:
      'The revealer is the person who chooses to express that internal world rather than conceal it.',
    together:
      'Together, Beauty In The Heart Of The Revealer is the belief that beauty can emerge when someone allows themselves to be understood beyond their external appearance. The brand explores the distance between who someone is, how they perceive themselves, and how the world perceives them. Clothing becomes the physical expression of that distance.',
    passage:
      'There is beauty in the things we are taught to hide. In the imperfections we attempt to correct. In the memories that shape us, the contradictions we carry, and the parts of ourselves that cannot be explained through appearance alone. Beauty In The Heart Of The Revealer exists to explore those things.',
    note: 'The name is a position, not a caption. A garment does not have to explain the philosophy in order to belong to it.',
  },
  introduction: {
    heading: 'Beyond what is seen.',
    paragraphs: [
      'BITHXR is an independent fashion venture exploring the relationship between identity and perception. Through alternative silhouettes, experimental graphics, distressed textures, and emotionally driven design, the brand examines the beauty found within imperfection.',
      'Developed under Wilson Collective Group, BITHXR approaches clothing as a creative medium rather than simply a commercial product. Each garment becomes an opportunity to express something personal, unconventional, or difficult to articulate.',
      'The brand is intended for individuals who do not see themselves reflected in traditional definitions of beauty, style, or belonging.',
    ],
  },
  collective: {
    heading: 'Why Wilson Collective Group is building it.',
    paragraphs: [
      'Wilson Collective Group is not intended to operate inside one industry, one aesthetic, or one audience. Its fashion ventures are separate interpretations of design, culture, identity, and commerce.',
      'Where other ventures may explore refinement, minimalism, contemporary luxury, or conceptual streetwear, BITHXR is the place for rawness, imperfection, emotional expression, and alternative culture. Experimentation is the point of the room, not a risk to be designed out of it.',
      'The venture exists so the company can build a brand with its own reason to exist, rather than launch another product line under a borrowed name. BITHXR is not a collection inside another clothing brand. It is its own creative identity.',
    ],
    explores: [
      'Independent fashion development',
      'Alternative consumer communities',
      'Emotionally driven storytelling',
      'Experimental garment construction',
      'Graphic design as a narrative medium',
      'Creative photography and filmmaking',
      'Cultural publishing',
      'Limited-edition product development',
      'Direct-to-consumer fashion',
      'Artist and musician collaborations',
      'Physical and digital brand experiences',
      'Community-led creative expression',
    ],
  },
  philosophy: {
    heading: 'Beauty was never meant to be uniform.',
    pillars: [
      {
        numeral: 'I',
        title: 'Imperfection',
        body: 'Imperfection is not something that must always be corrected. It can represent history, individuality, experience, and character.',
      },
      {
        numeral: 'II',
        title: 'Revelation',
        body: 'Self-expression is a process of revealing aspects of ourselves that are otherwise difficult to communicate.',
      },
      {
        numeral: 'III',
        title: 'Individuality',
        body: 'Personal identity should not be limited by established expectations of appearance, fashion, or cultural belonging.',
      },
      {
        numeral: 'IV',
        title: 'Contradiction',
        body: 'Human beings are complex. Beauty and discomfort, confidence and insecurity, darkness and tenderness can coexist.',
      },
    ],
  },
  language: {
    heading: 'The creative language.',
    intro:
      'Distress is not a substitute for design. A washed fabric, a raw hem, or an unfinished graphic only belongs here when it says something about the garment: how it is made, how it will age, or what it is willing to show.',
    materials: [
      'Washed black fabrics',
      'Faded charcoal tones',
      'Bone and off-white garments',
      'Muted burgundy accents',
      'Distressed graphics',
      'Weathered typography',
      'Hand-drawn illustrations',
      'Unconventional garment proportions',
      'Oversized silhouettes',
      'Layered construction',
      'Exposed stitching',
      'Raw hems',
      'Vintage-inspired washes',
      'Experimental printing techniques',
      'Reconstructed garments',
      'Heavyweight fabrics',
      'Alternative music references',
      'Analog photography',
      'Photocopied editorial textures',
      'Archival visual treatments',
    ],
  },
  objects: {
    heading: 'Objects of expression.',
    intro:
      'These are categories under exploration. They are not a collection, a price list, or a production schedule. No manufacturer, inventory quantity, or release date has been confirmed.',
    categories: [
      {
        title: 'Graphic garments',
        body: 'Experimental graphic T-shirts, long sleeves, and expressive visual compositions.',
      },
      {
        title: 'Outerwear',
        body: 'Oversized hoodies, distressed sweatshirts, layered pieces, and unconventional outerwear silhouettes.',
      },
      {
        title: 'Bottoms',
        body: 'Baggy trousers, washed denim, experimental pants, and alternative silhouettes.',
      },
      {
        title: 'Accessories',
        body: "Jewelry, headwear, bags, belts, and smaller objects that extend the brand's visual identity.",
      },
      {
        title: 'Vintage explorations',
        body: 'Garments inspired by aging, archival clothing, natural wear, fading, and the physical passage of time.',
      },
    ],
    conceptNote:
      'Working identifiers from the development file. They mark concepts, not confirmed garments, specifications, or inventory.',
    conceptRefs: ['AS04', 'AS01', 'AS02', 'AS06', 'AH03', 'AH01', 'AP01', 'AP04', 'VH03', 'VS01', 'VS02', 'VS03'],
  },
  audience: {
    heading: 'For those who exist outside the expected.',
    paragraphs: [
      'BITHXR is intended for individuals who approach fashion as an extension of identity rather than a requirement for social acceptance.',
      'Its audience may include independent artists, musicians, designers, photographers, alternative fashion enthusiasts, vintage collectors, and individuals drawn to unconventional creative expression.',
      'The brand should not impose a particular identity on the people who wear it. The work is to make room for individuality, not to replace one set of expectations with another.',
    ],
  },
  roadmap: {
    heading: 'Development.',
    note: 'The sequence is intentional. No phase is complete. Phase I is the work underway: naming, philosophy, and the first garment explorations. Later phases are direction, not progress already made.',
    phases: [
      {
        id: 'I',
        title: 'Identity',
        state: 'Underway',
        items: [
          'Brand philosophy',
          'Naming system',
          'Visual identity',
          'Typography',
          'Creative direction',
          'Initial garment exploration',
        ],
      },
      {
        id: 'II',
        title: 'Product development',
        state: 'Ahead',
        items: [
          'Design refinement',
          'Technical specifications',
          'Fabric research',
          'Manufacturer evaluation',
          'Sample development',
          'Fit and construction testing',
        ],
      },
      {
        id: 'III',
        title: 'Brand experience',
        state: 'Ahead',
        items: [
          'Packaging development',
          'Digital storefront',
          'Editorial photography',
          'Campaign direction',
          'Community development',
          'Brand communications',
        ],
      },
      {
        id: 'IV',
        title: 'Introduction',
        state: 'Ahead',
        items: [
          'Initial collection',
          'Product storytelling',
          'Controlled release',
          'Customer feedback',
          'Fulfillment refinement',
        ],
      },
      {
        id: 'V',
        title: 'Expansion',
        state: 'Ahead',
        items: [
          'Additional collections',
          'Artist collaborations',
          'Experimental accessories',
          'Creative publications',
          'Physical experiences',
          'Long-term community development',
        ],
      },
    ],
  },
} as const

export const bithxrVenture: Venture = {
  id: 'WCG-V012',
  slug: 'bithxr',
  name: 'BITHXR',
  shortDescription:
    'An independent fashion venture exploring identity, imperfection, and the beauty found beyond conventional perception.',
  fullDescription:
    'Beauty In The Heart Of The Revealer, BITHXR, is an independent fashion venture of Wilson Collective Group. It explores alternative fashion, grunge, vintage clothing, experimental streetwear, and emotionally expressive design. It is in development. It is not a separately incorporated company and it is not a line of another WCG clothing brand.',
  classification: 'venture-in-development',
  category: ['fashion', 'culture', 'consumer-product'],
  status: 'in-development',
  startYear: 2026,
  relationship: 'wcg-owned',
  currentPhase: 'Identity and initial garment exploration',
  featured: true,
  prominence: 'primary',
  pageMode: 'fashion',
  identityColor: '#59272C',
  keyObjectives: [
    'Establish an independent fashion identity around imperfection, revelation, and contradiction',
    'Develop a material and graphic language before any collection is claimed',
    'Keep BITHXR separate from Kaivin, Velvair Studios, Vesper Novale, and Eternal Consequences',
  ],
  capabilitiesUsed: ['fashion-development', 'brand-strategy', 'creative-direction'],
  relatedVentures: ['kaivin', 'velvair-studios', 'vesper-novale', 'eternal-consequences'],
  relatedJournal: [...bithxrJournalSlugs],
  searchTerms: [
    'BITHXR',
    'Beauty In The Heart Of The Revealer',
    'alternative fashion',
    'grunge',
    'streetwear',
    'vintage clothing',
    'experimental fashion',
    'WCG fashion ventures',
    'apparel',
    'accessories',
    'consumer brands',
    'creative ventures',
  ],
  lastUpdated: bithxrPublicationDate,
  visibility: 'public',
  assetStatus: 'missing',
  record: {
    introduction:
      'BITHXR, Beauty In The Heart Of The Revealer, is an independent fashion venture exploring the relationship between appearance, identity, vulnerability, imperfection, and self-expression. It sits between a fashion label, an artistic publication, and an ongoing cultural experiment.',
    whyItExists:
      'Wilson Collective Group builds fashion ventures with different reasons to exist. BITHXR is the one concerned with rawness, imperfection, emotional expression, and alternative culture. Clothing is treated as a medium for what is difficult to say, not as a tool for conformity.',
    coreIdea: bithxrEditorial.statements.primary,
    currentDirection:
      'Public identity, philosophy, and the first description of the creative language. Garment categories are under exploration. No collection has been confirmed.',
    productOrPlatform:
      'Exploratory categories include graphic garments, outerwear, bottoms, accessories, and vintage-inspired pieces. These are directions, not a released line.',
    wcgRole:
      'Wilson Collective Group LLC develops BITHXR as a venture it owns: strategy, identity, creative direction, and, later, the operating structure a fashion label needs. BITHXR is not presented as a separate corporation.',
    currentStatus:
      'In development. Phase I, identity, is underway. Product development, sampling, manufacturing, and release have not begun in any form that should be described as complete.',
    statusStatement:
      'BITHXR is in development. The public record is an identity and a direction, not a store and not a finished collection.',
    futureDirection:
      'A long-term creative identity that can change without losing its reason to exist: objects, writing, images, and collaborations held to the same philosophy.',
    fashionComparison:
      'Kaivin is restrained and material. Velvair Studios is narrative. Vesper Novale is refined and tailored. Eternal Consequences is still being defined. BITHXR is the alternative register: imperfection, revelation, and emotionally expressive clothing. It is not a sub-line of any of them.',
    developmentRecord: [
      {
        label: 'Public identity introduced',
        note: 'Name, philosophy, and creative language entered the WCG venture record and journal.',
        date: '2026',
      },
    ],
    milestones: [{ label: 'Public identity introduced', date: '2026', type: 'idea' }],
    openQuestions: [
      'Which garment category should be sampled first',
      'How much of the graphic language should be legible, and how much should stay open to interpretation',
      'Which material studies are worth taking into sampling',
    ],
  },
}
