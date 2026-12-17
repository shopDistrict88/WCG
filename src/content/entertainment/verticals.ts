import type { EntertainmentVertical, VerticalGroup } from './types'

/**
 * The ten groups exist so 34 verticals read as a system rather than a service
 * list. Group order runs from the work closest to a person (talent) outward to
 * the infrastructure that supports all of it.
 */
export const verticalGroups: VerticalGroup[] = [
  {
    id: 'talent',
    code: '01',
    name: 'Talent',
    description:
      'The people. Finding them, building the structure around them, and staying involved long enough for it to matter.',
  },
  {
    id: 'music',
    code: '02',
    name: 'Music',
    description:
      'Records, rights, and the people who make them. The part of entertainment WCG is entering first, and the part most likely to be mistaken for the whole.',
  },
  {
    id: 'creators',
    code: '03',
    name: 'Creators & Community',
    description:
      'Audiences that already exist, and the businesses that could be built on top of them.',
  },
  {
    id: 'screen',
    code: '04',
    name: 'Film & Screen',
    description:
      'Short films, series, documentary. Formats where a story has to hold attention on its own.',
  },
  {
    id: 'live',
    code: '05',
    name: 'Live & Experiential',
    description:
      'Rooms, nights, and physical spaces. The hardest things to fake and the hardest things to scale.',
  },
  {
    id: 'brand',
    code: '06',
    name: 'Brand & Campaign',
    description:
      'Visual worlds, campaigns, partnerships, press. How an entertainment property becomes recognisable.',
  },
  {
    id: 'commerce',
    code: '07',
    name: 'Product & Distribution',
    description: 'Turning attention into something a person can buy, own, and receive.',
  },
  {
    id: 'interactive',
    code: '08',
    name: 'Interactive',
    description: 'Games, apps, and the software layer between talent and audience.',
  },
  {
    id: 'property',
    code: '09',
    name: 'Intellectual Property',
    description:
      'The long game. Characters, worlds, and rights that can outlive the project they came from.',
  },
  {
    id: 'infrastructure',
    code: '10',
    name: 'Production Infrastructure',
    description:
      'Cameras, rooms, and capital. The unglamorous capacity that determines what everything else can become.',
  },
]

/**
 * All 34 verticals. Status is the load-bearing field on this page: it is the
 * difference between describing a direction and claiming a capability.
 */
