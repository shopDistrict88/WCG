import type { VentureSeoFields } from './types'

/** Venture-specific SEO metadata keyed by slug. */
export const ventureSeoBySlug: Record<string, VentureSeoFields> = {
  district88: {
    path: '/ventures/district88',
    seoTitle: 'District88 | Culture and Commerce Platform by WCG',
    seoDescription:
      'District88 is a culture and commerce platform connecting sneakers, streetwear, collectibles, creators, community, and verified marketplace experiences.',
    h1: 'District88',
    supportingH2: 'A Cultural Platform Built Around Sneakers',
    primaryTopic: 'Sneaker culture platform in development',
    supportingTopics: [
      'Sneaker community platform',
      'Authenticated sneaker marketplace',
      'Cultural commerce platform',
    ],
    relatedJournalSlugs: [
      'how-district88-became-a-platform-not-a-marketplace',
      'decision-003-make-district88-more-than-resale',
    ],
    relatedArchiveSlugs: [
      'district88-resale-only-positioning',
      'district88-early-wireframe-iterations',
      'when-district88-was-only-a-marketplace',
      'the-launch-dates-that-became-research',
    ],
    titleAsIs: true,
  },
  kaivin: {
    path: '/ventures/kaivin',
    seoTitle: 'Kaivin | Minimal Luxury Streetwear by WCG',
    seoDescription:
      'Kaivin is a minimal luxury streetwear label focused on considered silhouettes, heavyweight construction, and quiet identity.',
    h1: 'Kaivin',
    supportingH2: 'Premium Everyday Clothing Built Through Material and Fit',
    primaryTopic: 'Premium heavyweight clothing development',
    supportingTopics: ['Heavyweight apparel brand', 'Premium essentials development'],
    relatedJournalSlugs: ['what-makes-premium-clothing-feel-premium', 'turning-clothing-ideas-into-manufacturer-ready-development'],
    relatedArchiveSlugs: ['before-kaivin-became-a-uniform'],
    titleAsIs: true,
  },
  'velvair-studios': {
    path: '/ventures/velvair-studios',
    seoTitle: 'Velvair Studios | Story-Driven Fashion and Operation Bloom',
    seoDescription:
      'Velvair Studios develops fashion collections through connected garments, photography, writing, packaging and visual storytelling.',
    h1: 'Velvair Studios',
    supportingH2: 'Fashion Collections Built as Complete Stories',
    primaryTopic: 'Story-driven fashion collections',
    supportingTopics: ['Fashion collection storytelling', 'Operation Bloom collection development'],
    relatedArchiveSlugs: ['the-operation-bloom-cutting-room'],
    titleAsIs: true,
  },
  'vesper-novale': {
    path: '/ventures/vesper-novale',
    seoTitle: 'Vesper Novale | Luxury Menswear and Womenswear in Development',
    seoDescription:
      'Vesper Novale is a WCG luxury fashion concept focused on refined menswear, womenswear, tailoring and sophisticated everyday clothing.',
    h1: 'Vesper Novale',
    primaryTopic: 'Luxury fashion concept in development',
    supportingTopics: ['Luxury menswear development', 'Refined womenswear development'],
    relatedJournalSlugs: ['decision-009-separate-kaivin-velvair-vesper-novale'],
    titleAsIs: true,
  },
  'eternal-consequences': {
    path: '/ventures/eternal-consequences',
    seoTitle: 'Eternal Consequences | WCG Fashion Venture in Development',
    seoDescription:
      'Eternal Consequences is a developing WCG-associated fashion and creative project exploring apparel, identity and cultural storytelling.',
    h1: 'Eternal Consequences',
    primaryTopic: 'Conceptual fashion venture in development',
    supportingTopics: ['Experimental apparel direction'],
    titleAsIs: true,
  },
  'last-exit': {
    path: '/ventures/last-exit',
    seoTitle: 'Last Exit | Social Platform for Car Crews and Shared Drives',
    seoDescription:
      'Last Exit is a WCG technology concept for car crews, combining crew profiles, garages, group communication, routes and shared drives.',
    h1: 'Last Exit',
    supportingH2: 'A Social Platform Designed Around Car Crews',
    primaryTopic: 'Automotive social platform concept',
    supportingTopics: ['Car crew app', 'Automotive social platform', 'Shared drive app'],
    relatedArchiveSlugs: ['last-exit-was-never-just-a-moving-map'],
    titleAsIs: true,
  },
  willa: {
    path: '/ventures/willa',
    seoTitle: 'Willa | Cross-Company Operations System by WCG',
    seoDescription:
      'Willa is WCG’s cross-company operating system for managing brands, projects, content, communications, performance, and daily decisions.',
    h1: 'Willa',
    supportingH2: 'The Planned Intelligence Layer Behind WCG',
    primaryTopic: 'Internal AI business assistant in development',
    supportingTopics: ['AI business assistant', 'Company knowledge platform'],
    relatedJournalSlugs: ['designing-willa-and-wcg-hq-as-one-operating-system', 'decision-010-build-willa-and-wcg-hq-as-internal-infrastructure'],
    relatedArchiveSlugs: ['willa-public-chatbot-launch-concept', 'willa-before-the-wcg-code'],
    titleAsIs: true,
  },
  'wcg-hq-os': {
    path: '/ventures/wcg-hq-os',
    seoTitle: 'WCG HQ OS | Internal Venture and Business Operating System',
    seoDescription:
      'WCG HQ OS is an internal platform in development for managing ventures, projects, content, launches, manufacturing and company knowledge.',
    h1: 'WCG HQ OS',
    primaryTopic: 'Venture studio operating system in development',
    supportingTopics: ['Internal business OS', 'Multi-brand management platform'],
    relatedJournalSlugs: ['designing-willa-and-wcg-hq-as-one-operating-system'],
    titleAsIs: true,
  },
  aftermidnightstatic: {
    path: '/ventures/aftermidnightstatic',
    seoTitle: 'Aftermidnightstatic | Creative Mental Health and Expression Project',
    seoDescription:
      'Aftermidnightstatic is a creative initiative exploring late-night thoughts, anonymous expression, reflection, hope and human connection.',
    h1: 'Aftermidnightstatic',
    primaryTopic: 'Creative mental health and expression initiative',
    supportingTopics: ['Anonymous expression platform concept'],
    relatedArchiveSlugs: ['when-aftermidnightstatic-stopped-being-a-store'],
    titleAsIs: true,
  },
  canwejustalllove: {
    path: '/ventures/canwejustalllove',
    seoTitle: 'CanWeJustAllLove | A Creative Study of the Human Condition',
    seoDescription:
      'CanWeJustAllLove explores empathy, conflict, vulnerability, relationships and shared humanity through creative projects and storytelling.',
    h1: 'CanWeJustAllLove',
    primaryTopic: 'Creative human condition study',
    supportingTopics: ['Empathy and connection creative project'],
    titleAsIs: true,
  },
  ora: {
    path: '/ventures/ora',
    seoTitle: 'Ora | WCG Designer Toy and Collectible Character Concept',
    seoDescription:
      'Ora is an experimental WCG character and designer-toy concept being developed through figure design, colorways, packaging and storytelling.',
    h1: 'Ora',
    primaryTopic: 'Designer toy and collectible character concept',
    supportingTopics: ['Character design experiment'],
    relatedArchiveSlugs: ['before-ora-had-a-name'],
    titleAsIs: true,
  },
  'behind-the-frame-photos': {
    path: '/ventures/behind-the-frame-photos',
    seoTitle: 'Behind The Frame Photos | Photography and Visual Storytelling',
    seoDescription:
      'Behind The Frame Photos is a photography client project focused on considered image presentation, visual storytelling and a formal creative identity.',
    h1: 'Behind The Frame Photos',
    primaryTopic: 'Photography client project',
    supportingTopics: ['Visual storytelling', 'Photography brand development'],
    isClientCaseStudy: true,
    titleAsIs: true,
  },
  'divergent-studios': {
    path: '/ventures/divergent-studios',
    seoTitle: 'Divergent Studios Fashion Development Case Study | WCG',
    seoDescription:
      'See how WCG supported Divergent Studios through product development, manufacturing communication, packaging, web direction and launch planning.',
    h1: 'Divergent Studios',
    primaryTopic: 'Client fashion development partnership',
    supportingTopics: ['Fashion product development', 'Manufacturing support', 'Brand launch planning'],
    relatedJournalSlugs: ['decision-006-treat-client-work-as-partnerships', 'turning-clothing-ideas-into-manufacturer-ready-development'],
    isClientCaseStudy: true,
    titleAsIs: true,
  },
  'offstage-office': {
    path: '/ventures/offstage-office',
    seoTitle: 'Offstage Office | Independent Artist Services by WCG',
    seoDescription:
      'Offstage Office gives independent artists practical digital infrastructure, from custom artist websites and release pages to campaign and operations support.',
    h1: 'Offstage Office',
    supportingH2: 'Your art is the front. We help handle what happens offstage.',
    primaryTopic: 'Independent artist services in production',
    supportingTopics: [
      'Artist website development',
      'Release and rollout support',
      'Creative and operational infrastructure for musicians',
    ],
    relatedJournalSlugs: [
      'building-the-office-behind-the-artist',
      'what-artist-first-support-has-to-mean',
    ],
    relatedArchiveSlugs: ['before-offstage-office-opened', 'seven-directions-one-company'],
    titleAsIs: true,
  },
  hour25: {
    path: '/ventures/hour25',
    seoTitle: 'Hour25 | Functional Beverage Concept by WCG',
    seoDescription:
      'Hour25 is a functional beverage concept exploring energy for the time people create after the day is supposed to be over.',
    h1: 'Hour25',
    supportingH2: 'The day gives you 24. Hour25 is what you make after.',
    primaryTopic: 'Functional beverage brand in production',
    supportingTopics: [
      'Functional beverage development',
      'Creator and builder brand positioning',
      'Responsible product development',
    ],
    relatedJournalSlugs: ['why-the-day-needed-an-hour25', 'a-beverage-has-to-earn-its-place'],
    relatedArchiveSlugs: ['the-beverage-before-hour25', 'seven-directions-one-company'],
    titleAsIs: true,
  },
}

export function getVentureSeo(slug: string): VentureSeoFields | undefined {
  return ventureSeoBySlug[slug]
}

export function getVentureTitlePattern(name: string, isClient: boolean): string {
  if (isClient) return `${name} Case Study | Wilson Collective Group`
  return `${name} | WCG Venture Record`
}
