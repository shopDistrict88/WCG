import type { FutureFormat, SportsFormat, SportsFormatSlug, StatModel } from './types'

/**
 * WCG's three planned competitive formats.
 *
 * All three are in development. None of them are leagues, none of them have
 * run, and the capability groups below describe what is being designed: not
 * what is bookable. The `note` on each format exists to say that plainly on the
 * page rather than in a footer nobody reads.
 */
export const sportsFormats: SportsFormat[] = [
  {
    slug: 'basketball',
    code: 'FMT / 01',
    sport: 'Basketball',
    format: '3v3',
    shortLabel: 'Basketball 3v3',
    status: 'in-development',
    tagline: 'Fast games. Small teams. Almost nothing between the player and the competition.',
    description: [
      'WCG 3v3 basketball is being designed around fast-paced games, compact tournaments, local competition, player recognition, media, and the culture that already surrounds the half court. Three players, one hoop, a short clock, and a result before attention drifts.',
      'Half-court basketball is the version of the game most people actually play. It needs one hoop instead of two, six players instead of ten, and it produces a finished game in the time a full-court match spends warming up. That is not a compromise on the sport. For a company building its first competitive format, it is the most honest place to start.',
    ],
    rationale: {
      headline: 'The format was already there. Nobody built the company around it.',
      paragraphs: [
        'Pickup basketball has always been three-on-three. It is what happens when six people show up to a court, and it has been the default format of the game for as long as the game has been played outdoors. What it has never reliably had is structure: a bracket that means something, a record of who actually won, and a camera pointed at it.',
        'The competitive argument is straightforward. Three-on-three removes the places a player can hide. Every possession involves everyone. Spacing decisions are immediate, defensive breakdowns are visible, and individual performance is legible to anyone watching: including someone watching a forty-second clip a week later.',
        'The production argument matters just as much. One court, short games, and a tight bracket mean a full day of competition fits in a single venue with a single crew. That is what makes the media layer viable at the scale WCG can actually operate at, rather than the scale we would need to pretend to be at.',
      ],
    },
    characteristics: [
      'Half court, one hoop',
      'Short game clock',
      'Compact single-day brackets',
      'Every possession contested',
      'Built to be filmed',
      'Result the same day',
    ],
    capabilityGroups: [
      {
        id: 'bb-competition',
        label: 'Competition',
        status: 'in-development',
        items: [
          '3v3 tournaments',
          'Compact single-day brackets',
          'Local events',
          'Regional events',
          'Championship events',
          'Open divisions',
        ],
      },
      {
        id: 'bb-divisions',
        label: 'Divisions',
        status: 'future',
        items: [
          'Youth divisions',
          'Adult divisions',
          'Competitive divisions',
          'Community divisions',
          "Men's divisions",
          "Women's divisions",
          'Co-ed formats where appropriate',
        ],
      },
      {
        id: 'bb-record',
        label: 'The Record',
        status: 'in-development',
        items: [
          'Player profiles',
          'Team profiles',
          'Brackets',
          'Standings',
          'Live scores',
          'Player statistics',
        ],
      },
      {
        id: 'bb-media',
        label: 'Media & Recognition',
        status: 'future',
        items: [
          'Highlight clips',
          'Event photography',
          'Event video',
          'MVP recognition',
          'Athlete showcases',
        ],
      },
      {
        id: 'bb-commercial',
        label: 'Commercial',
        status: 'future',
        items: ['Sponsor activations', 'Merchandise'],
      },
    ],
    note: 'WCG 3v3 is a format in development, not a league. No divisions are open, no events are scheduled, and nothing here is available to register for. Divisions will open individually as WCG can actually staff and officiate them: not all at once because the list looks better complete.',
  },
  {
    slug: 'soccer',
    code: 'FMT / 02',
    sport: 'Soccer',
    format: '5v5',
    shortLabel: 'Soccer 5v5',
    status: 'in-development',
    tagline: 'Small-sided soccer built around speed, creativity, competition, and culture.',
    description: [
      'WCG 5v5 soccer is being designed around compact tournaments and events that make the game more accessible to play while producing a far better experience to watch. Smaller pitch, fewer players, more touches, and a match that resolves while people are still paying attention.',
      'Five-a-side is where technical players are made and where the game is most watchable per minute. It is also the format that fits into the kind of venue a company can actually secure: which is the difference between a plan and a plan that happens.',
    ],
    rationale: {
      headline: 'More touches. Fewer places to disappear.',
      paragraphs: [
        'The eleven-a-side game is the pinnacle of the sport and a difficult product to produce at a local level. It needs a full pitch, twenty-two players, officials, and ninety minutes to deliver a result that is frequently 0–0. None of that is a criticism of the sport. It is a description of why small-sided soccer keeps growing everywhere in the world at once.',
        'Five-a-side compresses the game into its most technical form. A player touches the ball several times more often per minute. Creativity is rewarded immediately and punished immediately. Close control, quick combinations, and decision speed decide matches, which happens to be exactly what makes the game worth filming.',
        'For WCG, the format also solves an operational problem. A five-a-side pitch fits where a full pitch does not, matches are short enough to run a real bracket in a day, and the whole event can be covered properly by a crew that is not the size of a broadcast unit.',
      ],
    },
    characteristics: [
      'Small-sided pitch',
      'High touch volume',
      'Short match length',
      'Technical over physical',
      'Full bracket in a day',
      'Built for spectators',
    ],
    capabilityGroups: [
      {
        id: 'sc-competition',
        label: 'Competition',
        status: 'in-development',
        items: [
          '5v5 tournaments',
          'Local events',
          'Regional tournaments',
          'Championship events',
          'Open divisions',
        ],
      },
      {
        id: 'sc-divisions',
        label: 'Divisions',
        status: 'future',
        items: [
          'Youth divisions',
          'Adult divisions',
          'Competitive divisions',
          'Community divisions',
        ],
      },
      {
        id: 'sc-record',
        label: 'The Record',
        status: 'in-development',
        items: [
          'Team registration',
          'Player profiles',
          'Team pages',
          'Brackets',
          'Standings',
          'Live scores',
          'Match results',
          'Player statistics',
        ],
      },
      {
        id: 'sc-media',
        label: 'Media & Recognition',
        status: 'future',
        items: [
          'Highlight videos',
          'Photography',
          'MVP awards',
          'Player recognition',
        ],
      },
      {
        id: 'sc-commercial',
        label: 'Commercial & Community',
        status: 'future',
        items: ['Sponsor activations', 'Event merchandise', 'Community events'],
      },
    ],
    note: 'WCG 5v5 is a format in development. No tournaments are scheduled and team registration does not exist yet. The capability list describes the system being designed, not services available today.',
  },
  {
    slug: 'football',
    code: 'FMT / 03',
    sport: 'Football',
    format: '7v7',
    shortLabel: 'Football 7v7',
    status: 'in-development',
    tagline: 'Fast football. More reps. More opportunities to be seen.',
    description: [
      'WCG 7v7 football is being developed around competition, player development, team identity, media, and events. Seven-on-seven strips the game back to the passing, route running, coverage, and decision-making that determine most outcomes anyway.',
      'It is also the version of football where an individual player is genuinely visible. In a full-contact eleven-man game, most of what a skill player does is invisible to anyone not coaching the film. In 7v7, the reps are frequent, the matchups are isolated, and the performance is legible.',
    ],
    rationale: {
      headline: 'The reps are the point.',
      paragraphs: [
        'Full football is expensive, equipment-heavy, physically costly, and structurally limited in how many meaningful repetitions any one player gets. A skill player might see a handful of genuine opportunities in a game. Development is slow because the format makes it slow.',
        'Seven-on-seven inverts that. Every drive is passing. Every player in the route concept is live on every snap. Coverage responsibilities are isolated rather than buried inside a twenty-two-man picture. A player gets more meaningful repetitions in a single 7v7 session than in several full games, and every one of those repetitions is something a camera can follow.',
        'That combination: high repetition volume and high visibility: is why WCG is building an exposure-oriented profile and showcase environment around this format rather than treating it as a shorter version of the real sport. The format is the development tool.',
      ],
    },
    characteristics: [
      'Passing game only',
      'High repetition volume',
      'Isolated matchups',
      'Lower physical cost',
      'Individually legible',
      'Showcase-oriented',
    ],
    capabilityGroups: [
      {
        id: 'fb-competition',
        label: 'Competition',
        status: 'in-development',
        items: [
          '7v7 tournaments',
          'Regional competition',
          'Showcase events',
          'Championship events',
        ],
      },
      {
        id: 'fb-divisions',
        label: 'Divisions',
        status: 'future',
        items: ['Youth divisions', 'High school divisions', 'Club teams'],
      },
      {
        id: 'fb-record',
        label: 'The Record',
        status: 'in-development',
        items: [
          'Team registration',
          'Player profiles',
          'Team profiles',
          'Athlete cards',
          'Player statistics',
          'Game results',
          'Standings',
          'Brackets',
        ],
      },
      {
        id: 'fb-exposure',
        label: 'Exposure & Media',
        status: 'future',
        items: [
          'Highlight clips',
          'Photography',
          'Athlete recognition',
          'Exposure-oriented athlete profiles',
        ],
      },
      {
        id: 'fb-commercial',
        label: 'Commercial',
        status: 'future',
        items: ['Sponsor activations', 'Event merchandise'],
      },
    ],
    note: 'WCG 7v7 is a format in development. To be explicit about a claim this category routinely abuses: WCG does not promise recruitment, scholarships, college placement, or scout attendance, and will not. What is being built is an exposure-oriented environment: structured showcase competition, a complete performance record, and athlete profiles a player owns and can send to anyone they choose. What happens after that is not ours to promise.',
  },
]