export const entertainmentVerticals: EntertainmentVertical[] = [
  /* ---------------------------------------------------------------- Talent */
  {
    number: '01',
    id: 'artist-services',
    name: 'Artist Services',
    group: 'talent',
    status: 'pilot',
    summary: 'The infrastructure around an independent artist, built as one system instead of six errands.',
    whatWeDo:
      'Most independent artists do not need one more freelancer. They need someone to look at the whole picture: identity, website, release plan, content, photography, merchandising: and build it so the pieces reinforce each other. That is the work we are doing now with a small number of artists.',
    capabilities: [
      'Artist websites',
      'Branding',
      'Visual identity',
      'Release strategy',
      'Rollout planning',
      'Social strategy',
      'Content development',
      'Photography',
      'EPKs',
      'Merch direction',
      'Distribution strategy',
      'Digital infrastructure',
    ],
    note: 'Currently running as a selective pilot rather than an open service.',
  },
  {
    number: '02',
    id: 'artist-management',
    name: 'Artist Management',
    group: 'talent',
    status: 'developing',
    summary: 'Career-level involvement with a small number of artists, once the relationship earns it.',
    whatWeDo:
      'Management is a longer commitment than a project, and we would rather grow into it from real work than announce a roster. The pilot exists partly to find out which relationships should become this.',
    capabilities: [
      'Career strategy',
      'Opportunity sourcing',
      'Partnerships',
      'Scheduling',
      'Release planning',
      'Brand development',
      'Team building',
      'Negotiation support',
      'Long-term planning',
    ],
    note: 'WCG does not currently manage artists.',
  },
  {
    number: '22',
    id: 'talent-discovery',
    name: 'Talent Discovery',
    group: 'talent',
    status: 'pilot',
    summary: "Looking for people whose work is further along than their platform.",
    whatWeDo:
      'Talent does not always arrive with an audience attached. We are actively looking: through the pilot, through the ventures, through people we already work with: for artists, filmmakers, designers, photographers, producers, writers, and models whose work is worth building around.',
    capabilities: [
      'Artists',
      'Creators',
      'Filmmakers',
      'Designers',
      'Photographers',
      'Producers',
      'Writers',
      'Models',
    ],
    note: 'Discovery happens through invitation and referral, not an open call.',
  },
  {
    number: '23',
    id: 'casting',
    name: 'Casting',
    group: 'talent',
    status: 'future',
    summary: 'Placing talent into music videos, commercials, campaigns, and editorials.',
    whatWeDo:
      'Casting becomes possible once two things exist at the same time: a roster deep enough to draw from and enough productions to place people into. We have neither yet.',
    capabilities: [
      'Music videos',
      'Commercials',
      'Films',
      'Campaigns',
      'Editorials',
      'Events',
    ],
    note: 'Not an operating service.',
  },
  {
    number: '24',
    id: 'creative-talent',
    name: 'Model + Creative Talent',
    group: 'talent',
    status: 'developing',
    summary: 'A working network of the people productions actually depend on.',
    whatWeDo:
      'Every shoot and every video needs a crew. We are building relationships with the photographers, directors, stylists, and designers we want to work with repeatedly: which is a roster long before it is representation.',
    capabilities: [
      'Models',
      'Photographers',
      'Directors',
      'Videographers',
      'Stylists',
      'Designers',
      'Creative directors',
    ],
    note: 'A working network, not a signed roster.',
  },

  /* ----------------------------------------------------------------- Music */
  {
    number: '03',
    id: 'music-label',
    name: 'Music Label',
    group: 'music',
    status: 'future',
    summary: 'Signing, funding, and participating in records rather than only servicing them.',
    whatWeDo:
      'A label is a capital and rights business before it is a creative one. It is on the map because the pilot work leads there naturally, not because we are ready to fund releases.',
    capabilities: [
      'Signing artists',
      'Release funding',
      'Master participation',
      'Project development',
      'Distribution coordination',
      'Release campaigns',
      'Artist brand development',
    ],
    note: 'WCG is not a record label and does not sign artists.',
  },
  {
    number: '04',
    id: 'music-publishing',
    name: 'Music Publishing',
    group: 'music',
    status: 'future',
    summary: 'Composition rights, licensing, and catalog: the quieter half of the music business.',
    whatWeDo:
      'Publishing is where a lot of the durable value in music sits, and it is largely invisible to the artists we talk to. Understanding it is the current priority; operating in it is not.',
    capabilities: [
      'Songwriting',
      'Composition rights',
      'Licensing',
      'Publishing administration',
      'Sync opportunities',
      'Catalog development',
    ],
    note: 'WCG does not administer publishing rights.',
  },
  {
    number: '05',
    id: 'producer-services',
    name: 'Producer Services',
    group: 'music',
    status: 'developing',
    summary: 'Producers and engineers are businesses too, and almost never treated like one.',
    whatWeDo:
      'Producers, beatmakers, engineers, songwriters, and composers usually have a body of work and no infrastructure around it. The same thinking we apply to an artist applies here, with different outputs.',
    capabilities: [
      'Branding',
      'Portfolio development',
      'Placement opportunities',
      'Networking',
      'Licensing support',
      'Digital presence',
      'Business development',
    ],
  },
  {
    number: '15',
    id: 'music-video-studio',
    name: 'Music Video Studio',
    group: 'music',
    status: 'developing',
    summary: 'Treatment to delivery, held to the standard of the record it belongs to.',
    whatWeDo:
      'We already do creative direction and photography. Video is the adjacent step, and the one artists in the pilot ask about most. We are building toward full production rather than assembling it per project.',
    capabilities: [
      'Creative direction',
      'Treatment writing',
      'Storyboarding',
      'Production',
      'Cinematography',
      'Editing',
      'Post-production',
      'Promotional assets',
    ],
    pipeline: [
      'Concept',
      'Pre-production',
      'Casting',
      'Location',
      'Shoot',
      'Edit',
      'Color',
      'Release',
    ],
  },

  /* ---------------------------------------------------- Creators & Community */
  {
    number: '06',
    id: 'creator-management',
    name: 'Creator Management',
    group: 'creators',
    status: 'future',
    summary: 'Representation for creators whose audience has outgrown their business.',
    whatWeDo:
      'Creator management means handling deals, sponsorships, and business development on someone else\'s behalf. It requires relationships with brands that we are still building.',
    capabilities: [
      'Brand partnerships',
      'Strategy',
      'Business development',
      'Content planning',
      'Sponsorships',
      'Merch',
      'Digital products',
      'Platform development',
    ],
    note: 'WCG does not currently represent creators.',
  },
  {
    number: '07',
    id: 'creator-development',
    name: 'Creator Development',
    group: 'creators',
    status: 'developing',
    summary: 'Turning an audience and a skill into something that survives a platform change.',
    whatWeDo:
      'A creator with thirty thousand engaged people has a distribution advantage most new companies would pay for. The work is figuring out what that audience actually wants to buy, and building it.',
    capabilities: [
      'Audience analysis',
      'Product definition',
      'Brand development',
      'Community structure',
      'Business modelling',
      'IP identification',
    ],
    pipeline: ['Creator', 'Brand', 'Product', 'Community', 'Business', 'IP'],
  },
  {
    number: '10',
    id: 'podcast-network',
    name: 'Podcast Network',
    group: 'creators',
    status: 'future',
    summary: 'Owned audio shows across music, culture, business, and fashion.',
    whatWeDo:
      'A network implies multiple shows, consistent production, and a sales function. Any one of those is achievable; the combination is what makes this future rather than developing.',
    capabilities: [
      'Music',
      'Culture',
      'Business',
      'Fashion',
      'Sports',
      'Interviews',
      'Storytelling',
    ],
    note: 'No WCG podcasts are currently in production.',
  },
  {
    number: '21',
    id: 'fan-communities',
    name: 'Fan Communities',
    group: 'creators',
    status: 'developing',
    summary: 'Private spaces where the relationship between talent and audience is direct.',
    whatWeDo:
      'Follower counts are rented. A community you own changes the economics of everything else: releases, merch, touring, launches. Community design is already part of how WCG thinks about District88, and it transfers.',
    capabilities: [
      'Paid communities',
      'Private communities',
      'Fan clubs',
      'Membership platforms',
      'Exclusive digital spaces',
    ],
  },

  /* ----------------------------------------------------------- Film & Screen */
  {
    number: '08',
    id: 'film-production',
    name: 'Film Production',
    group: 'screen',
    status: 'developing',
    summary: 'Short-form and documentary work, starting at a length we can finish well.',
    whatWeDo:
      'We would rather make one short film that holds up than announce a slate. The near-term path runs through work adjacent to what we already do: fashion films, branded pieces, and documentation of the pilot itself.',
    capabilities: [
      'Short films',
      'Documentaries',
      'Music videos',
      'Branded films',
      'Fashion films',
      'Cultural films',
      'Commercial productions',
    ],
  },
  {
    number: '09',
    id: 'digital-series',
    name: 'TV & Digital Series',
    group: 'screen',
    status: 'future',
    summary: 'Episodic formats built for platforms WCG does not have to ask permission to use.',
    whatWeDo:
      'Episodic work requires a production rhythm we have not established. It is on the map because owned series are one of the clearest ways an entertainment company builds its own audience.',
    capabilities: [
      'Documentary series',
      'Interview formats',
      'Culture',
      'Music',
      'Fashion',
      'Competition',
      'Behind-the-scenes',
    ],
    note: 'No series are in development.',
  },
  {
    number: '28',
    id: 'documentary',
    name: 'Documentary',
    group: 'screen',
    status: 'future',
    summary: 'Longer-form work about process, people, and the parts nobody films.',
    whatWeDo:
      'We are documenting the artist pilot as it happens, which is not the same as producing documentaries. The former is a habit. The latter is a division.',
    capabilities: [
      'Artist documentaries',
      'Cultural documentaries',
      'Creative process films',
      'Human-interest stories',
      'Music documentaries',
    ],
    note: 'Documentation of current work is not a documentary division.',
  },

  /* ------------------------------------------------------ Live & Experiential */
  {
    number: '11',
    id: 'live-events',
    name: 'Live Events',
    group: 'live',
    status: 'developing',
    summary: 'Small rooms first. Showcases, listening sessions, and creative nights.',
    whatWeDo:
      'Events are the fastest way to find out whether a scene is real. Starting small means a night can fail without taking a year of planning with it.',
    capabilities: [
      'Artist showcases',
      'Listening parties',
      'Creator events',
      'Fashion events',
      'Cultural events',
      'Community gatherings',
    ],
  },
  {
    number: '12',
    id: 'tour-management',
    name: 'Tour Management',
    group: 'live',
    status: 'future',
    summary: 'Routing, logistics, and the operational side of moving a show.',
    whatWeDo:
      'Touring is a logistics business with a creative surface. It becomes relevant when an artist we work with has enough demand to justify a route.',
    capabilities: [
      'Venue coordination',
      'Routing',
      'Scheduling',
      'Merchandise',
      'Transportation',
      'Production',
      'Crew coordination',
      'Hospitality',
      'Logistics',
    ],
    note: 'Not an operating service.',
  },
  {
    number: '13',
    id: 'experiential',
    name: 'Experiential Entertainment',
    group: 'live',
    status: 'future',
    summary: 'Pop-ups, installations, and environments people walk into.',
    whatWeDo:
      'This is where entertainment and WCG Living eventually meet: physical space designed around an idea rather than a floorplan. It needs space, budget, and a property to put it in.',
    capabilities: [
      'Pop-ups',
      'Immersive installations',
      'Exhibitions',
      'Cultural activations',
      'Interactive environments',
      'Brand experiences',
    ],
    note: 'Concept stage.',
  },
  {
    number: '31',
    id: 'event-production',
    name: 'Event Production',
    group: 'live',
    status: 'future',
    summary: 'Owning the technical layer instead of renting it.',
    whatWeDo:
      'Lighting, audio, staging, and crew are the difference between an event that reads as professional and one that does not. Owning that capability follows from doing enough events to justify it.',
    capabilities: [
      'Lighting',
      'Audio',
      'Staging',
      'Visuals',
      'Production crews',
      'Set design',
      'Technical direction',
      'Event logistics',
    ],
    note: 'WCG does not own production equipment or employ crews.',
  },

  /* -------------------------------------------------------- Brand & Campaign */
  {
    number: '14',
    id: 'entertainment-marketing',
    name: 'Entertainment Marketing',
    group: 'brand',
    status: 'developing',
    summary: 'Campaigns for releases, films, events, and properties: not generic social management.',
    whatWeDo:
      'Marketing an album is not marketing a product. The rollout, the sequencing, and the restraint matter more than the volume. This is the discipline we are building out of the pilot rollouts.',
    capabilities: [
      'Creative campaigns',
      'Digital marketing',
      'Social campaigns',
      'Launch strategy',
      'Influencer campaigns',
      'Content',
      'Experiential marketing',
    ],
  },
  {
    number: '16',
    id: 'creative-direction',
    name: 'Creative Direction',
    group: 'brand',
    status: 'pilot',
    summary: 'Building the visual world an entertainment property lives inside.',
    whatWeDo:
      'This is the capability WCG is strongest in and the reason entertainment made sense at all. An album needs a world, not a cover. That work is happening now.',
    capabilities: [
      'Artist identity',
      'Album worlds',
      'Photoshoots',
      'Campaigns',
      'Visual systems',
      'Art direction',
      'Set concepts',
      'Fashion direction',
    ],
  },
  {
    number: '17',
    id: 'fashion-entertainment',
    name: 'Fashion + Entertainment',
    group: 'brand',
    status: 'active',
    summary: 'The one place WCG already operates on both sides.',
    whatWeDo:
      'WCG builds fashion brands and now works with artists. Putting the two together: campaigns, editorials, styling, capsules: is the most immediate advantage the entertainment branch has.',
    capabilities: [
      'Artist campaigns',
      'Editorials',
      'Styling',
      'Collaborations',
      'Capsule collections',
      'Product placement',
      'Fashion films',
    ],
    note: 'Active through WCG fashion ventures. External fashion partnerships are not in place.',
  },
  {
    number: '25',
    id: 'brand-partnerships',
    name: 'Brand Partnerships',
    group: 'brand',
    status: 'developing',
    summary: 'Connecting talent and properties with companies that have budget.',
    whatWeDo:
      'Partnerships are a relationship business, and relationships take time that cannot be shortcut. We are building them; we are not brokering deals yet.',
    capabilities: [
      'Sponsorships',
      'Collaborations',
      'Campaigns',
      'Product partnerships',
      'Events',
      'Licensing opportunities',
    ],
    note: 'No brand partnership deals have been executed through WCG Entertainment.',
  },
  {
    number: '32',
    id: 'entertainment-pr',
    name: 'Entertainment PR',
    group: 'brand',
    status: 'future',
    summary: 'Press campaigns and editorial placement for releases and launches.',
    whatWeDo:
      'PR depends on media relationships that are earned over years. We would rather build them honestly than claim them early.',
    capabilities: [
      'Press campaigns',
      'Launch publicity',
      'Media relationships',
      'Editorial placements',
      'Release publicity',
    ],
    note: 'Not an operating service.',
  },

  /* --------------------------------------------------- Product & Distribution */
  {
    number: '18',
    id: 'merchandising',
    name: 'Merchandising',
    group: 'commerce',
    status: 'developing',
    summary: 'Merch as product design and operations, not a printed logo.',
    whatWeDo:
      'WCG already sources, produces, and ships apparel through its fashion ventures. Applying that to artists and entertainment properties is one of the shorter distances between what we do and what entertainment needs.',
    capabilities: [
      'Apparel',
      'Accessories',
      'Posters',
      'Collectibles',
      'Limited editions',
      'Physical media',
      'Special releases',
    ],
    pipeline: [
      'Design',
      'Sourcing',
      'Production',
      'Inventory',
      'Fulfillment',
      'Shipping',
      'Customer experience',
    ],
  },
  {
    number: '33',
    id: 'distribution',
    name: 'Distribution',
    group: 'commerce',
    status: 'developing',
    summary: 'Getting independent work to an audience without a major behind it.',
    whatWeDo:
      'Distribution strategy is already part of artist services: which platforms, in what order, with what timing. Operating distribution infrastructure is a different and much larger commitment.',
    capabilities: [
      'Music',
      'Video',
      'Digital content',
      'Merchandise',
      'Physical products',
      'Entertainment IP',
    ],
    note: 'WCG advises on distribution; it is not a distributor.',
  },

  /* ----------------------------------------------------------- Interactive */
  {
    number: '19',
    id: 'gaming',
    name: 'Gaming',
    group: 'interactive',
    status: 'future',
    summary: 'Games, gaming creators, and interactive entertainment.',
    whatWeDo:
      'Gaming is the largest entertainment category and the one furthest from WCG\'s current capability. It is on the map to keep it in view, not to suggest a studio.',
    capabilities: [
      'Game development',
      'Gaming creators',
      'Esports',
      'Interactive entertainment',
      'Virtual experiences',
      'Original gaming IP',
    ],
    note: 'Exploratory only.',
  },
  {
    number: '20',
    id: 'entertainment-apps',
    name: 'Entertainment Apps',
    group: 'interactive',
    status: 'future',
    summary: 'Software built for a specific artist, fandom, or property.',
    whatWeDo:
      'WCG builds software already. Pointing that at entertainment: fan platforms, artist apps, content spaces: is plausible in a way most of this list is not. It is still future because it needs an audience first.',
    capabilities: [
      'Fan platforms',
      'Artist apps',
      'Interactive experiences',
      'Exclusive content platforms',
      'Community applications',
    ],
    note: 'No entertainment applications are in development.',
  },

  /* ---------------------------------------------------- Intellectual Property */
  {
    number: '26',
    id: 'licensing',
    name: 'Entertainment Licensing',
    group: 'property',
    status: 'future',
    summary: 'Licensing music, characters, designs, and properties to others.',
    whatWeDo:
      'Licensing requires owning something worth licensing. That is the actual prerequisite, and it is why IP development sits ahead of this on the roadmap.',
    capabilities: [
      'Music',
      'Characters',
      'Designs',
      'Shows',
      'Artwork',
      'Entertainment properties',
    ],
    note: 'WCG does not currently license entertainment IP.',
  },
  {
    number: '27',
    id: 'ip-development',
    name: 'IP Development',
    group: 'property',
    status: 'developing',
    summary: 'The reason this branch exists at all.',
    whatWeDo:
      'An artist, a character, a story, or a world can become something much larger than its first format. Asking that question early: before a release, not after: is the discipline we are trying to build. It is also the answer to why entertainment belongs inside WCG rather than beside it.',
    capabilities: [
      'Merchandise',
      'Shows',
      'Films',
      'Games',
      'Collectibles',
      'Experiences',
      'Publishing',
      'Licensing',
      'Digital products',
    ],
    pipeline: ['Artist', 'Creator', 'Character', 'Story', 'Concept', 'World'],
  },

  /* -------------------------------------------------- Production Infrastructure */
  {
    number: '29',
    id: 'photography',
    name: 'Photography',
    group: 'infrastructure',
    status: 'pilot',
    summary: 'Editorial, portrait, and campaign photography, already in use.',
    whatWeDo:
      'Photography is an existing WCG capability being applied to artists now: portraits, press images, campaign work, and the visual language a release is built on.',
    capabilities: [
      'Editorial',
      'Album artwork',
      'Fashion',
      'Campaigns',
      'Portraits',
      'Events',
    ],
  },
  {
    number: '30',
    id: 'production-studio',
    name: 'Production Studio',
    group: 'infrastructure',
    status: 'future',
    summary: 'A physical space WCG controls.',
    whatWeDo:
      'A room changes what is possible: shoots without booking, content without logistics, sessions without a clock. It is a real long-term goal and a significant capital commitment.',
    capabilities: [
      'Music videos',
      'Photography',
      'Podcasts',
      'Interviews',
      'Livestreams',
      'Editorials',
      'Sets',
      'Content production',
    ],
    note: 'WCG does not operate a production studio.',
  },
  {
    number: '34',
    id: 'entertainment-investment',
    name: 'Entertainment Investment',
    group: 'infrastructure',
    status: 'future',
    summary: 'Capital into artists, properties, and entertainment companies.',
    whatWeDo:
      'Investment is the last thing on this list for a reason: it requires capital, track record, and judgement built from having done the work first. It is a direction, stated plainly.',
    capabilities: [
      'Artists',
      'Creators',
      'Entertainment companies',
      'Events',
      'Intellectual property',
      'Media projects',
    ],
    note: 'WCG does not invest capital in entertainment properties and is not accepting investment proposals.',
  },
]

export function getVerticalsByGroup(group: VerticalGroup['id']): EntertainmentVertical[] {
  return entertainmentVerticals.filter((v) => v.group === group)
}

export function getVertical(id: string): EntertainmentVertical | undefined {
  return entertainmentVerticals.find((v) => v.id === id)
}
