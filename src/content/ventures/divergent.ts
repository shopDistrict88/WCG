/**
 * Public record for Divergent Studios.
 *
 * An earlier public entry described the studio as external client work.
 * This module records the current position: an independent fashion venture
 * developed under Wilson Collective Group LLC, not a separately incorporated
 * company and not a sub-line of another clothing brand.
 *
 * Development targets are not confirmed specifications. Nothing here is a
 * price, a release, a finished sample, or a manufacturing agreement.
 */

export const divergentPublicationDate = '2026-12-17'

export const DIVERGENT_SERIES = 'Divergent Studios — Studio Notes'

export const divergentJournalSlugs = [
  'beyond-the-expected-introducing-divergent-studios',
  'exhibition-001-nova-from-concept-to-construction',
  'more-than-a-label-the-future-of-divergent-studios',
] as const

export const novaPath = '/ventures/divergent-studios/exhibitions/nova'
export const archivePath = '/ventures/divergent-studios/archive'

/** Future record kinds. The pages render nothing from an empty list. */
export type DivergentExtensionKind =
  | 'exhibition'
  | 'collection-archive'
  | 'garment-concept'
  | 'product-reference'
  | 'colorway'
  | 'size-information'
  | 'material'
  | 'construction'
  | 'development-timeline'
  | 'sample'
  | 'technical-illustration'
  | 'care'
  | 'detail-photography'
  | 'release'
  | 'availability'
  | 'nfc-identity'
  | 'secure-identifier'
  | 'digital-garment'
  | 'registration'
  | 'ownership-record'
  | 'authentication'
  | 'ownership-transfer'
  | 'product-editorial'
  | 'care-guide'
  | 'product-support'
  | 'lookbook'
  | 'campaign'
  | 'film'
  | 'research'
  | 'development-note'
  | 'material-study'
  | 'retrospective'
  | 'artist-collaboration'
  | 'photographer-collaboration'
  | 'publication'
  | 'poster'
  | 'digital-exhibition'
  | 'physical-exhibition'
  | 'documentation'
  | 'interview'
  | 'announcement'
  | 'early-access'
  | 'feedback'
  | 'community-submission'
  | 'contributor-application'
  | 'casting'
  | 'collaboration-inquiry'
  | 'press-inquiry'
  | 'stockist'
  | 'storefront'
  | 'support'
  | 'event'
  | 'newsletter'
  | 'exhibition-communication'
  | 'relationship'

export interface DivergentExtensionRecord {
  kind: DivergentExtensionKind
  slug: string
  title: string
  summary: string
  status: 'draft' | 'published'
  href?: string
}

export const divergentExtensions: DivergentExtensionRecord[] = []

export type PhaseState = 'Underway' | 'Ahead'