export const formatsBySlug: Record<SportsFormatSlug, SportsFormat> = Object.fromEntries(
  sportsFormats.map((f) => [f.slug, f]),
) as Record<SportsFormatSlug, SportsFormat>

export function getSportsFormat(slug: string): SportsFormat | undefined {
  return sportsFormats.find((f) => f.slug === slug)
}

/* ------------------------------------------------------------------ */
/* Expansion                                                           */
/* ------------------------------------------------------------------ */

export const futureFormatsIntro = {
  headline: 'More on the way.',
  paragraphs: [
    'WCG Sports is being designed to add formats rather than to be one. The competition layer, the athlete record, the event operations, and the media system are all sport-agnostic on purpose: adding a fourth format should be a content and staffing problem, not a rebuild.',
    'What follows is not a roadmap and not an announcement. It is the list of formats the architecture would accommodate. Most of them will never happen. Separating the three we are actually building from the ones we are only considering is the entire point of showing this list at all.',
  ],
}

/**
 * Deliberately unranked and uniformly 'exploring'. Promoting any of these to a
 * firmer status requires an actual decision, not enthusiasm.
 */
export const futureFormats: FutureFormat[] = [
  { id: 'volleyball', name: 'Volleyball', status: 'exploring' },
  { id: 'futsal', name: 'Futsal', status: 'exploring' },
  { id: 'lacrosse', name: 'Lacrosse', status: 'exploring' },
  { id: 'baseball', name: 'Baseball', status: 'exploring' },
  { id: 'softball', name: 'Softball', status: 'exploring' },
  { id: 'tennis', name: 'Tennis', status: 'exploring' },
  { id: 'pickleball', name: 'Pickleball', status: 'exploring' },
  { id: 'track-field', name: 'Track & Field', status: 'exploring' },
  { id: 'flag-football', name: 'Flag Football', status: 'exploring' },
  { id: 'esports', name: 'Esports', status: 'exploring' },
]

