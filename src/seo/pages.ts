import type { SeoFields } from './types'

/** Core public page metadata: titles use pipe format; brand is not appended twice. */
export const corePageSeo: Record<string, SeoFields & { h1: string }> = {
  landing: {
    path: '/',
    seoTitle: 'Wilson Collective Group',
    seoDescription:
      'Wilson Collective Group: an independent venture studio founded by Devin Wilson in Raleigh, North Carolina.',
    h1: 'Wilson Collective Group',
    noIndex: true,
    titleAsIs: true,
  },
  home: {
    path: '/home',
    seoTitle: 'Wilson Collective Group | Independent Venture Studio',
    seoDescription:
      'Wilson Collective Group is a Raleigh-based venture studio building brands, digital products, cultural platforms, and creative systems from idea through launch.',
    h1: 'We build companies, products and systems across culture, technology and commerce.',
    titleAsIs: true,
  },
  company: {
    path: '/company',
    seoTitle: 'Company | Wilson Collective Group',
    seoDescription:
      'Wilson Collective Group is a Raleigh venture studio and operating company founded by Devin Wilson to build businesses, brands, technology, and cultural projects.',
    h1: 'The company behind the work.',
    titleAsIs: true,
    structuredDataType: 'AboutPage',
  },
  founder: {
    path: '/founder',
    seoTitle: 'Devin Wilson | Founder of Wilson Collective Group',
    seoDescription:
      'Meet Devin Wilson, founder of Wilson Collective Group, and learn how a lifelong drive to build became a Raleigh-based portfolio of brands and products.',
    h1: 'Devin Wilson, Founder of Wilson Collective Group',
    titleAsIs: true,
    structuredDataType: 'ProfilePage',
  },
  ventures: {
    path: '/ventures',
    seoTitle: 'Ventures | Wilson Collective Group',
    seoDescription:
      'The Wilson Collective Group portfolio: companies, brands, products, and ventures labeled by status across fashion, technology, housing, sports, entertainment, and more.',
    h1: 'What WCG builds and operates.',
    titleAsIs: true,
    structuredDataType: 'CollectionPage',
  },
  capabilities: {
    path: '/capabilities',
    seoTitle: 'Capabilities | Wilson Collective Group',
    seoDescription:
      'The capabilities Wilson Collective Group uses to build and operate ventures: strategy, brand, technology, creative, operations, media, manufacturing, and events.',
    h1: 'What WCG can actually do.',
    titleAsIs: true,
  },
  currentWork: {
    path: '/current-work',
    seoTitle: 'Current Work | What Wilson Collective Group Is Building',
    seoDescription:
      'Follow active WCG development across District88, fashion products, internal software, artificial intelligence, client work and creative projects.',
    h1: 'Currently Being Built',
    titleAsIs: true,
  },
  journal: {
    path: '/journal',
    seoTitle: 'Journal | Wilson Collective Group',
    seoDescription:
      'Notes from inside the build. First-person writing by Devin Wilson, founder of Wilson Collective Group.',
    h1: 'Journal',
    titleAsIs: true,
    structuredDataType: 'CollectionPage',
  },
  archive: {
    path: '/archive',
    seoTitle: 'WCG Archive | Concepts, Research and Earlier Work',
    seoDescription:
      'Explore past concepts, earlier versions, research, and delayed ideas that shaped Wilson Collective Group’s current direction and future work.',
    h1: 'Historical Record: Public Edition 02',
    titleAsIs: true,
    structuredDataType: 'CollectionPage',
  },
  partnerships: {
    path: '/partnerships',
    seoTitle: 'Partnerships | Wilson Collective Group',
    seoDescription:
      'How Wilson Collective Group works with brands, athletes, artists, creators, and other organizations when there is a genuine reason to build together.',
    h1: 'Partnerships.',
    titleAsIs: true,
  },
  contact: {
    path: '/contact',
    seoTitle: 'Contact | Wilson Collective Group',
    seoDescription:
      'Contact Wilson Collective Group in Raleigh, North Carolina for general, business, partnership, media, or venture conversations.',
    h1: 'Contact.',
    titleAsIs: true,
    structuredDataType: 'ContactPage',
  },
  directory: {
    path: '/directory',
    seoTitle: 'Wilson Collective Group Directory | Ventures and Company Information',
    seoDescription:
      'Find Wilson Collective Group ventures, departments, contact paths, company information, project records and official resources.',
    h1: 'Company Directory',
    titleAsIs: true,
  },
  careers: {
    path: '/careers',
    seoTitle: 'Careers | Wilson Collective Group',
    seoDescription:
      'Explore employment and team opportunities at Wilson Collective Group, an independent venture studio in Raleigh, North Carolina.',
    h1: 'Careers at WCG',
    titleAsIs: true,
  },
  apply: {
    path: '/apply',
    seoTitle: 'Apply to Work With WCG | Founders, Brands & Artists',
    seoDescription:
      'Tell Wilson Collective Group what you are building. Apply for brand, web, launch, creative, or operational support from WCG.',
    h1: 'Apply to WCG',
    titleAsIs: true,
  },
  editorialPolicy: {
    path: '/editorial-policy',
    seoTitle: 'Editorial Policy | WCG Journal and Public Records',
    seoDescription:
      'How Wilson Collective Group handles authorship, historical reconstruction, revisions, AI-assisted drafting and public documentation standards.',
    h1: 'Editorial Policy',
    titleAsIs: true,
  },
  privateHq: {
    path: '/hq',
    seoTitle: 'Private HQ | Wilson Collective Group',
    seoDescription: 'Internal access for authorized Wilson Collective Group team members.',
    h1: 'Private HQ',
    noIndex: true,
    noFollow: true,
    titleAsIs: true,
  },
  industries: {
    path: '/industries',
    seoTitle: 'Industries | Wilson Collective Group',
    seoDescription:
      'The industries Wilson Collective Group is building across, including sports, entertainment, housing, fashion, technology, media, and commerce. Each field is labeled by status.',
    h1: 'Where WCG operates.',
    titleAsIs: true,
  },
  living: {
    path: '/living',
    seoTitle: 'WCG Living | Housing & Residential Division of Wilson Collective Group',
    seoDescription:
      "WCG Living is Wilson Collective Group's housing and residential division, providing property branding, websites, photography, content, digital experiences, and creative systems while building toward property ownership and development.",
    h1: 'Building the brands, experiences, and systems behind where people live.',
    titleAsIs: true,
  },
  livingStudio: {
    path: '/living/studio',
    seoTitle: 'WCG Living Studio | Property Branding, Web & Creative Services',
    seoDescription:
      'WCG Living Studio provides branding, websites, content, photography, video, marketing creative, and digital experiences for apartment communities, developers, builders, and residential companies in Raleigh and the Triangle.',
    h1: 'We help properties become brands people want to live in.',
    titleAsIs: true,
  },
  livingWork: {
    path: '/living/work',
    seoTitle: 'WCG Living Work | Client Projects and Concept Studies',
    seoDescription:
      'View WCG Living client work and independent concept studies for apartment branding, townhome identity, and residential website design.',
    h1: 'Work for the Residential Industry',
    titleAsIs: true,
  },
  livingVision: {
    path: '/living/vision',
    seoTitle: 'WCG Living Vision | Roadmap from Studio to Development',
    seoDescription:
      "Explore WCG Living's long-term roadmap: from Studio services available now toward property ownership, residential technology, and development.",
    h1: 'This Starts With Studio.',
    titleAsIs: true,
  },
  livingContact: {
    path: '/living/contact',
    seoTitle: 'Start a Project | WCG Living Studio',
    seoDescription:
      'Tell WCG Living about your residential property, development, or housing brand. Request branding, website, photography, content, or launch creative support.',
    h1: 'Tell Us About the Property.',
    titleAsIs: true,
  },
  entertainment: {
    path: '/entertainment',
    seoTitle: 'WCG Entertainment | Wilson Collective Group',
    seoDescription:
      'WCG Entertainment develops artists, creators, stories, and intellectual property across music, film, live events, fashion, and digital media.',
    h1: 'Build the world.',
    titleAsIs: true,
  },
  entertainmentSystem: {
    path: '/entertainment/system',
    seoTitle: 'The Entertainment System | 34 Directions Inside WCG Entertainment',
    seoDescription:
      'The full map of WCG Entertainment: 34 verticals across talent, music, film, creators, events, and IP, each marked active, pilot, developing, or future.',
    h1: 'Entertainment is bigger than music.',
    titleAsIs: true,
    structuredDataType: 'CollectionPage',
  },
  entertainmentArtists: {
    path: '/entertainment/artists',
    seoTitle: 'WCG Artist Development | Independent Artist Program',
    seoDescription:
      'A selective pilot for independent musicians covering creative direction, branding, digital infrastructure, content, photography, and release strategy.',
    h1: "We don't just build artists. We build the world around them.",
    titleAsIs: true,
  },
  entertainmentWork: {
    path: '/entertainment/work',
    seoTitle: 'WCG Entertainment Work | Projects, Case Studies & Records',
    seoDescription:
      'The record of WCG Entertainment work across artists, music, film, creators, events, fashion, intellectual property, and original productions.',
    h1: 'The Entertainment Record',
    titleAsIs: true,
  },
  entertainmentApply: {
    path: '/entertainment/apply',
    seoTitle: 'Private Access | WCG Entertainment',
    seoDescription:
      'Invitation-only access to the WCG Artist Development programme.',
    h1: 'Private access.',
    noIndex: true,
    noFollow: true,
    titleAsIs: true,
  },
  sports: {
    path: '/sports',
    seoTitle: 'WCG Sports | Sports & Entertainment Division of Wilson Collective Group',
    seoDescription:
      'WCG Sports is building a platform around competition, athletes, events, and media: 3v3 basketball, 5v5 soccer, and 7v7 football, all currently in development.',
    h1: 'Sports. Built different.',
    titleAsIs: true,
  },
  sportsBasketball: {
    path: '/sports/basketball',
    seoTitle: 'WCG Basketball 3v3 | Half-Court Competition Format',
    seoDescription:
      'WCG 3v3 basketball is a half-court competition format in development: compact tournaments, player and team records, live scoring, and event media. Not yet operating.',
    h1: 'Basketball 3v3',
    titleAsIs: true,
  },
  sportsSoccer: {
    path: '/sports/soccer',
    seoTitle: 'WCG Soccer 5v5 | Small-Sided Competition Format',
    seoDescription:
      'WCG 5v5 soccer is a small-sided competition format in development: compact tournaments, team registration, standings, match results, and event media. Not yet operating.',
    h1: 'Soccer 5v5',
    titleAsIs: true,
  },
  sportsFootball: {
    path: '/sports/football',
    seoTitle: 'WCG Football 7v7 | Passing-Game Competition Format',
    seoDescription:
      'WCG 7v7 football is a passing-game competition format in development: showcase events, athlete profiles, performance records, and exposure-oriented media. Not yet operating.',
    h1: 'Football 7v7',
    titleAsIs: true,
  },
  sportsEvents: {
    path: '/sports/events',
    seoTitle: 'WCG Sports Events | Tournaments, Brackets and Event Operations',
    seoDescription:
      'The event architecture behind WCG Sports: qualifiers, regional events, championships, registration, brackets, scheduling, officials, and family tools. All in development.',
    h1: 'Events are the product.',
    titleAsIs: true,
    structuredDataType: 'CollectionPage',
  },
  sportsAthletes: {
    path: '/sports/athletes',
    seoTitle: 'WCG Athletes & Teams | The Athlete Card and Performance Record',
    seoDescription:
      'The WCG Athlete Card and team system in development: verified performance records, event history, highlights, team management, and rankings built only from real results.',
    h1: 'A record the athlete owns.',
    titleAsIs: true,
  },
  sportsMedia: {
    path: '/sports/media',
    seoTitle: 'WCG Sports Media & Studios | Editorial Sports Photography and Film',
    seoDescription:
      'WCG Sports Media and WCG Studios: editorial sports photography, video, documentary, and event coverage for athletes, teams, brands, and WCG ventures.',
    h1: 'Document the culture, not just the result.',
    titleAsIs: true,
  },
  sportsPlatform: {
    path: '/sports/platform',
    seoTitle: 'WCG Sports Platform | One Connected Sports Management System',
    seoDescription:
      'The technology behind WCG Sports: athlete and team identity, registration, payments, brackets, scores, statistics, media, and the internal operations command center.',
    h1: 'One system, not six vendors.',
    titleAsIs: true,
  },
  sportsPartners: {
    path: '/sports/partners',
    seoTitle: 'Partner With WCG Sports | Brands, Sponsorship and Athlete Management',
    seoDescription:
      'Brands × Sports, sponsorship structure, WCG Talent athlete management, and athlete brand development: the commercial layer of WCG Sports & Entertainment.',
    h1: 'Brands × Sports',
    titleAsIs: true,
  },
  sportsCulture: {
    path: '/sports/culture',
    seoTitle: 'Sports × Entertainment | Where Sports Meets Culture at WCG',
    seoDescription:
      'Athletes are entertainers and artists shape sports culture. WCG Sports & Entertainment operates at the intersection: collaborations, releases, events, and documentaries.',
    h1: 'Where sports meets culture.',
    titleAsIs: true,
  },
  sportsFuture: {
    path: '/sports/future',
    seoTitle: 'The Future of WCG Sports | Formats, Experiences and the Athletic Club',
    seoDescription:
      'Future WCG Sports directions: additional competitive formats, WCG All Day experiences, the Vault collectibles concept, gaming, and the long-term WCG Athletic Club.',
    h1: 'More on the way.',
    titleAsIs: true,
  },
  building: {
    path: '/building',
    seoTitle: 'Building | Wilson Collective Group',
    seoDescription:
      'A living record of every Wilson Collective Group division, venture, platform, and concept: labelled live, in production, in development, coming soon, future, or exploring.',
    h1: 'Building.',
    titleAsIs: true,
    structuredDataType: 'CollectionPage',
  },
  portal: {
    path: '/portal',
    seoTitle: 'Client Portal | Wilson Collective Group',
    seoDescription: 'Private client portal for authorized Wilson Collective Group partners.',
    h1: 'Client Portal',
    noIndex: true,
    noFollow: true,
    titleAsIs: true,
  },
}

export function getCorePageSeo(key: keyof typeof corePageSeo) {
  return corePageSeo[key]
}