export const divergentEditorial = {
  wordmark: 'Divergent Studios',
  categoryLabel: 'Fashion & Design',
  disciplineLabel: 'Fashion / Design / Creative Culture',
  businessModel: 'Independent direct-to-consumer fashion venture',
  ownership: 'Wilson Collective Group',
  parent: 'Wilson Collective Group LLC',
  creativeFocus: 'Experimental contemporary streetwear',
  statements: {
    primary: 'Designed beyond the expected.',
    secondary: 'An ongoing study in creative divergence.',
    manifesto: 'Different by intention.',
    hero: 'An ongoing exploration of what exists beyond the expected.',
    close: 'The work will change. The perspective will evolve. The intention will remain.',
  },
  studio: {
    heading: 'A studio without a fixed definition.',
    paragraphs: [
      'Divergent Studios is an independent fashion and design venture exploring the possibilities that emerge when familiar garments are approached differently.',
      'Developed under Wilson Collective Group, the studio combines contemporary streetwear with experimental construction, expressive proportions, material exploration, and conceptual storytelling.',
      'Its collections are presented as exhibitions, allowing each body of work to investigate a distinct creative direction while contributing to the studio’s evolving identity.',
      'Divergent Studios is not intended to follow a predetermined aesthetic indefinitely. Its identity exists within the process of exploration itself.',
      'The studio is currently developing its first exhibition, NOVA, establishing the initial foundation for its approach to garments, presentation, and ownership.',
    ],
  },
  name: {
    heading: 'What the name is doing.',
    divergent:
      'Divergent describes something that moves away from an established direction. It is the decision to explore an alternative path rather than automatically follow the expected one.',
    forms: [
      'Unconventional garment proportions',
      'Alternative construction techniques',
      'Unexpected material combinations',
      'Experimental graphics',
      'Contrasting textures',
      'New interpretations of familiar silhouettes',
      'Distinct presentation methods',
      'Creative collaboration',
      'Reconsideration of established fashion conventions',
    ],
    studios:
      'Studios is equally important. Divergent Studios is intended to operate as a creative environment rather than simply a clothing label. A studio is a place where ideas are investigated, developed, tested, refined, rejected, reconsidered, and eventually transformed into physical objects.',
    beyond:
      'Fashion is the primary medium. Photography, film, graphic design, installations, publications, accessories, physical exhibitions, and collaborations can be considered later, only when they strengthen the studio.',
    passage:
      'Divergence is not the pursuit of difference for its own sake. It is the willingness to question what already exists, reconsider what is expected, and explore what could exist instead.',
  },
  manifesto: {
    heading: 'Different by intention.',
    lines: [
      'We are interested in what happens when familiar things are approached differently.',
      'When proportion is reconsidered.',
      'When construction becomes part of the expression.',
      'When the expected becomes a starting point rather than a limitation.',
      'Divergent Studios exists to investigate those possibilities.',
      'We believe clothing can be functional without being predictable. Expressive without being excessive. Distinct without becoming inaccessible.',
      'We are not interested in difference without purpose. Every alteration, every detail, every material, and every decision should contribute to the identity of the object.',
      'We approach each collection as an exhibition. An opportunity to explore an idea. A record of a particular moment in our creative development. An environment in which experimentation becomes something physical.',
      'We are not building toward a final definition of what Divergent Studios must be. We are building a studio capable of continuously redefining itself.',
    ],
    close: 'Divergent Studios. Designed beyond the expected.',
  },
  pillars: [
    {
      numeral: 'I',
      title: 'Divergence',
      body: 'Question established conventions. Investigate alternative approaches to familiar garments. Do not accept that something must be designed a particular way simply because it has traditionally been designed that way.',
    },
    {
      numeral: 'II',
      title: 'Experimentation',
      body: 'Treat design as an ongoing process of investigation. Explore materials, proportions, construction techniques, finishes, embellishments, and presentation methods. Allow the results of experimentation to influence the direction of the work.',
    },
    {
      numeral: 'III',
      title: 'Construction',
      body: 'A garment’s physical structure is as important as its visual appearance. Weight, movement, fit, durability, stitching, reinforcement, comfort, and functionality have to be considered with the concept, not after it.',
    },
    {
      numeral: 'IV',
      title: 'Individuality',
      body: 'Create garments that allow individuals to express themselves without requiring them to conform to a predetermined identity. The studio offers a perspective. It does not dictate the interpretation.',
    },
    {
      numeral: 'V',
      title: 'Experience',
      body: 'The relationship between a person and a garment extends beyond purchase. Discovery, storytelling, packaging, presentation, ownership, and continued use are part of the work.',
    },
    {
      numeral: 'VI',
      title: 'Evolution',
      body: 'Allow the studio to change. Each exhibition should represent a stage of development rather than an obligation to repeat previous work. Preserve the philosophy. Keep investigating.',
    },
  ],
  collective: {
    heading: 'A different question inside the same company.',
    paragraphs: [
      'Wilson Collective Group is being developed as a company that can hold independent businesses with distinct identities. Divergent Studios is the fashion venture concerned with experimentation and the reconsideration of familiar garments.',
      'The parent company provides organization, technology, strategy, and operations. The studio keeps its own creative identity. It is not a collection wearing the Wilson Collective Group name, and it is not a line inside another clothing brand.',
    ],
    comparisons: [
      { name: 'BITHXR', focus: 'Imperfection, emotional expression, and alternative identity.' },
      { name: 'Velvair Studios', focus: 'Artistic expression, color, and collection-based narratives.' },
      { name: 'Kaivin', focus: 'Minimalism, elevated essentials, and understated design.' },
      { name: 'Vesper Novale', focus: 'Sophistication, contemporary luxury, and refined silhouettes.' },
      { name: 'Divergent Studios', focus: 'Familiar garments reconsidered through experimentation, construction, and exhibitions.' },
    ],
    explores: [
      'Independent fashion development',
      'Technical garment design',
      'Apparel manufacturing',
      'Product sampling',
      'Fabric and material research',
      'Creative direction',
      'Campaign production',
      'Fashion photography',
      'Digital lookbooks',
      'Direct-to-consumer commerce',
      'Product authentication technology',
      'Interactive garment experiences',
      'Packaging design',
      'Collection management',
      'Brand storytelling',
      'Community development',
      'Artist collaborations',
      'Fashion-related technology',
      'Intellectual property development',
      'Long-term consumer brand operations',
    ],
  },
  exhibitionSystem: {
    heading: 'We do not simply release collections. We develop exhibitions.',
    intro:
      'Each Divergent Studios collection is intended to function as a complete creative project. An exhibition can hold a concept, garments, materials, images, writing, and presentation in one body of work. Future exhibitions follow the same numbering. No later exhibition is named here, because none has been confirmed.',
    mayInclude: [
      'A central creative concept',
      'An exhibition title',
      'An identifying number',
      'A collection manifesto',
      'Original garment designs',
      'Material exploration',
      'Technical development',
      'Photography',
      'Film',
      'Graphic compositions',
      'Packaging',
      'Editorial documentation',
      'Digital experiences',
      'Physical presentation',
      'Supporting creative collaborations',
    ],
  },
  audience: {
    heading: 'For individuals who refuse creative limitations.',
    paragraphs: [
      'Divergent Studios is intended for people who appreciate contemporary fashion and want garments with a more distinct perspective. The audience may include streetwear enthusiasts, independent creatives, designers, musicians, photographers, artists, and people who care how a garment is built.',
      'The studio does not define that audience by age, income, status, or a required lifestyle. Distinctive does not have to mean inaccessible.',
    ],
  },
  roadmap: [
    {
      id: 'I',
      title: 'Establishing the studio',
      state: 'Underway' as PhaseState,
      note: 'Identity, philosophy, and the exhibition system are being written into the public record. None of this phase is closed.',
      items: [
        'Brand identity',
        'Creative philosophy',
        'Visual language',
        'Exhibition naming system',
        'Initial product concepts',
        'Organizational infrastructure',
      ],
    },
    {
      id: 'II',
      title: 'Developing NOVA',
      state: 'Underway' as PhaseState,
      note: 'Direction and early sample work are on record. Specifications remain targets until sampling and manufacturing approval.',
      items: [
        'Garment concept refinement',
        'Technical package development',
        'Fabric evaluation',
        'Construction planning',
        'Manufacturer evaluation',
        'Sample development',
        'Fit refinement',
        'Colorway development',
        'Embellishment testing',
      ],
    },
    {
      id: 'III',
      title: 'Building the experience',
      state: 'Ahead' as PhaseState,
      note: 'Packaging and digital identity are proposals. They are not approved components.',
      items: [
        'Packaging development',
        'Digital garment identity',
        'NFC integration evaluation',
        'Collection photography',
        'Campaign development',
        'Lookbook preparation',
        'Website development',
        'Editorial storytelling',
      ],
    },
    {
      id: 'IV',
      title: 'Introducing the exhibition',
      state: 'Ahead' as PhaseState,
      note: 'No production approval, inventory, or release is claimed.',
      items: [
        'Final production approval',
        'Inventory planning',
        'Quality assurance',
        'Launch preparation',
        'Collection presentation',
        'Order fulfillment',
        'Customer support',
        'Feedback collection',
      ],
    },
    {
      id: 'V',
      title: 'Studio expansion',
      state: 'Ahead' as PhaseState,
      note: 'Possible directions. Not scheduled work.',
      items: [
        'Subsequent exhibitions',
        'New garment categories',
        'Accessories',
        'Creative collaborations',
        'Editorial publications',
        'Experimental materials',
        'Physical exhibitions',
        'Community experiences',
        'Long-term retail opportunities',
      ],
    },
  ],
}

