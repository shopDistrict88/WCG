export interface NavItem {
  label: string
  href: string
  description?: string
}

export type PrimaryNavId =
  | 'company'
  | 'ventures'
  | 'industries'
  | 'capabilities'
  | 'journal'
  | 'partnerships'
  | 'contact'

export interface PrimaryNavItem extends NavItem {
  id: PrimaryNavId
  menu?: 'ventures' | 'industries' | 'capabilities'
  /** Path prefixes that keep this item active. */
  prefixes: string[]
}

export const primaryNav: PrimaryNavItem[] = [
  {
    id: 'company',
    label: 'Company',
    href: '/company',
    prefixes: ['/company', '/founder'],
  },
  {
    id: 'ventures',
    label: 'Ventures',
    href: '/ventures',
    menu: 'ventures',
    prefixes: ['/ventures', '/building', '/archive', '/current-work'],
  },
  {
    id: 'industries',
    label: 'Industries',
    href: '/industries',
    menu: 'industries',
    prefixes: ['/industries', '/sports', '/entertainment', '/living'],
  },
  {
    id: 'capabilities',
    label: 'Services',
    href: '/services',
    menu: 'capabilities',
    prefixes: ['/services', '/capabilities', '/pricing', '/work', '/faq', '/locations', '/start-a-project'],
  },
  {
    id: 'journal',
    label: 'Journal',
    href: '/journal',
    prefixes: ['/journal'],
  },
  {
    id: 'partnerships',
    label: 'Partnerships',
    href: '/partnerships',
    prefixes: ['/partnerships'],
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '/contact',
    prefixes: ['/contact'],
  },
]

export function isPrimaryNavActive(pathname: string, href: string): boolean {
  const item = primaryNav.find((entry) => entry.href === href)
  const prefixes = item?.prefixes ?? [href]
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
}

export const ventureStageLinks: NavItem[] = [
  { label: 'Active', href: '/ventures?stage=active', description: 'Ventures operating or already in public use.' },
  { label: 'In Production', href: '/ventures?stage=in-production', description: 'Work being made, sampled, or prepared for release.' },
  { label: 'In Development', href: '/ventures?stage=in-development', description: 'Projects with structure that are not yet operating.' },
  { label: 'Exploring', href: '/ventures?stage=exploring', description: 'Research and early direction, not a launch claim.' },
  { label: 'Archive', href: '/archive', description: 'Historical work. Not current activity.' },
]

export const ventureMenuExtras: NavItem[] = [
  { label: 'Building', href: '/building', description: 'What WCG is working on now.' },
]

export const ventureMenuFeatured = [
  { slug: 'district88', href: '/ventures/district88' },
  { slug: 'offstage-office', href: '/ventures/offstage-office' },
  { slug: 'hour25', href: '/ventures/hour25' },
  { slug: 'bithxr', href: '/ventures/bithxr' },
  { slug: 'divergent-studios', href: '/ventures/divergent-studios' },
] as const

export const industryMenuLinks: NavItem[] = [
  {
    label: 'Sports',
    href: '/sports',
    description: 'Competition, athletes, events, media, and sports culture.',
  },
  {
    label: 'Entertainment',
    href: '/entertainment',
    description: 'Music, artists, creators, media, events, and original projects.',
  },
  {
    label: 'Housing',
    href: '/living',
    description: 'Digital experiences and technology for residential communities.',
  },
  {
    label: 'Fashion',
    href: '/industries#fashion',
    description: 'Brands, products, identity, and apparel development.',
  },
  {
    label: 'Technology',
    href: '/industries#technology',
    description: 'Software, platforms, and internal operating systems.',
  },
  {
    label: 'Media',
    href: '/industries#media',
    description: 'Photography, video, storytelling, and cultural documentation.',
  },
  {
    label: 'Commerce',
    href: '/industries#commerce',
    description: 'Marketplaces, product sales, and direct-to-consumer systems.',
  },
  {
    label: 'Culture',
    href: '/industries#culture',
    description: 'Community, creative platforms, and cultural projects.',
  },
  {
    label: 'Manufacturing',
    href: '/industries#manufacturing',
    description: 'Sourcing, sampling, and production coordination.',
  },
]

export const serviceMenuLinks: NavItem[] = [
  { label: 'All services', href: '/services', description: 'Websites, brands, software, and selected client work.' },
  { label: 'Websites', href: '/services/web-design', description: 'Design, development, redesign, and upkeep.' },
  { label: 'Commerce', href: '/services/ecommerce-development', description: 'Stores with a real order path.' },
  { label: 'Software', href: '/services/software-development', description: 'Tools built around one operation.' },
  { label: 'Marketing', href: '/services/digital-marketing', description: 'Planning and content. No ranking guarantees.' },
  { label: 'Branding', href: '/services/branding', description: 'Position, name, and a visual system.' },
  { label: 'Clothing brands', href: '/services/clothing-brand-development', description: 'From an idea toward a garment.' },
  { label: 'Venture studio', href: '/services/venture-studio', description: 'Company building. Not a venture fund.' },
  { label: 'Artists', href: '/services/artist-development', description: 'Offstage Office, still in development.' },
  { label: 'Raleigh', href: '/locations/raleigh', description: 'Where the company is based.' },
  { label: 'Pricing', href: '/pricing', description: 'Quotes follow a scope. No package menu.' },
  { label: 'Start a project', href: '/start-a-project', description: 'Send a note. It is not a contract.' },
]

