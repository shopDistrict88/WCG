import type {
  CrossoverProject,
  DivisionLink,
  EcosystemActor,
  EventConcept,
  EventStage,
  ManagementCapability,
  MediaProperty,
  OperationalLayer,
  PartnerCategory,
  PlatformModule,
  ProfileSection,
  ServiceArea,
  SportsPillar,
} from './types'

/* ------------------------------------------------------------------ */
/* The ecosystem argument                                              */
/* ------------------------------------------------------------------ */

export const platformStatement = {
  headline: ['The game is only', 'the beginning.'],
  note: 'WCG Sports is in development. Nothing on this page is operating today.',
}

export const platformBody = [
  'WCG Sports is being developed as a multi-sport ecosystem rather than a tournament operation. The goal is not to organise games. Games are the easiest part of this and the part the category is already saturated with.',
  'The harder and more interesting problem is everything around the competition. A player wants a record of what they did. A team wants an identity and somewhere to manage itself. A parent wants to know what field and what time without sending four messages. A sponsor wants to know what they actually bought. A photographer wants the work to go somewhere. Every one of those needs currently lives in a different tool, or in nobody\'s tool at all.',
  'WCG is building toward one connected environment around competition: where the event, the record, the media, and the community are the same system rather than five vendors stitched together by a spreadsheet and a group chat.',
]

/** Everyone a sports platform has to serve. Used as a dense editorial grid. */
export const ecosystemActors: EcosystemActor[] = [
  { id: 'teams', name: 'Teams', role: 'Identity, roster, record' },
  { id: 'athletes', name: 'Athletes', role: 'Profile, performance, recognition' },
  { id: 'coaches', name: 'Coaches', role: 'Management, schedule, communication' },
  { id: 'fans', name: 'Fans', role: 'Scores, media, community' },
  { id: 'creators', name: 'Creators', role: 'Access, distribution, credit' },
  { id: 'scouts', name: 'Scouts', role: 'Verified performance history' },
  { id: 'sponsors', name: 'Sponsors', role: 'Reach, activation, reporting' },
  { id: 'brands', name: 'Brands', role: 'Culture, collaboration, campaigns' },
  { id: 'venues', name: 'Venues', role: 'Scheduling, capacity, operations' },
  { id: 'media', name: 'Media', role: 'Coverage, rights, archive' },
  { id: 'events', name: 'Events', role: 'Registration, brackets, results' },
  { id: 'commerce', name: 'Commerce', role: 'Merch, tickets, products' },
  { id: 'community', name: 'Community', role: 'Discussion, following, belonging' },
]

/** The seven layers the division is being designed to combine. */
export const sportsPillars: SportsPillar[] = [
  {
    id: 'competition',
    code: '01',
    name: 'Competition',
    description:
      'Three planned formats, real brackets, and a result that is recorded rather than remembered.',
    status: 'in-development',
  },
  {
    id: 'media',
    code: '02',
    name: 'Media',
    description:
      'Photography, video, and editorial built into the event rather than added afterwards.',
    status: 'in-development',
  },
  {
    id: 'athlete-development',
    code: '03',
    name: 'Athlete Development',
    description:
      'A performance record the athlete owns, and an environment designed to make ability visible.',
    status: 'in-development',
  },
  {
    id: 'events',
    code: '04',
    name: 'Events',
    description:
      'Production, operations, venues, officials, and the full day rather than the game alone.',
    status: 'in-development',
  },
  {
    id: 'community',
    code: '05',
    name: 'Community',
    description:
      'The social layer around competition: following teams, following athletes, being there.',
    status: 'future',
  },
  {
    id: 'commerce',
    code: '06',
    name: 'Commerce',
    description:
      'Registration, merchandise, products, and the commercial layer that makes the rest sustainable.',
    status: 'future',
  },
  {
    id: 'technology',
    code: '07',
    name: 'Technology',
    description:
      'The connective system underneath all of it, so the layers are one product rather than six.',
    status: 'in-development',
  },
]

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

export const eventsIntro = {
  headline: 'Events are the product.',
  paragraphs: [
    'WCG Sports will eventually produce its own events. Not as a calendar of rentals, but as a format with a name, a standard, and a reason to travel for it.',
    'None of the event concepts below currently exist. They have not run, they are not scheduled, and there is nothing to register for. They are named here because naming the ambition and labelling it accurately is more useful than describing it vaguely.',
  ],
}