export const novaExhibition = {
  number: '001',
  title: 'NOVA',
  fullTitle: 'EXHIBITION 001: NOVA',
  reference: 'EXHIBITION 001 — NOVA',
  yearNote: 'Direction recorded in 2024. The exhibition is still in development.',
  status: 'In development',
  direction: 'Experimental heavyweight streetwear',
  focus: 'Tracksuits, hoodies, expressive silhouettes, and detailed garment construction',
  statement: 'The beginning of something different.',
  summary:
    'NOVA is the first chapter of Divergent Studios. It establishes an initial vocabulary: familiar streetwear reconsidered through proportion, fabric weight, surface, construction, and presentation. It is a first position, not a final definition of the studio.',
  opening: [
    'Every beginning establishes a direction.',
    'NOVA represents the first physical expression of Divergent Studios. An exploration of weight, proportion, construction, and the transformation of familiar forms.',
    'Built around the relationship between comfort and presence, the exhibition investigates how everyday garments can become more expressive through deliberate design.',
    'This is not the conclusion of our creative identity. It is the beginning.',
  ],
  tracksuit: {
    heading: 'The heavyweight tracksuit',
    intro:
      'The initial NOVA development centers on a heavyweight matching set: an oversized hoodie and relaxed pants, studied as one composition and as pieces that can be worn separately. An earlier working name on the project record is Nova Relic Track Suit Set. That name is a development reference, not a confirmed product title.',
    why: 'Fabric weight should give the garment structure. Relaxed proportions should allow movement and still read as a considered silhouette. Rhinestones belong in the composition, not as scattered decoration. Ribbing should help the shape last. Pocket depth should be useful. The hood has to balance volume, comfort, and wear. A wash should change the material’s character. If a detail has no reason, it does not stay.',
    targets: [
      'Approximately 500 GSM heavyweight fabric',
      'Oversized hoodie proportions',
      'Relaxed and baggy pants',
      'Refined garment drape',
      'Rhinestone embellishments',
      'Carefully considered graphic placement',
      'Garment-washed finishes',
      'Reinforced ribbing',
      'Deeper functional pockets',
      'Improved construction durability',
      'Deliberate seam placement',
      'Enhanced hood structure',
      'Exploration of double-layer or triple-layer hood construction',
      'Consistency between upper and lower garments',
      'Comfort during regular wear',
      'Distinct visual presence',
    ],
    caveat:
      'These are development targets. They are not confirmed specifications, approved samples, or production standards.',
  },
  void: {
    name: 'VOID',
    heading: 'VOID',
    body: 'VOID is the darker visual direction of NOVA. Deep black, washed charcoal, subtle tonal variation, reflective embellishment, contrasting texture, controlled graphics, and a defined silhouette. The darker cloth is meant to make construction, texture, proportion, and surface more visible. Presence through restraint. No fabric swatch or product photograph is published here, because none has been approved.',
  },
  pink: {
    heading: 'A pink direction',
    body: 'A contrasting pink direction is also in development. It is not a recolor of the darker garment. The study is how color changes the reading of proportion, texture, and embellishment: softness of color against the weight of the cloth. No official colorway name exists on the public record, so none is assigned here.',
  },
  details: [
    'Hood structure',
    'Shoulder proportions',
    'Rhinestone placement',
    'Ribbed cuffs',
    'Waistband construction',
    'Pocket depth',
    'Fabric texture',
    'Seam construction',
    'Garment wash',
    'Interior labels',
    'NFC integration',
    'Hem structure',
    'Graphic application',
    'Reinforcement points',
    'Pants silhouette',
  ],
  detailNote:
    'These are the details under consideration. There is no approved photograph to annotate, so this list is the record. Hotspots will wait for verified images.',
}