export const capabilityMenuLinks: NavItem[] = [
  { label: 'Strategy', href: '/capabilities#strategy', description: 'Venture direction, positioning, and launch architecture.' },
  { label: 'Brand', href: '/capabilities#brand', description: 'Identity, language, and visual systems.' },
  { label: 'Technology', href: '/capabilities#technology', description: 'Web, software, and operating tools.' },
  { label: 'Creative', href: '/capabilities#creative', description: 'Creative direction across product, campaign, and content.' },
  { label: 'Operations', href: '/capabilities#operations', description: 'Systems that keep ventures running.' },
  { label: 'Media', href: '/capabilities#media', description: 'Photography, content, and production.' },
  { label: 'Manufacturing', href: '/capabilities#manufacturing', description: 'Product development, sourcing, and production.' },
  { label: 'Events', href: '/capabilities#events', description: 'Event architecture for sports, entertainment, and culture.' },
]

export interface FooterColumn {
  label: string
  href?: string
  links: NavItem[]
}

export const footerColumns: FooterColumn[] = [
  {
    label: 'Company',
    href: '/company',
    links: [
      { label: 'Founder', href: '/founder' },
      { label: 'Services', href: '/services' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Capabilities', href: '/capabilities' },
      { label: 'Directory', href: '/directory' },
      { label: 'Careers', href: '/careers' },
      { label: 'Editorial Policy', href: '/editorial-policy' },
    ],
  },
  {
    label: 'Ventures',
    href: '/ventures',
    links: [
      { label: 'Building', href: '/building' },
      { label: 'Archive', href: '/archive' },
      { label: 'District88', href: '/ventures/district88' },
      { label: 'Offstage Office', href: '/ventures/offstage-office' },
      { label: 'Hour25', href: '/ventures/hour25' },
      { label: 'BITHXR', href: '/ventures/bithxr' },
      { label: 'Divergent Studios', href: '/ventures/divergent-studios' },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    links: [
      { label: 'Sports', href: '/sports' },
      { label: 'Entertainment', href: '/entertainment' },
      { label: 'Housing', href: '/living' },
      { label: 'Fashion', href: '/industries#fashion' },
      { label: 'Technology', href: '/industries#technology' },
      { label: 'Media', href: '/industries#media' },
      { label: 'Commerce', href: '/industries#commerce' },
    ],
  },
  {
    label: 'Sports',
    href: '/sports',
    links: [
      { label: 'Basketball 3V3', href: '/sports/basketball' },
      { label: 'Soccer 5V5', href: '/sports/soccer' },
      { label: 'Football 7V7', href: '/sports/football' },
      { label: 'Events', href: '/sports/events' },
      { label: 'Athletes', href: '/sports/athletes' },
      { label: 'Future Sports', href: '/sports/future' },
    ],
  },
  {
    label: 'Entertainment',
    href: '/entertainment',
    links: [
      { label: 'Artists', href: '/entertainment/artists' },
      { label: 'System', href: '/entertainment/system' },
      { label: 'Work', href: '/entertainment/work' },
      { label: 'Offstage Office', href: '/ventures/offstage-office' },
    ],
  },
  {
    label: 'Living',
    href: '/living',
    links: [
      { label: 'Studio', href: '/living/studio' },
      { label: 'Work', href: '/living/work' },
      { label: 'Vision', href: '/living/vision' },
      { label: 'Inquire', href: '/living/contact' },
    ],
  },
  {
    label: 'Connect',
    links: [
      { label: 'Search', href: '/search' },
      { label: 'Journal', href: '/journal' },
      { label: 'Partnerships', href: '/partnerships' },
      { label: 'Contact', href: '/contact' },
      { label: 'Start a project', href: '/start-a-project' },
      { label: 'Apply', href: '/apply' },
      { label: 'General', href: '/contact?type=general' },
      { label: 'Business', href: '/contact?type=business' },
      { label: 'Media', href: '/contact?type=media' },
    ],
  },
]

export const contactInquiryTypes: NavItem[] = [
  { label: 'General', href: '/contact?type=general' },
  { label: 'Business', href: '/contact?type=business' },
  { label: 'Partnerships', href: '/contact?type=partnerships' },
  { label: 'Media', href: '/contact?type=media' },
  { label: 'Venture Opportunities', href: '/contact?type=venture' },
]

export const directoryDepartments = [
  {
    id: 'general',
    name: 'General Inquiries',
    contact: 'support@wilsoncollectivegroup.com',
    description: 'Company information, general questions, and routing to the right team.',
  },
  {
    id: 'sports',
    name: 'WCG Sports',
    contact: 'support@wilsoncollectivegroup.com',
    description:
      'Sports formats, events, athlete development, sports media, and partnership conversations. The division is in development and is not currently registering teams or running events.',
  },
  {
    id: 'entertainment',
    name: 'WCG Entertainment',
    contact: 'support@wilsoncollectivegroup.com',
    description:
      'Artist development, creative direction, production, and entertainment partnerships. The artist programme is invitation only.',
  },
  {
    id: 'living',
    name: 'WCG Living',
    contact: 'support@wilsoncollectivegroup.com',
    description: 'Property branding, residential creative services, and WCG Living Studio projects.',
  },
  {
    id: 'ventures',
    name: 'Venture Development',
    contact: 'venture@wilsoncollectivegroup.com',
    description: 'New venture proposals and partnership discussions.',
  },
  {
    id: 'client',
    name: 'Client Projects',
    contact: 'support@wilsoncollectivegroup.com',
    description: 'Client project inquiries and creative collaboration.',
  },
  {
    id: 'careers',
    name: 'Team & Careers',
    contact: 'team@wilsoncollectivegroup.com',
    description: 'Employment interest and team contributions.',
  },
]
