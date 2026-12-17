import type {
  LivingClientType,
  LivingConceptStudy,
  LivingDifferentiator,
  LivingDivision,
  LivingIndustry,
  LivingPackage,
  LivingPhase,
  LivingServiceCategory,
  LivingStatusMeta,
} from './types'
import { industries } from '../industries'

export const livingMeta = {
  name: 'WCG Living',
  descriptor: 'Housing, Property & Residential Experience',
  parent: 'Wilson Collective Group',
  divisionLine: 'WCG Living is a division of Wilson Collective Group.',
  location: 'Raleigh, North Carolina',
  market:
    'Working with residential companies throughout Raleigh, Durham, Cary, Wake Forest, Chapel Hill, and the broader Triangle: and beyond as relationships grow.',
  phaseLabel: 'PHASE 01: STUDIO NOW ACTIVE',
  recordId: 'LV-001',
  lastUpdated: '2026-09',
} as const

export const livingStatusMeta: Record<string, LivingStatusMeta> = {
  active: {
    id: 'active',
    label: 'Active',
    description: 'Available today.',
  },
  pilot: {
    id: 'pilot',
    label: 'Pilot',
    description: 'Early-stage testing.',
  },
  'in-development': {
    id: 'in-development',
    label: 'In Development',
    description: 'Being built internally.',
  },
  planned: {
    id: 'planned',
    label: 'Planned',
    description: 'Part of the roadmap.',
  },
  'long-term': {
    id: 'long-term',
    label: 'Long-Term',
    description: 'Future company direction.',
  },
  concept: {
    id: 'concept',
    label: 'Concept',
    description: 'Exploratory idea.',
  },
  next: {
    id: 'next',
    label: 'Next',
    description: 'Immediate next phase.',
  },
}

/**
 * @deprecated The industries list moved to src/content/industries.ts so it can
 * include divisions other than WCG Living. Import `industries` from there.
 */
export const livingIndustries: LivingIndustry[] = industries.map(
  ({ status: _status, ...industry }) => industry,
)

export const livingDivisions: LivingDivision[] = [
  {
    id: 'studio',
    code: '01',
    name: 'WCG Living Studio',
    status: 'active',
    description:
      'Creative, brand, digital, and content services for residential companies and properties.',
    capabilities: [
      'Brand Identity',
      'Web Design',
      'Property Content',
      'Photography',
      'Video',
      'Campaigns',
      'Social Media',
      'Digital Experiences',
      'Launch Strategy',
    ],
    href: '/living/studio',
    emphasize: true,
  },
  {
    id: 'properties',
    code: '02',
    name: 'WCG Properties',
    status: 'planned',
    description:
      'A future property ownership and acquisition arm focused on building a long-term WCG residential portfolio.',
    potentialAreas: [
      'Single-family property',
      'Townhomes',
      'Duplexes',
      'Small multifamily',
      'Apartment communities',
      'Mixed-use assets',
    ],
    note: 'Property acquisitions have not launched yet.',
    href: '/living/vision#ownership',
  },
  {
    id: 'residential',
    code: '03',
    name: 'WCG Residential',
    status: 'planned',
    description:
      'Future WCG-branded residential communities designed around better living, strong identity, thoughtful amenities, and modern resident experiences.',
    potentialAreas: [
      'Apartments',
      'Townhomes',
      'Residential Communities',
      'Creative Housing Concepts',
    ],
    note: 'On the Way: not currently operating.',
    href: '/living/vision#residential',
  },
  {
    id: 'development',
    code: '04',
    name: 'WCG Development',
    status: 'long-term',
    description:
      'The future development arm of WCG Living, envisioned to eventually handle ground-up residential and mixed-use projects.',
    potentialAreas: [
      'Site acquisition',
      'Residential development',
      'Multifamily',
      'Townhome communities',
      'Mixed-use',
      'Community planning',
    ],
    note: 'WCG does not currently develop buildings.',
    href: '/living/vision#development',
  },
  {
    id: 'stay',
    code: '05',
    name: 'WCG Stay',
    status: 'planned',
    description:
      'A possible future furnished and flexible-stay concept within the WCG Living ecosystem.',
    potentialAreas: [
      'Furnished apartments',
      'Extended stays',
      'Creative residences',
      'Corporate stays',
      'Founder housing',
      'Project-based stays',
    ],
    note: 'Not available yet.',
    href: '/living/vision',
  },
  {
    id: 'spaces',
    code: '06',
    name: 'WCG Spaces',
    status: 'planned',
    description:
      'Future interior, amenity, environmental branding, furnishing, and residential-space design capabilities.',
    potentialAreas: [
      'Interior concepts',
      'Amenity spaces',
      'Wayfinding',
      'Residential common areas',
      'Furniture direction',
      'Property styling',
      'Community identity',
    ],
    note: 'Some creative services may eventually overlap with Studio.',
    href: '/living/vision',
  },
  {
    id: 'housing-tech',
    code: '07',
    name: 'WCG Housing Technologies',
    status: 'in-development',
    description:
      'The long-term technology arm of WCG Living: where Willa and WCG software capabilities eventually intersect with housing.',
    potentialAreas: [
      'Property operations dashboards',
      'Resident applications',
      'AI assistants',
      'Maintenance systems',
      'Portfolio analytics',
      'Access systems',
      'Resident communication',
      'Property performance reporting',
    ],
    note: 'These tools are part of our long-term roadmap and are not currently offered as production property-management software.',
    href: '/living/vision#technology',
  },
  {
    id: 'communities',
    code: '08',
    name: 'WCG Communities',
    status: 'long-term',
    description:
      'A future concept focused on larger residential neighborhoods, mixed-use communities, and environments built around living, working, culture, and connection.',
    potentialAreas: [
      'Residential',
      'Retail',
      'Coworking',
      'Green spaces',
      'Studios',
      'Food',
      'Fitness',
      'Community spaces',
    ],
    note: 'Long-term endgame: not a near-term launch.',
    href: '/living/vision#communities',
  },
]