export const eventConcepts: EventConcept[] = [
  {
    id: 'wcg-3v3',
    code: 'EV / 01',
    name: 'WCG 3V3',
    status: 'in-development',
    description:
      'The core half-court basketball event. Compact bracket, single venue, result the same day.',
    formats: ['basketball'],
  },
  {
    id: 'wcg-5v5',
    code: 'EV / 02',
    name: 'WCG 5V5',
    status: 'in-development',
    description:
      'Small-sided soccer built to be watched as much as played. Short matches, full bracket.',
    formats: ['soccer'],
  },
  {
    id: 'wcg-7v7',
    code: 'EV / 03',
    name: 'WCG 7V7',
    status: 'in-development',
    description:
      'Passing-game football with high repetition volume and a complete performance record.',
    formats: ['football'],
  },
  {
    id: 'wcg-showcase',
    code: 'EV / 04',
    name: 'WCG SHOWCASE',
    status: 'future',
    description:
      'An exposure-oriented format built around individual performance, athlete profiles, and media coverage rather than a team trophy.',
    formats: ['all'],
  },
  {
    id: 'wcg-open',
    code: 'EV / 05',
    name: 'WCG OPEN',
    status: 'future',
    description:
      'Open-entry competition. Anyone can register a team, the bracket decides everything after that.',
    formats: ['all'],
  },
  {
    id: 'wcg-championship',
    code: 'EV / 06',
    name: 'WCG CHAMPIONSHIP',
    status: 'future',
    description:
      'The terminal event of a competitive season, reached by qualification rather than entry.',
    formats: ['all'],
  },
  {
    id: 'wcg-all-day',
    code: 'EV / 07',
    name: 'WCG ALL DAY',
    status: 'future',
    description:
      'The flagship concept: a full day where competition is one component alongside music, fashion, food, art, and creators.',
    formats: ['all'],
  },
]

export const eventStructureIntro =
  'A single tournament is an event. A path between tournaments is an ecosystem. The structure below is how WCG intends competition to connect, so that a result in a local bracket eventually means something beyond that afternoon.'

export const eventStages: EventStage[] = [
  {
    id: 'qualifier',
    name: 'Qualifier',
    description: 'Local, open entry. The front door into WCG competition.',
  },
  {
    id: 'regional',
    name: 'Regional Event',
    description: 'Qualified teams compete against a wider field across a region.',
  },
  {
    id: 'championship',
    name: 'Championship',
    description: 'The decisive event for a format within a competitive cycle.',
  },
  {
    id: 'finals',
    name: 'WCG Finals',
    description:
      'The terminal event across formats: the version of this that only makes sense once the layers beneath it are real.',
  },
]

export const operationsIntro = {
  headline: 'One connected experience.',
  paragraphs: [
    'Sports operations are usually assembled from unrelated tools. Registration in one system, payments in another, schedules in a spreadsheet, communication in a group chat, scores on a whiteboard, photos in a shared drive nobody can find. Every one of those seams is where an event day goes wrong.',
    'WCG Sports is being architected so those layers are one product. Not because the individual tools are bad, but because the seams between them are what a parent, a coach, and an official actually experience.',
  ],
}