export const studioDevelopment = [
  {
    id: 'mens-matching-set',
    title: 'Men’s matching set',
    note: 'Identifier retained from the development archive. Not assigned to NOVA. No specification is published.',
  },
  {
    id: 'mens-hoodie',
    title: 'Men’s hoodie',
    note: 'Identifier retained from the development archive. Not assigned to NOVA. No specification is published.',
  },
  {
    id: 'womens-w3',
    title: 'Women’s W3 shirt',
    note: 'Women’s development is its own study, not a resized men’s garment. Collection association is unconfirmed.',
  },
  {
    id: 'womens-w5',
    title: 'Women’s W5 shirt',
    note: 'Identifier retained. No confirmed exhibition, measurement, or image.',
  },
  {
    id: 'womens-w10',
    title: 'Women’s W10 shirt',
    note: 'Identifier retained. No confirmed exhibition, measurement, or image.',
  },
]

export const developmentStages = [
  'Creative research',
  'Concept development',
  'Initial garment sketches',
  'Silhouette exploration',
  'Fabric research',
  'Technical drawings',
  'Measurement development',
  'Construction specifications',
  'Graphic placement',
  'Embellishment specifications',
  'Trim selection',
  'Label development',
  'Technical package preparation',
  'Manufacturer communication',
  'Sample production',
  'Sample inspection',
  'Fit evaluation',
  'Wash testing',
  'Embellishment durability testing',
  'Construction refinement',
  'Revised sampling',
  'Packaging compatibility',
  'Production approval',
  'Quality control',
  'Final product presentation',
]