export const livingPhases: LivingPhase[] = [
  {
    id: 'phase-01',
    number: '01',
    name: 'Studio',
    status: 'active',
    description:
      'Start by creating revenue and industry relationships through property branding, digital, content, and creative work.',
    highlights: ['Revenue', 'Relationships', 'Case Studies', 'Industry Knowledge'],
  },
  {
    id: 'phase-02',
    number: '02',
    name: 'Partnerships',
    status: 'next',
    description:
      'Build deeper relationships with developers, builders, property owners, investors, contractors, architects, and operators: including larger recurring property contracts.',
  },
  {
    id: 'phase-03',
    number: '03',
    name: 'Ownership',
    status: 'planned',
    description:
      'Begin acquiring selected WCG-owned residential assets, starting with smaller opportunities before larger multifamily.',
  },
  {
    id: 'phase-04',
    number: '04',
    name: 'Technology',
    status: 'planned',
    description:
      'Develop WCG tools and Willa integrations specifically for property operations and resident experiences.',
  },
  {
    id: 'phase-05',
    number: '05',
    name: 'Residential',
    status: 'long-term',
    description: 'Launch the first WCG-branded residential concepts.',
  },
  {
    id: 'phase-06',
    number: '06',
    name: 'Development',
    status: 'long-term',
    description: 'Move toward creating ground-up residential and mixed-use WCG developments.',
  },
]

export const livingServices: LivingServiceCategory[] = [
  {
    id: 'brand',
    name: 'Brand',
    description: 'Identity systems that make a property feel intentional before anyone walks through the door.',
    items: [
      'Property Naming',
      'Brand Strategy',
      'Logo Systems',
      'Typography',
      'Color Systems',
      'Brand Guidelines',
      'Community Identity',
      'Launch Identity',
      'Positioning',
    ],
  },
  {
    id: 'digital',
    name: 'Digital',
    description:
      'Websites and digital interfaces for presentation and inquiry: not brokerage or legal leasing services.',
    items: [
      'Property Websites',
      'Development Websites',
      'Landing Pages',
      'Interactive Experiences',
      'Mobile Design',
      'Inquiry Flows',
      'Digital Leasing Presentation',
      'Resident-Facing Interfaces',
      'Website Maintenance',
    ],
  },
  {
    id: 'content',
    name: 'Content',
    description: 'Photography, video, and property storytelling that show how a place actually feels.',
    items: [
      'Property Photography',
      'Architecture Photography',
      'Interior Photography',
      'Lifestyle Photography',
      'Video',
      'Short-Form Reels',
      'Construction Updates',
      'Amenity Content',
      'Community Content',
      'Drone Content where legally and operationally available',
    ],
  },
  {
    id: 'social',
    name: 'Social',
    description: 'Ongoing creative systems for how properties show up in feeds and campaigns.',
    items: [
      'Social Strategy',
      'Content Creation',
      'Profile Design',
      'Content Systems',
      'Social Templates',
      'Reels',
      'Campaign Planning',
      'Launch Content',
      'Ongoing Creative Direction',
    ],
  },
  {
    id: 'marketing',
    name: 'Property Marketing',
    description: 'Launch materials, decks, floorplans, and campaign creative for residential growth.',
    items: [
      'Digital Brochures',
      'Presentation Decks',
      'Floorplan Graphics',
      'Digital Signage',
      'Launch Campaigns',
      'Email Creative',
      'QR Materials',
      'Advertising Creative',
      'Community Campaigns',
    ],
  },
  {
    id: 'experience',
    name: 'Experience',
    description: 'On-site and resident-facing brand touchpoints that connect digital presence to physical place.',
    items: [
      'Amenity Branding',
      'Resident Welcome Materials',
      'Wayfinding Concepts',
      'Community Identity',
      'Events Creative',
      'On-Site Brand Touchpoints',
      'Move-In Experience Design',
    ],
  },
]