export const operationalLayers: OperationalLayer[] = [
  {
    id: 'ops-registration',
    label: 'Registration',
    status: 'in-development',
    items: [
      'Online registration',
      'Team registration',
      'Player registration',
      'Payment',
      'Waivers',
      'Check-in',
    ],
  },
  {
    id: 'ops-competition',
    label: 'Competition',
    status: 'in-development',
    items: ['Divisions', 'Brackets', 'Scheduling', 'Live scores', 'Standings', 'Results'],
  },
  {
    id: 'ops-venue',
    label: 'Venue & Day-Of',
    status: 'future',
    items: [
      'Venue information',
      'Event maps',
      'Parking information',
      'Officials',
      'Event staff',
      'Notifications',
    ],
  },
  {
    id: 'ops-media',
    label: 'Media & Aftermath',
    status: 'future',
    items: [
      'Photography',
      'Highlights',
      'Awards',
      'Merchandise',
      'Sponsor activations',
      'Post-event recap',
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Athletes                                                            */
/* ------------------------------------------------------------------ */

export const athletesIntro = {
  headline: 'A record the athlete owns.',
  paragraphs: [
    'Most athletes below the professional level have no durable record of what they did. Performances live in memory, in a parent\'s camera roll, and in a group chat that will be unreadable in two years. The better the player, the more obviously wasteful that is.',
    'WCG athlete profiles are being designed as the permanent version of that record. Verified where WCG can verify it, complete where the data exists, and empty where it does not: because an athlete profile padded with estimates is worth less than one that is short and true.',
  ],
}

export const athleteProfileSections: ProfileSection[] = [
  {
    id: 'identity',
    label: 'Identity',
    status: 'in-development',
    fields: [
      { id: 'name', label: 'Name', note: 'As the athlete wants to be known' },
      { id: 'sport', label: 'Sport', note: 'One or more WCG formats' },
      { id: 'position', label: 'Position', note: 'Format-specific' },
      { id: 'team', label: 'Team', note: 'Current, linked to the team page' },
      { id: 'location', label: 'Location', note: 'City and region' },
      { id: 'division', label: 'Division', note: 'Age or competitive tier where relevant' },
      { id: 'measurements', label: 'Measurements', note: 'Height and similar, only where the format uses it' },
    ],
  },
  {
    id: 'performance',
    label: 'Performance',
    status: 'in-development',
    fields: [
      { id: 'stats', label: 'Statistics', note: 'Drawn from recorded WCG games only' },
      { id: 'event-history', label: 'Event History', note: 'Every WCG event entered' },
      { id: 'performance-history', label: 'Performance History', note: 'Results over time' },
      { id: 'team-history', label: 'Team History', note: 'Previous rosters' },
      { id: 'achievements', label: 'Achievements', note: 'Awards earned in WCG competition' },
    ],
  },
  {
    id: 'media',
    label: 'Media',
    status: 'future',
    fields: [
      { id: 'highlights', label: 'Highlights', note: 'Clips from WCG event coverage' },
      { id: 'photos', label: 'Photos', note: 'Event photography' },
      { id: 'videos', label: 'Videos', note: 'Features and full-game footage' },
      { id: 'reel', label: 'Highlight Reel', note: 'A single shareable edit' },
    ],
  },
  {
    id: 'credential',
    label: 'Credential',
    status: 'future',
    fields: [
      { id: 'verified', label: 'Verified Status', note: 'Applied only where WCG recorded the data itself' },
      { id: 'share', label: 'Share Profile', note: 'A link the athlete controls' },
      { id: 'download', label: 'Download Card', note: 'The athlete card as a file they own' },
      { id: 'qr', label: 'QR Code', note: 'Physical-to-digital handoff at events' },
    ],
  },
]

export const athleteCardConcept = {
  headline: 'The WCG Athlete Card.',
  paragraphs: [
    'The athlete card is the presentation layer of the profile: a premium digital sports identity rather than a settings page with a photo on it.',
    'The reference points are a sports card, a professional profile, a media page, and a portfolio, collapsed into one object. It should be something a player wants to send to somebody, which is a higher bar than a profile page usually clears.',
  ],
  /** Structural slots on the card concept: never filled with an invented athlete. */
  slots: [
    { id: 'portrait', label: 'Portrait', note: 'Editorial athlete photography' },
    { id: 'identity', label: 'Identity Block', note: 'Name, sport, position, team' },
    { id: 'record', label: 'Performance Record', note: 'Verified WCG statistics' },
    { id: 'history', label: 'Event History', note: 'Where they competed' },
    { id: 'media', label: 'Media', note: 'Highlight reel and photography' },
    { id: 'credential', label: 'Credential', note: 'Verification, QR, share link' },
  ],
  note: 'No athlete cards exist. WCG has not recorded a game, so there is no performance data to build one from. The card is a design concept for a system in development.',
}

/* ------------------------------------------------------------------ */
/* Teams                                                               */
/* ------------------------------------------------------------------ */

export const teamsIntro = {
  headline: 'Teams are organisations, not roster fields.',
  paragraphs: [
    'A team that competes more than once becomes a small organisation with a name, an identity, a record, and administrative work that somebody is doing badly in their spare time. Usually that somebody is a captain or a parent.',
    'Team pages are being designed to hold both halves: the public identity, and the private tools to run it.',
  ],
}

export const teamProfileFields = [
  'Team name',
  'Logo',
  'Sport',
  'Division',
  'Roster',
  'Record',
  'Schedule',
  'Results',
  'Standings',
  'Players',
  'Photos',
  'Videos',
  'Team statistics',
  'Event history',
  'Achievements',
]

export const teamManagement: ManagementCapability[] = [
  {
    id: 'roster',
    label: 'Roster',
    description: 'Add, remove, and manage players without a group chat vote.',
    status: 'in-development',
  },
  {
    id: 'registration',
    label: 'Registration',
    description: 'Enter events as a team rather than collecting individual sign-ups.',
    status: 'in-development',
  },
  {
    id: 'payments',
    label: 'Payments',
    description: 'Split, track, and settle entry fees in one place.',
    status: 'future',
  },
  {
    id: 'availability',
    label: 'Availability',
    description: 'Know who is actually turning up before the morning of.',
    status: 'future',
  },
  {
    id: 'communications',
    label: 'Communications',
    description: 'Announcements that reach the roster and the families behind it.',
    status: 'future',
  },
  {
    id: 'logistics',
    label: 'Uniforms & Details',
    description: 'Uniform information, event details, and everything else that gets asked twice.',
    status: 'future',
  },
]

/* ------------------------------------------------------------------ */
/* Roles around the game                                               */
/* ------------------------------------------------------------------ */

export const roleCapabilities: ServiceArea[] = [
  {
    id: 'coaches',
    name: 'Coaches',
    status: 'in-development',
    description:
      'The people who carry most of the administrative weight in amateur sport, usually with no tools designed for them.',
    items: [
      'Team management',
      'Rosters',
      'Schedules',
      'Announcements',
      'Player availability',
      'Game information',
    ],
  },
  {
    id: 'officials',
    name: 'Officials',
    status: 'future',
    description:
      'Officiating is an operational function with real scheduling and payment problems, and it is usually the first thing to break at scale.',
    items: [
      'Assignments',
      'Schedules',
      'Game information',
      'Results',
      'Payment tracking',
      'Incident reporting',
    ],
  },
  {
    id: 'families',
    name: 'Family Hub',
    status: 'future',
    description:
      'For youth divisions. The goal is narrow and unglamorous: a parent should never have to ask what time, what field, or whether the schedule changed.',
    items: [
      'Child profiles',
      'Schedule',
      'Game reminders',
      'Registration',
      'Payments',
      'Team communication',
      'Event information',
      'Photos',
      'Highlights',
      'Results',
      'Waivers',
      'Notifications',
    ],
  },
]

export const youthComplianceNote =
  'Youth competition carries obligations that are not optional and not a design problem. Any WCG youth division will be built to the safety, supervision, background-check, consent, and data-protection requirements of the relevant governing bodies and local law: and will not open until those workflows exist. Youth divisions are currently marked Future for exactly this reason.'

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */

export const sportsMediaIntro = {
  headline: 'Document the culture, not just the result.',
  paragraphs: [
    'WCG Sports is not only about organising games. The more durable opportunity is the record of what happens around them: the preparation, the day, the people, and the moments that a scoreboard cannot hold.',
    'This is also the capability WCG brought into sports rather than one it has to learn. Photography, creative direction, and content production are existing company strengths. Pointing them at competition is a shorter distance than pointing them at anything else on this page.',
  ],
}

export const mediaFormats = [
  'Game highlights',
  'Player features',
  'Team features',
  'Photography',
  'Interviews',
  "Mic'd-up content",
  'Behind the scenes',
  'Training',
  'Event recaps',
  'Documentary projects',
  'Short-form clips',
  'Long-form series',
]

export const mediaProperties: MediaProperty[] = [
  {
    id: 'the-work',
    code: 'MP / 01',
    name: 'THE WORK',
    premise: 'Following athletes through preparation: the part nobody films because nothing happens.',
    status: 'future',
  },
  {
    id: 'game-day',
    code: 'MP / 02',
    name: 'GAME DAY',
    premise: 'The complete experience of a WCG event, from setup to the last result.',
    status: 'future',
  },
  {
    id: 'next-up',
    code: 'MP / 03',
    name: 'NEXT UP',
    premise: 'Emerging athlete profiles, made before anybody is asking for them.',
    status: 'future',
  },
  {
    id: 'after-the-game',
    code: 'MP / 04',
    name: 'AFTER THE GAME',
    premise: 'Post-game interviews and the stories that only exist once the result is settled.',
    status: 'future',
  },
  {
    id: 'wcg-sessions',
    code: 'MP / 05',
    name: 'WCG SESSIONS',
    premise: 'Athletes, creators, artists, and designers put in a room together on purpose.',
    status: 'future',
  },
  {
    id: 'wcg-originals',
    code: 'MP / 06',
    name: 'WCG ORIGINALS',
    premise: 'Long-form original sports entertainment that WCG owns rather than produces for hire.',
    status: 'future',
  },
]

export const mediaPropertiesNote =
  'These are content formats under consideration, not a published slate. Nothing has been produced, commissioned, or scheduled. They are listed because the shape of the media layer matters to how the rest of the division is designed.'

/* ------------------------------------------------------------------ */
/* Studios                                                             */
/* ------------------------------------------------------------------ */

export const studiosIntro = {
  headline: 'WCG Studios.',
  paragraphs: [
    'A production capability serving athletes, teams, brands, artists, creators, events, and WCG\'s own ventures: the crew that makes the media layer possible rather than aspirational.',
    'The visual direction is specific and worth stating, because it is the thing most easily lost: editorial sports photography. Considered, high-contrast, close to the subject. Not the stock-image version of athleticism, and not a motivational poster.',
  ],
}

export const studioServices = [
  'Photography',
  'Video',
  'Commercial production',
  'Social content',
  'Documentary',
  'Campaigns',
  'Interviews',
  'Event coverage',
  'Brand films',
  'Product photography',
  'Athlete portraits',
]

/* ------------------------------------------------------------------ */
/* Talent and athlete brands                                           */
/* ------------------------------------------------------------------ */

export const talentIntro = {
  headline: 'WCG Talent.',
  positioning:
    'WCG Talent is being developed as a selective representation and talent-development platform. It is not an established agency, it does not have a roster, and it is not currently taking on clients.',
  paragraphs: [
    'This is the connective tissue between Sports and Entertainment. An athlete with an audience and an artist with an audience have close to the same set of problems, and WCG has spent its existence building the infrastructure those problems require.',
    'The distinction that matters: representation is a responsibility, not a service tier. It only makes sense for a small number of people where the relationship and the results justify it: which is why this is deliberately labelled as being developed rather than offered.',
  ],
}

export const talentCategories = [
  'Athletes',
  'Artists',
  'Creators',
  'Entertainers',
  'Esports talent',
]

export const talentServices = [
  'Personal branding',
  'Brand strategy',
  'Websites',
  'Content',
  'Photography',
  'Partnerships',
  'Sponsorship development',
  'Merchandising',
  'Product development',
  'Media',
  'Events',
  'Business development',
  'Career infrastructure',
]

export const athleteBrandsIntro = {
  headline: 'A career can become more than the game.',
  paragraphs: [
    'Every athletic career ends. Most end much earlier than anyone plans for, and the identity built during it is usually the most valuable asset the athlete has: and the one they are least equipped to turn into anything.',
    'WCG can help selected athletes develop businesses, products, brands, and intellectual property around that identity. This is not a merchandise service. It is the same venture-building process WCG applies to its own companies, pointed at a person.',
  ],
}

export const athleteBrandProjects = [
  'Apparel',
  'Footwear collaborations',
  'Accessories',
  'Training products',
  'Lifestyle products',
  'Digital products',
  'Events',
  'Content',
  'Media',
  'Collectibles',
]

export const athleteBrandPipeline = [
  'Idea',
  'Brand',
  'Product',
  'Content',
  'Audience',
  'Business',
]

export const athleteBrandsNote =
  'This connects directly to capability WCG already has: manufacturing, commerce, media, logistics, and technology are existing parts of the company rather than things that would need to be invented for an athlete project. That is the argument for doing this inside WCG rather than beside it.'

/* ------------------------------------------------------------------ */
/* Brands x Sports                                                     */
/* ------------------------------------------------------------------ */

export const brandsSportsIntro = {
  headline: 'Brands × Sports.',
  paragraphs: [
    'WCG can eventually connect brands with athletes, teams, events, and sports culture: as a producer rather than a broker. The difference matters: WCG builds the campaign, shoots it, and operates the event it lives inside.',
    'Most sports sponsorship is a logo on a banner and a report nobody reads. The version worth building is a cultural campaign where the brand, the athlete, the event, and the media were designed together from the start.',
  ],
}

export const brandsSportsServices = [
  'Athlete partnerships',
  'Sponsorship activations',
  'Event sponsorship',
  'Product collaborations',
  'Campaign production',
  'Social campaigns',
  'Experiential marketing',
  'Pop-ups',
  'Sampling',
  'Content',
  'Photography',
  'Video',
  'Event integrations',
]

export const campaignFormula = {
  inputs: ['Brand', 'Athlete', 'Event', 'Media'],
  output: 'Cultural campaign',
}

export const partnerCategories: PartnerCategory[] = [
  { id: 'apparel', name: 'Apparel' },
  { id: 'footwear', name: 'Footwear' },
  { id: 'food-beverage', name: 'Food & Beverage' },
  { id: 'technology', name: 'Technology' },
  { id: 'automotive', name: 'Automotive' },
  { id: 'financial', name: 'Financial Services' },
  { id: 'local', name: 'Local Business' },
  { id: 'fitness', name: 'Fitness' },
  { id: 'wellness', name: 'Health & Wellness' },
  { id: 'travel', name: 'Travel' },
  { id: 'media', name: 'Media' },
]

export const partnerOpportunities = [
  'Event sponsorship',
  'Naming rights',
  'Athlete partnerships',
  'Product placement',
  'Content sponsorship',
  'Sampling',
  'Booths',
  'Branded activations',
  'Community programs',
]

export const partnersNote =
  'WCG Sports has no partners or sponsors to announce. The division is in development and has not run an event. This section describes the partnership structure being designed, and exists so that a brand interested in building alongside us early knows where to start a conversation.'

/* ------------------------------------------------------------------ */
/* Experiences, vault, gaming, facility                                */
/* ------------------------------------------------------------------ */

export const experiencesIntro = {
  headline: 'Experiences.',
  paragraphs: [
    'Separate from competition itself. WCG produces experiences across its ventures, and sport is one of the strongest reasons to gather people in a physical place.',
    'The flagship concept is WCG ALL DAY: a full day where the tournament is one component rather than the whole event.',
  ],
}

export const experienceTypes = [
  'Sports tournaments',
  'Music performances',
  'Fashion activations',
  'Pop-ups',
  'Creator events',
  'Athlete appearances',
  'Community events',
  'Culture festivals',
]

export const allDayComponents = ['Sport', 'Music', 'Fashion', 'Food', 'Art', 'Creators']

export const allDayNote =
  'WCG ALL DAY is a future concept. It has not been produced, scheduled, or announced, and no venue or date exists.'

export const vaultIntro = {
  headline: 'WCG Vault.',
  paragraphs: [
    'A future collectibles and memorabilia concept. Sport produces objects that carry meaning: the ball from a specific game, a signed jersey, a print of a photograph taken at the moment something happened.',
    'The interesting problem is not the object. It is provenance: knowing what something is, where it came from, and that it is what it claims to be.',
  ],
}

export const vaultCategories = [
  'Sports memorabilia',
  'Signed products',
  'Limited athlete editions',
  'Event collectibles',
  'Photography prints',
  'Trading cards',
  'Apparel',
  'Objects',
  'Collaborations',
]

export const vaultFeatures = [
  'Authentication',
  'Ownership history',
  'Limited edition numbering',
  'Certificates',
  'QR verification',
  'Digital item pages',
  'Collector profiles',
]

export const vaultNote =
  'WCG does not authenticate memorabilia. No authentication system, certificate, or verification service exists. WCG Vault is a concept, and authentication in particular is a claim that would require real infrastructure and real accountability before it could ever be made.'

export const gamingIntro = {
  headline: 'WCG Gaming.',
  paragraphs: [
    'Competitive gaming is sport by every structural measure that matters here: teams, formats, events, media, audience, and a talent layer with the same infrastructure problem as every other talent layer.',
    'It is listed as a direction rather than a plan. WCG has not built anything in this space.',
  ],
}

export const gamingAreas = [
  'Gaming creators',
  'Esports',
  'Tournaments',
  'Gaming media',
  'Gaming events',
  'Sponsorships',
  'Creator management',
  'Gaming merchandise',
]

export const gamingNote =
  'A WCG Gaming League is a future idea, not a project. Nothing in this area is in development.'

export const facilityIntro = {
  headline: 'WCG Athletic Club.',
  paragraphs: [
    'The long-term physical expression of everything else on this page. A building where competition, training, recovery, content production, retail, and community occupy the same footprint: because they are the same activity viewed at different hours.',
    'This is the furthest-out concept WCG publishes, and it is deliberate. Most of the division only becomes fully coherent once there is somewhere for it to live.',
  ],
}

export const facilityZones = [
  { id: 'courts', name: 'Basketball Courts', note: 'Competition and open play' },
  { id: 'training', name: 'Training Space', note: 'Skill and performance work' },
  { id: 'performance', name: 'Performance Area', note: 'Strength and conditioning' },
  { id: 'recovery', name: 'Recovery', note: 'The part amateur sport skips' },
  { id: 'studio', name: 'Photography Studio', note: 'Athlete portraits and product work' },
  { id: 'podcast', name: 'Podcast Room', note: 'Interviews and long-form audio' },
  { id: 'creator', name: 'Creator Space', note: 'Editing, production, collaboration' },
  { id: 'lounge', name: 'Lounge', note: 'The reason people stay after the game' },
  { id: 'retail', name: 'Retail', note: 'Product and collaborations' },
  { id: 'cafe', name: 'Café', note: 'Food and the social layer' },
  { id: 'events', name: 'Event Area', note: 'Experiences beyond competition' },
  { id: 'programming', name: 'Youth Programming', note: 'Development and community access' },
]

export const facilityNote =
  'WCG does not own, lease, operate, or have a site for an athletic club. There is no property, no timeline, and no financing. This is a long-term vision published as a vision.'

/* ------------------------------------------------------------------ */
/* Platform technology                                                 */
/* ------------------------------------------------------------------ */

export const platformIntro = {
  headline: 'One system, not six vendors.',
  paragraphs: [
    'WCG builds software. That is an existing capability rather than an ambition, and it is the reason the sports division is being designed as a connected product from the start instead of a tournament business that buys tools later.',
    'Modern sports-management platforms already handle registration, payments, scheduling, live scoring, statistics, communication, media, and league operations. That problem is solved and we are not pretending otherwise. The opportunity WCG sees is different: making the experience culturally distinctive and genuinely interconnected, so that the athlete record, the media, the community, and the commerce are one continuous thing rather than modules sold together.',
  ],
}

export const platformAudiences = [
  'Athletes',
  'Teams',
  'Coaches',
  'Fans',
  'Events',
  'Media',
  'Brands',
]

export const platformModules: PlatformModule[] = [
  {
    id: 'identity',
    code: 'SYS / 01',
    name: 'Identity',
    description: 'Accounts and the profiles everything else attaches to.',
    status: 'in-development',
    capabilities: ['Accounts', 'Athlete profiles', 'Team profiles', 'Digital credentials'],
  },
  {
    id: 'competition-sys',
    code: 'SYS / 02',
    name: 'Competition',
    description: 'Everything between entering an event and having a recorded result.',
    status: 'in-development',
    capabilities: [
      'Event registration',
      'Payments',
      'Scheduling',
      'Rosters',
      'Brackets',
      'Standings',
      'Scores',
      'Stats',
    ],
  },
  {
    id: 'media-sys',
    code: 'SYS / 03',
    name: 'Media',
    description: 'Coverage attached to the game it came from, not a folder of files.',
    status: 'future',
    capabilities: ['Media library', 'Highlights', 'Event galleries', 'Athlete reels'],
  },
  {
    id: 'community-sys',
    code: 'SYS / 04',
    name: 'Community',
    description: 'Following, discovery, and the social layer around competition.',
    status: 'future',
    capabilities: [
      'Event discovery',
      'Notifications',
      'Messaging',
      'Team chat',
      'Rankings',
      'Athlete cards',
    ],
  },
  {
    id: 'commerce-sys',
    code: 'SYS / 05',
    name: 'Commerce',
    description: 'The commercial layer that makes the rest sustainable.',
    status: 'future',
    capabilities: ['Merchandise', 'Sponsor integrations', 'Ticketing', 'Product drops'],
  },
]

export const rankingsIntro = {
  headline: 'WCG Rankings.',
  paragraphs: [
    'A ranking system is only worth building once there is enough real competition to rank. It is the clearest example of a feature that is worse than useless when invented.',
    'The intended factors are results, quality of competition, performance, event participation, and statistics. The intended scopes are team, player, event, regional, and sport-specific.',
  ],
  note: 'No WCG rankings exist. None will be published until they are computed from real results in real WCG competition. A fabricated ranking would undermine every other number on this site.',
}

export const communityIntro = {
  headline: 'A sports community, not another feed.',
  paragraphs: [
    'There is a social layer that competition genuinely needs: following a team through a season, finding out a result, seeing the photograph from the game you were at, arguing about it with people who were also there.',
    'There is also a strong temptation to build a general-purpose social network with a sports skin on it. WCG is not interested in that. The distinction is that every surface here should be anchored to a real event, a real team, or a real athlete rather than to an infinite feed.',
  ],
}

export const communityCapabilities = [
  'Follow athletes',
  'Follow teams',
  'Follow events',
  'Event discussions',
  'Athlete posts',
  'Team posts',
  'Highlights',
  'Photos',
  'Event communities',
]

/* ------------------------------------------------------------------ */
/* Internal operations                                                 */
/* ------------------------------------------------------------------ */

export const commandCenterIntro = {
  headline: 'WCG Sports Command Center.',
  paragraphs: [
    'The internal counterpart to the public platform. Running events is an operations business, and the operations software is the thing that determines whether a weekend works.',
    'It is being architected alongside the public product rather than after it, inside the existing WCG operating system.',
  ],
}

export const commandCenterModules = [
  'Overview',
  'Events',
  'Sports',
  'Teams',
  'Athletes',
  'Coaches',
  'Officials',
  'Venues',
  'Registrations',
  'Payments',
  'Schedules',
  'Brackets',
  'Standings',
  'Media',
  'Sponsors',
  'Merch',
  'Communications',
  'Reporting',
]

export const commandCenterMetrics = [
  'Registered athletes',
  'Active teams',
  'Upcoming events',
  'Registration volume',
  'Revenue',
  'Attendance',
  'Game count',
  'Media views',
  'Sponsor revenue',
  'Merch revenue',
]

export const willaIntro = {
  headline: 'Willa.',
  paragraphs: [
    'Willa is the planned intelligence layer across Wilson Collective Group. Sports operations generate exactly the kind of dense, repetitive, time-sensitive reporting work that makes an operational assistant worth having.',
    'The sports architecture is being designed so Willa can eventually read from it directly: which means the data model has to be clean before the assistant is useful, not after.',
  ],
}

export const willaCapabilities = [
  'Event planning',
  'Schedule creation',
  'Team communications',
  'Registration summaries',
  'Event recaps',
  'Sponsor reporting',
  'Content ideas',
  'Athlete profiles',
  'Media organisation',
  'Operational alerts',
  'Revenue reporting',
  'Staff coordination',
]

export const willaNote =
  'Willa is a future WCG capability and is not operating. The example below illustrates the intended shape of an answer: it is not a real event, and the figures are structural placeholders rather than results.'

/** Illustrative only: explicitly framed as a shape, never as a result. */
export const willaExample = {
  prompt: 'Willa, summarise this weekend\'s WCG 3v3 tournament.',
  responseFields: [
    'Athletes registered',
    'Teams competing',
    'Divisions run',
    'Games played',
    'Courts in use',
    'Registration revenue',
    'Merchandise revenue',
    'Sponsors activated',
    'Check-in completion',
  ],
}

/* ------------------------------------------------------------------ */
/* Sports x Entertainment                                              */
/* ------------------------------------------------------------------ */

export const crossoverStatement = {
  headline: ['Where sports', 'meets culture.'],
}

export const crossoverArguments = [
  'Athletes are entertainers.',
  'Artists influence sports culture.',
  'Creators amplify moments.',
  'Brands finance experiences.',
  'Fans create communities.',
]

export const crossoverBody = [
  'The separation between sports and entertainment is an organisational convention, not a description of how either one actually works. It exists because companies were built along those lines, and it persists because reorganising is harder than continuing.',
  'In practice the two have been the same cultural space for decades. An athlete\'s influence is not confined to results. A record release and a signature shoe are the same kind of cultural object. The people who make the moment travel: the photographers, editors, and creators: do not observe the boundary at all.',
  'WCG operates at the intersection because it never built the wall in the first place. Sports and Entertainment are two branches of one division, sharing the same talent thinking, the same production capability, the same commerce infrastructure, and the same company.',
]

export const crossoverProjects: CrossoverProject[] = [
  {
    id: 'athlete-artist',
    code: 'SX / 01',
    name: 'Athlete × Artist Collaborations',
    description:
      'Putting an athlete and a musician in the same project: a campaign, a capsule, a film: rather than treating them as separate audiences to be marketed to twice.',
    status: 'future',
  },
  {
    id: 'sports-fashion',
    code: 'SX / 02',
    name: 'Sports × Fashion Releases',
    description:
      'WCG already builds clothing brands. Sport is the most direct cultural route into product, and the crossover requires no new capability.',
    status: 'future',
  },
  {
    id: 'tournament-music',
    code: 'SX / 03',
    name: 'Tournament × Music Events',
    description:
      'Competition and performance in the same day and the same venue. The structural basis for WCG ALL DAY.',
    status: 'future',
  },
  {
    id: 'documentaries',
    code: 'SX / 04',
    name: 'Athlete Documentaries',
    description:
      'Long-form work following athletes through preparation, competition, and whatever comes after it.',
    status: 'future',
  },
  {
    id: 'creator-events',
    code: 'SX / 05',
    name: 'Creator-Led Sports Events',
    description:
      'Events where creators are participants and producers rather than an audience segment.',
    status: 'future',
  },
  {
    id: 'limited-products',
    code: 'SX / 06',
    name: 'Limited Products & Live Experiences',
    description:
      'Physical objects and gatherings that only make sense because both branches exist inside one company.',
    status: 'future',
  },
]

/* ------------------------------------------------------------------ */
/* Connections to the rest of WCG                                      */
/* ------------------------------------------------------------------ */

export const divisionLinks: DivisionLink[] = [
  {
    id: 'sx-entertainment',
    code: '01',
    partner: 'Sports × Entertainment',
    status: 'in-development',
    description:
      'The two branches of the same division. Shared talent thinking, shared production capability, and the crossover projects that only exist because both are inside one company.',
    href: '/entertainment',
  },
  {
    id: 'sx-studios',
    code: '02',
    partner: 'Sports × Media & Photography',
    status: 'active',
    description:
      'Photography and creative direction are existing WCG capabilities producing real work today. They are the most immediately transferable thing the company brings to sports.',
    href: '/capabilities',
  },
  {
    id: 'sx-commerce',
    code: '03',
    partner: 'Sports × Commerce & Fashion',
    status: 'active',
    description:
      'WCG builds and manufactures clothing brands. Team uniforms, event merchandise, and athlete product lines run on infrastructure that already exists rather than infrastructure that would need to be invented.',
    href: '/ventures',
  },
  {
    id: 'sx-technology',
    code: '04',
    partner: 'Sports × Technology',
    status: 'in-development',
    description:
      'The sports platform is being built inside the WCG operating system rather than beside it, which is why the command center and the public product are being designed together.',
    href: '/ventures',
  },
  {
    id: 'sx-district88',
    code: '05',
    partner: 'Sports × District88',
    status: 'in-development',
    description:
      'District88 is being built as a cultural platform across sneakers, fashion, photography, and community. Basketball culture is not adjacent to that: it is a substantial part of it.',
    href: '/ventures/district88',
  },
  {
    id: 'sx-living',
    code: '06',
    partner: 'Sports × Living',
    status: 'long-term',
    description:
      'WCG Living is the housing and property division. Where sport eventually needs physical space: courts, facilities, community venues: the two branches meet. This is the long path to the Athletic Club.',
    href: '/living',
  },
]

/* ------------------------------------------------------------------ */
/* Legal / honesty                                                     */
/* ------------------------------------------------------------------ */

export const sportsLegalNote =
  'WCG Sports & Entertainment is a division of Wilson Collective Group currently in development. It is not a league, sanctioning body, governing organisation, licensed athlete agency, sports agency, or event operator, and it does not currently run events, register teams, represent athletes, authenticate memorabilia, or publish rankings. Everything described on these pages carries a status label indicating what it is today. Nothing marked In Development, Coming Soon, Future, Long-Term, or Exploring is available.'

export const noFakeDataNote =
  'There are no athletes, teams, events, scores, rankings, sponsors, or results on this site, because WCG has not produced any yet. Where you would expect data, you will find the structure that will hold it. That is deliberate.'