/* ------------------------------------------------------------------ */
/* Game model                                                          */
/* ------------------------------------------------------------------ */

export const gameModelIntro = {
  headline: 'Game day is a system, not a scoreboard.',
  paragraphs: [
    'The live game experience is the part of this that has to be built carefully and shipped small. A first version that reliably shows a score, a clock, and a final result is worth more than an ambitious version that is wrong on a Saturday afternoon with three courts running.',
    'So the architecture is being designed to separate the game from the statistics attached to it. Every format shares the same game record: teams, status, clock, score, result. Each sport then contributes its own statistical model on top of that, and new sports can be added later without reopening the core.',
  ],
}

/** Sport-specific statistics the shared game record is designed to accept. */
export const statModels: StatModel[] = [
  {
    format: 'basketball',
    label: 'Basketball 3v3',
    stats: ['Points', 'Rebounds', 'Assists', 'Steals', 'Blocks', 'Turnovers'],
  },
  {
    format: 'soccer',
    label: 'Soccer 5v5',
    stats: ['Goals', 'Assists', 'Shots', 'Saves', 'Cards'],
  },
  {
    format: 'football',
    label: 'Football 7v7',
    stats: [
      'Touchdowns',
      'Passes',
      'Receptions',
      'Interceptions',
      'Defensive plays',
    ],
  },
]

/** The shared game record every format resolves against. */
export const gameRecordFields = [
  'Live score',
  'Game clock',
  'Game status',
  'Team statistics',
  'Player statistics',
  'Game events',
  'Photos',
  'Highlights',
  'Final result',
]