export const livingPackages: LivingPackage[] = [
  {
    id: 'refresh',
    name: 'Property Refresh',
    priceLabel: '$1,250+',
    description: 'For properties or residential brands that need a stronger foundation.',
    inclusions: [
      'Brand review',
      'Identity refresh',
      'Landing page or website improvements',
      'Social profile refresh',
      'Property presentation',
      'Initial content direction',
    ],
  },
  {
    id: 'launch',
    name: 'Property Launch',
    priceLabel: '$2,000+',
    description: 'For new properties, developments, communities, or housing brands preparing to launch.',
    inclusions: [
      'Naming',
      'Identity',
      'Website',
      'Launch creative',
      'Social content',
      'Property photography',
      'Marketing materials',
    ],
  },
  {
    id: 'ongoing',
    name: 'Ongoing Creative Partner',
    priceLabel: '$500/mo',
    description: 'Recurring design and digital support.',
    inclusions: [
      'Website updates',
      'Creative support',
      'Social graphics',
      'Campaign materials',
      'Monthly strategy',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Partner',
    priceLabel: '$900/mo',
    description: 'Monthly creative production with stronger content and reporting cadence.',
    inclusions: [
      'Ongoing creative',
      'Monthly content production',
      'Short-form video',
      'Social strategy',
      'Website management',
      'Monthly reporting',
    ],
  },
  {
    id: 'property-partner',
    name: 'Property Partner',
    priceLabel: '$1,500+/mo',
    description: 'For clients that need WCG to operate as a more integrated creative partner.',
    inclusions: [
      'Brand oversight',
      'Content production',
      'Campaign support',
      'Digital management',
      'Design requests',
      'Property launch support',
      'Priority creative services',
    ],
  },
]

export const livingClientTypes: LivingClientType[] = [
  { id: 'apartments', name: 'Apartment Communities' },
  { id: 'multifamily', name: 'Multifamily' },
  { id: 'townhomes', name: 'Townhome Developments' },
  { id: 'developers', name: 'Residential Developers' },
  { id: 'builders', name: 'Home Builders' },
  { id: 'property-companies', name: 'Property Companies' },
  { id: 'investors', name: 'Real-Estate Investors' },
  { id: 'architecture', name: 'Architecture Firms' },
  { id: 'interior', name: 'Interior Design Companies' },
  { id: 'construction', name: 'Construction Companies' },
  { id: 'hospitality', name: 'Residential Hospitality' },
  { id: 'flexible', name: 'Flexible Housing' },
]

export const livingDifferentiators: LivingDifferentiator[] = [
  {
    id: 'beyond-marketing',
    title: 'Built Beyond Marketing',
    description:
      'We think across brand, digital, photography, content, experience, and technology instead of treating every service separately.',
  },
  {
    id: 'modern-properties',
    title: 'Designed for Modern Properties',
    description:
      'Our approach is influenced by fashion, hospitality, architecture, culture, and technology.',
  },
  {
    id: 'connected-wcg',
    title: 'Connected to WCG',
    description:
      'WCG Living has access to the broader capabilities and thinking of Wilson Collective Group.',
  },
  {
    id: 'long-term',
    title: 'Built for the Long Term',
    description:
      'We want relationships with developers and property companies that grow beyond one campaign.',
  },
]

export const livingConceptStudies: LivingConceptStudy[] = [
  {
    id: 'cs-001',
    code: 'CONCEPT STUDY 001',
    slug: 'apartment-brand-redesign',
    title: 'Apartment Brand Redesign',
    kind: 'concept',
    statusLabel: 'Independent Concept',
    overview:
      'An independent study exploring how a generic multifamily property identity could be rebuilt with clearer naming, typography, and community positioning.',
    problem:
      'Many apartment communities rely on interchangeable logos, stock photography language, and websites that communicate floorplans without communicating place.',
    brandDirection:
      'A quieter, more architectural identity system: restrained color, editorial type, and materials language that feels closer to hospitality than brokerage.',
    improvements: [
      'Clearer property naming hierarchy',
      'Typography system for digital and on-site use',
      'Website structure oriented around experience before inventory',
      'Social templates that feel continuous with the brand',
    ],
    disclaimer:
      'This independent concept study was created by WCG Living and was not commissioned by or affiliated with any specific property.',
  },
  {
    id: 'cs-002',
    code: 'CONCEPT STUDY 002',
    slug: 'townhome-development-identity',
    title: 'Townhome Development Identity',
    kind: 'concept',
    statusLabel: 'Independent Concept',
    overview:
      'A concept exploration for how a townhome development could present itself with stronger identity, launch materials, and community storytelling.',
    problem:
      'Townhome marketing often collapses into floorplan sheets and generic lifestyle photography, leaving little sense of neighborhood character.',
    brandDirection:
      'A development identity that treats the community as a designed place: signage logic, brochure systems, and a launch site with editorial pacing.',
    improvements: [
      'Launch identity and naming options',
      'Brochure and deck system',
      'Floorplan presentation graphics',
      'On-site wayfinding concepts',
    ],
    disclaimer:
      'This independent concept study was created by WCG Living and was not commissioned by or affiliated with any specific property.',
  },
  {
    id: 'cs-003',
    code: 'CONCEPT STUDY 003',
    slug: 'residential-website-study',
    title: 'Residential Website Study',
    kind: 'concept',
    statusLabel: 'Independent Concept',
    overview:
      'A structural study of residential property websites: how inquiry, photography, amenities, and community story can work as one experience.',
    problem:
      'Many property sites prioritize unit grids and third-party widgets at the expense of first impression, clarity, and brand continuity.',
    brandDirection:
      'A property site organized around place, then details: with inquiry flows designed as interfaces, not brokerage tools.',
    improvements: [
      'Clearer information architecture',
      'Photography-led first viewport',
      'Amenity storytelling without clutter',
      'Mobile inquiry experience',
    ],
    disclaimer:
      'This independent concept study was created by WCG Living and was not commissioned by or affiliated with any specific property.',
  },
]

export const livingStory = {
  paragraphs: [
    'Wilson Collective Group has always been built around the belief that businesses, technology, products, environments, and culture do not exist independently.',
    'Housing is where many of those worlds come together.',
    'A residential property is simultaneously architecture, design, technology, hospitality, community, business, and brand.',
    'WCG Living was created to explore that intersection.',
    'We are starting with what we already understand: creating brands, digital experiences, content, systems, and communities.',
    'The goal is to learn the housing industry from inside it, build relationships with the people shaping it, generate revenue, and gradually earn the ability to participate in larger pieces of the market.',
    'WCG Living begins as a studio. The long-term vision is much larger.',
  ],
}

export const livingVisionDisclaimer =
  "Certain divisions, projects, property concepts, and technologies displayed within this page represent WCG Living's long-term direction and are not currently operating services or owned real-estate assets."

export const livingLegalNote =
  'WCG Living currently provides creative, branding, digital, content, marketing design, photography, technology design, and strategy services. It is not a brokerage, licensed realtor, property-management company, leasing agent, mortgage provider, investment adviser, or construction contractor.'

export const livingNavLinks = [
  { label: 'Overview', href: '/living' },
  { label: 'Studio', href: '/living/studio' },
  { label: 'Work', href: '/living/work' },
  { label: 'Vision', href: '/living/vision' },
  { label: 'Start a Project', href: '/living/contact' },
] as const

export const livingPropertyTypes = [
  { value: 'apartment-community', label: 'Apartment Community' },
  { value: 'townhome-development', label: 'Townhome Development' },
  { value: 'residential-development', label: 'Residential Development' },
  { value: 'home-builder', label: 'Home Builder' },
  { value: 'property-company', label: 'Property Company' },
  { value: 'architecture', label: 'Architecture' },
  { value: 'construction', label: 'Construction' },
  { value: 'interior-design', label: 'Interior Design' },
  { value: 'other', label: 'Other' },
] as const

export const livingProjectTypes = [
  { value: 'branding', label: 'Branding' },
  { value: 'website', label: 'Website' },
  { value: 'photography', label: 'Photography' },
  { value: 'video', label: 'Video' },
  { value: 'content', label: 'Content' },
  { value: 'social', label: 'Social' },
  { value: 'property-launch', label: 'Property Launch' },
  { value: 'creative-retainer', label: 'Creative Retainer' },
  { value: 'multiple', label: 'Multiple Services' },
  { value: 'not-sure', label: 'Not Sure Yet' },
] as const

export const livingBudgetOptions = [
  { value: 'under-1000', label: 'Under $1,000' },
  { value: '1000-2500', label: '$1,000–$2,500' },
  { value: '2500-5000', label: '$2,500–$5,000' },
  { value: '5000-10000', label: '$5,000–$10,000' },
  { value: '10000-plus', label: '$10,000+' },
  { value: 'not-sure', label: 'Not Sure' },
] as const

export const livingTimingOptions = [
  { value: 'immediately', label: 'Immediately' },
  { value: 'within-30', label: 'Within 30 Days' },
  { value: '1-3-months', label: '1–3 Months' },
  { value: '3-plus', label: '3+ Months' },
  { value: 'exploring', label: 'Exploring' },
] as const
