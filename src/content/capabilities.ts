import type { Capability, CurrentWorkItem, ContactCategory } from './types'

export const capabilities: Capability[] = [
  {
    id: 'venture-development',
    title: 'Venture Development',
    description: 'Turning early ideas into structured projects with clear audiences, business models, and operating plans.',
    detail: 'WCG develops the full foundation of a venture: audience definition, business model, positioning, product direction, and initial operating structure: before treating an idea as a real project.',
  },
  {
    id: 'brand-strategy',
    title: 'Brand Strategy',
    description: 'Names, narratives, architecture, audience positioning, values, voice, and long-term brand direction.',
    detail: 'Brand work at WCG is not logo delivery. It is the strategic foundation that determines how a venture communicates, presents itself, and grows over time.',
  },
  {
    id: 'visual-identity',
    title: 'Visual Identity',
    description: 'Logos, typography systems, visual rules, campaign languages, packaging direction, and branded digital environments.',
    detail: 'Visual systems are built to work across product, web, packaging, photography, and campaign: not as isolated design artifacts.',
  },
  {
    id: 'web-design',
    title: 'Web Design and Development',
    description: 'Public websites, e-commerce platforms, booking systems, dashboards, communities, and experimental digital experiences.',
    detail: 'From marketing sites to operational platforms, WCG designs and builds digital environments that serve real business functions.',
  },
  {
    id: 'product-development',
    title: 'Product Development',
    description: 'Apparel collections, digital products, features, packaging, customer experiences, and product roadmaps.',
    detail: 'Product development spans physical goods, digital features, and the customer experience that connects them.',
  },
  {
    id: 'fashion-development',
    title: 'Fashion Development',
    description: 'Garment concepts, collection planning, mockups, tech packs, sampling, fit feedback, and release preparation.',
    detail: 'WCG supports the full fashion development cycle from concept through sampling and manufacturing coordination.',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing and Sourcing',
    description: 'Coordinating product samples, materials, factories, packaging, production requirements, and supplier communication.',
    detail: 'WCG coordinates manufacturing relationships and production requirements. WCG does not own factories.',
  },
  {
    id: 'creative-direction',
    title: 'Creative Direction',
    description: 'Complete campaign worlds across photography, typography, styling, location, product presentation, and storytelling.',
    detail: 'Creative direction at WCG builds coherent worlds: not isolated assets: where every element supports the same narrative.',
  },
  {
    id: 'photography',
    title: 'Photography and Content',
    description: 'Visual content for ventures, products, campaigns, and social channels.',
    detail: 'Photography and content production that serves product presentation, campaign storytelling, and brand documentation.',
  },
  {
    id: 'launch-strategy',
    title: 'Launch Strategy',
    description: 'Product releases, websites, campaigns, content calendars, messaging, partnerships, and operational preparation.',
    detail: 'Launches are coordinated across product, web, content, operations, and messaging: not treated as a single announcement.',
  },
  {
    id: 'business-systems',
    title: 'Business Systems',
    description: 'Internal workflows, dashboards, documentation, processes, operating structures, and management tools.',
    detail: 'The systems that allow multiple ventures to operate without losing coherence: including WCG\'s own HQ OS.',
  },
  {
    id: 'technology',
    title: 'Technology and Automation',
    description: 'Software concepts, internal platforms, AI-assisted workflows, integrations, and operational automation.',
    detail: 'Technology development for internal operations and venture products, including planned AI integration through Willa.',
  },
  {
    id: 'community-development',
    title: 'Community Development',
    description: 'Products and platforms where audiences can participate, communicate, create, and build relationships.',
    detail: 'Community is treated as a product layer: not a marketing afterthought: in ventures like District88 and Last Exit.',
  },
  {
    id: 'events',
    title: 'Events',
    description: 'Event architecture for sports, entertainment, and cultural projects.',
    detail: 'WCG is designing event operations for WCG Sports and related entertainment work. No public events are scheduled. This is a capability under construction, not a current calendar.',
  },
  {
    id: 'client-partnerships',
    title: 'Client Partnerships',
    description: 'Working with selected founders and businesses when WCG can contribute meaningfully beyond a one-time deliverable.',
    detail: 'WCG works with a limited number of partners when the work fits the larger mission and allows meaningful contribution.',
  },
]

export interface CapabilityGroup {
  id: string
  title: string
  description: string
  capabilityIds: string[]
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'strategy',
    title: 'Strategy',
    description: 'Venture direction, positioning, and the plan that decides what gets built.',
    capabilityIds: ['venture-development', 'brand-strategy', 'launch-strategy'],
  },
  {
    id: 'brand',
    title: 'Brand',
    description: 'Identity, language, and visual systems that can hold a company over time.',
    capabilityIds: ['visual-identity'],
  },
  {
    id: 'technology',
    title: 'Technology',
    description: 'Websites, software, and the operating tools behind ventures.',
    capabilityIds: ['web-design', 'technology'],
  },
  {
    id: 'creative',
    title: 'Creative',
    description: 'Creative direction across product, campaign, and storytelling.',
    capabilityIds: ['creative-direction'],
  },
  {
    id: 'operations',
    title: 'Operations',
    description: 'Workflows, documentation, and systems that keep more than one venture running.',
    capabilityIds: ['business-systems', 'community-development', 'client-partnerships'],
  },
  {
    id: 'media',
    title: 'Media',
    description: 'Photography, content, and production used inside ventures and divisions.',
    capabilityIds: ['photography'],
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description: 'Product development, sourcing, and production coordination. WCG does not own factories.',
    capabilityIds: ['product-development', 'fashion-development', 'manufacturing'],
  },
  {
    id: 'events',
    title: 'Events',
    description: 'The architecture of live work. In development for sports and entertainment. Not a current event calendar.',
    capabilityIds: ['events'],
  },
]