export const nfcProposal = {
  heading: 'The object continues beyond the physical.',
  status: 'Planned',
  paragraphs: [
    'One development direction is a sewn-in NFC tag that could open a page for that garment: exhibition, reference, color direction, materials, care, and the story of how it was made.',
    'A tag by itself does not prove a garment is authentic. If identification is built, it will need server-side verification, secure identifiers, and protection against copying. Customer ownership stays private. No verification tool is offered on this site.',
    'Possible later uses include garment identification, exhibition information, care, registration, behind-the-scenes records, and support. Ownership transfer is only a possibility. None of this is implemented.',
  ],
}

export const packagingProposal = {
  heading: 'The exhibition does not end with the garment.',
  intro:
    'Packaging is being considered as part of NOVA, not as a substitute for the garment. Nothing in this list has been manufactured or approved. Each piece would need a practical, informational, or creative reason, and the system should stay within a sustainable cost.',
  items: [
    'Custom branded outer box',
    'Protective garment dust bag',
    'Frosted zipper garment bag',
    'Branded hang tags',
    'Custom neck labels',
    'Exhibition poster',
    'Branded keychain',
    'Cleaning wipe pack',
    'Collection identification',
    'Product care information',
    'Optional digital experience instructions',
  ],
}

export const commercialPosition = {
  heading: 'Between mass market and inaccessible luxury.',
  paragraphs: [
    'Divergent Studios is meant to sit between conventional mass-market streetwear and inaccessible luxury: differentiated garments, considered construction, and a coherent ownership experience, at a price the studio can actually sustain.',
    'An earlier development target for the NOVA matching set was approximately $125. That figure is a historical target. It is not a selling price, and it is not a promise.',
    'A real price would have to account for manufacturing, sampling, cloth and trim, embellishment, packaging, freight, duties, quality control, payment processing, fulfillment, returns, marketing, and the cost of keeping the studio going. Those figures stay internal.',
    'The studio is not being built on permanent discounts, invented scarcity, or unsupported luxury claims. The public argument is the work.',
  ],
}

export const divergentArchive = [
  {
    number: '001',
    title: 'NOVA',
    status: 'In development',
    year: '2024',
    yearLabel: 'Direction recorded',
    description: novaExhibition.summary,
    href: novaPath,
  },
]