export const capabilityApplications = [
  {
    industry: 'Sports',
    href: '/sports',
    uses: 'Technology, events, media, branding, operations, and commerce.',
  },
  {
    industry: 'Entertainment',
    href: '/entertainment',
    uses: 'Brand development, media, content, technology, and partnerships.',
  },
  {
    industry: 'Housing',
    href: '/living',
    uses: 'Technology, product development, operations, branding, and customer experience.',
  },
]

export const currentWork: CurrentWorkItem[] = [
  {
    id: 'cw-001',
    title: 'District88 marketplace architecture',
    category: 'Platform Development',
    status: 'In Development',
    ventureSlug: 'district88',
    description: 'Core marketplace systems including authentication, seller tools, and buyer protections.',
    updated: '2026-08-04',
  },
  {
    id: 'cw-002',
    title: 'Operation Bloom collection sampling',
    category: 'Product Development',
    status: 'In Production',
    ventureSlug: 'velvair-studios',
    description: 'Garment sampling for After Winter Pants, hoodies, and coordinated accessories.',
    updated: '2026-08-04',
  },
  {
    id: 'cw-003',
    title: 'WCG HQ OS core modules',
    category: 'Internal Systems',
    status: 'In Development',
    ventureSlug: 'wcg-hq-os',
    description: 'Projects, brands, tasks, and content management modules for internal operations.',
    updated: '2026-08-04',
  },
  {
    id: 'cw-004',
    title: 'Last Exit crew architecture',
    category: 'Product Concept',
    status: 'Research',
    ventureSlug: 'last-exit',
    description: 'Crew profiles, vehicle garages, and group communication feature design.',
    updated: '2026-08-04',
  },
  {
    id: 'cw-005',
    title: 'Kaivin essentials development',
    category: 'Product Development',
    status: 'In Development',
    ventureSlug: 'kaivin',
    description: 'Premium heavyweight garment concepts and material sourcing.',
    updated: '2026-08-04',
  },
  {
    id: 'cw-006',
    title: 'Divergent Studios: EXHIBITION 001: NOVA',
    category: 'Fashion Development',
    status: 'In Development',
    ventureSlug: 'divergent-studios',
    description:
      'Heavyweight matching-set exploration for NOVA. Specifications, packaging, and a digital garment identity remain proposals until sampling and approval.',
    updated: '2026-12-17',
  },
  {
    id: 'cw-007',
    title: 'Willa architecture planning',
    category: 'Internal Technology',
    status: 'Research',
    ventureSlug: 'willa',
    description: 'Defining the intelligence layer role across WCG operations.',
    updated: '2026-08-04',
  },
  {
    id: 'cw-008',
    title: 'WCG public website rebuild',
    category: 'Company Infrastructure',
    status: 'In Development',
    description: 'Corporate foundation, design system, and venture directory for wilsoncollectivegroup.com.',
    updated: '2026-08-04',
  },
  {
    id: 'cw-009',
    title: 'Offstage Office service system',
    category: 'Creative Services',
    status: 'In Production',
    ventureSlug: 'offstage-office',
    description: 'Artist intake, custom website delivery, and accessible service packages for independent musicians.',
    updated: '2026-09-03',
  },
  {
    id: 'cw-010',
    title: 'Hour25 brand and product foundation',
    category: 'Consumer Product',
    status: 'In Production',
    ventureSlug: 'hour25',
    description: 'Brand system, beverage direction, packaging language, and sourcing research for a functional beverage.',
    updated: '2026-09-03',
  },
  {
    id: 'cw-012',
    title: 'BITHXR identity and garment exploration',
    category: 'Fashion Development',
    status: 'In Development',
    ventureSlug: 'bithxr',
    description:
      'Naming, philosophy, and the first description of an alternative fashion language. No samples, manufacturer, or release are confirmed.',
    updated: '2026-12-17',
  },
  {
    id: 'cw-011',
    title: 'WCG Sports format architecture',
    category: 'Division Development',
    status: 'In Development',
    description:
      'Design of 3v3 basketball, 5v5 soccer, and 7v7 football, plus the athlete record and event operations system. No events are scheduled.',
    updated: '2026-09-20',
  },
]

export const contactCategories: ContactCategory[] = [
  {
    id: 'venture',
    label: 'Build a venture with WCG',
    description: 'Propose a new venture or explore building a company together.',
    href: '/contact?type=venture',
  },
  {
    id: 'client',
    label: 'Client project inquiry',
    description: 'Discuss a client project where WCG can contribute meaningfully.',
    href: '/contact?type=client',
  },
  {
    id: 'creative',
    label: 'Creative collaboration',
    description: 'Photography, creative direction, or cultural collaboration.',
    href: '/contact?type=creative',
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing or supplier relationship',
    description: 'Production, sourcing, or supplier partnerships.',
    href: '/contact?type=manufacturing',
  },
  {
    id: 'sports',
    label: 'Sports partnership or format conversation',
    description: 'Events, athlete development, sports media, or building alongside WCG Sports.',
    href: '/sports/partners',
  },
  {
    id: 'team',
    label: 'Employment or team interest',
    description: 'Interest in joining or contributing to WCG ventures.',
    href: '/careers',
  },
  {
    id: 'press',
    label: 'Media or press',
    description: 'Press inquiries and media requests.',
    href: '/contact?type=press',
  },
  {
    id: 'general',
    label: 'General company inquiry',
    description: 'Any other question about Wilson Collective Group.',
    href: '/contact?type=general',
  },
]
