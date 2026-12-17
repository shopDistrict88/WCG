import type { IntakeChapter } from './types'

/**
 * The artist intake. Eighteen chapters, presented one at a time.
 *
 * This is written as an interview rather than a form. The questions marked
 * `feature` are set in display type and carry the chapter: everything else
 * supports them. Question ids are persisted with the answers, so renaming an
 * id orphans previously submitted responses.
 */
export const intakeChapters: IntakeChapter[] = [
  {
    number: '01',
    id: 'basics',
    title: 'The Basics',
    intro: 'The administrative part. It gets shorter from here.',
    questions: [
      {
        id: 'artist-name',
        prompt: 'What name do you release music under?',
        kind: 'short',
        required: true,
      },
      {
        id: 'legal-name',
        prompt: 'What is your legal name?',
        kind: 'short',
        help: 'Kept private. We ask because paperwork eventually exists.',
        required: true,
      },
      {
        id: 'email',
        prompt: 'Best email to reach you.',
        kind: 'email',
        required: true,
      },
      {
        id: 'location',
        prompt: 'Where are you based?',
        kind: 'short',
        placeholder: 'City, State',
        required: true,
      },
      {
        id: 'phone',
        prompt: 'Phone number.',
        kind: 'short',
        help: 'Optional. Only used if a conversation moves forward.',
      },
      {
        id: 'years-active',
        prompt: 'How long have you been releasing music?',
        kind: 'select',
        options: [
          { value: 'unreleased', label: 'Nothing released yet' },
          { value: 'under-1', label: 'Less than a year' },
          { value: '1-2', label: '1–2 years' },
          { value: '3-5', label: '3–5 years' },
          { value: '5-plus', label: '5+ years' },
        ],
        required: true,
      },
      {
        id: 'social-links',
        prompt: 'Where can we find you?',
        kind: 'long',
        help: 'Instagram, TikTok, YouTube, anything else. One per line.',
        required: true,
      },
      {
        id: 'music-links',
        prompt: 'Where can we hear you?',
        kind: 'long',
        help: 'Spotify, Apple Music, SoundCloud, YouTube, private links, unreleased demos. One per line.',
        required: true,
      },
    ],
  },
  {
    number: '02',
    id: 'artist',
    title: 'The Artist',
    intro: 'We want the person, not the press bio.',
    questions: [
      {
        id: 'who-off-camera',
        prompt: 'Who are you when the camera is off?',
        kind: 'long',
        feature: true,
        required: true,
      },
      {
        id: 'how-you-started',
        prompt: 'How did you start making music?',
        kind: 'long',
        required: true,
      },
      {
        id: 'why-still',
        prompt: 'Why are you still doing it?',
        kind: 'long',
        help: 'Most people stop. Something kept you going.',
        required: true,
      },
      {
        id: 'name-meaning',
        prompt: 'What do you want your name to mean?',
        kind: 'long',
        feature: true,
        required: true,
      },
      {
        id: 'misread',
        prompt: 'What do people get wrong about you?',
        kind: 'long',
      },
    ],
  },
  {
    number: '03',
    id: 'vision',
    title: 'The Vision',
    intro: 'Where this is going, in your words rather than ours.',
    questions: [
      {
        id: 'five-years',
        prompt: 'Where do you want to be in five years?',
        kind: 'long',
        feature: true,
        required: true,
      },
      {
        id: 'twelve-months',
        prompt: 'What has to happen in the next twelve months for this to feel like it is working?',
        kind: 'long',
        required: true,
      },
      {
        id: 'definition-of-success',
        prompt: 'Define success without using numbers.',
        kind: 'long',
        required: true,
      },
      {
        id: 'unwilling',
        prompt: 'What are you not willing to do to get there?',
        kind: 'long',
        help: 'This is more useful to us than the previous three answers combined.',
        required: true,
      },
      {
        id: 'career-model',
        prompt: 'Whose career: not whose music: would you want to model yours on?',
        kind: 'long',
      },
    ],
  },
  {
    number: '04',
    id: 'sound',
    title: 'The Sound',
    intro: 'Genre labels are usually the least interesting thing about a record.',
    questions: [
      {
        id: 'describe-sound',
        prompt: 'Describe your sound without naming a genre.',
        kind: 'long',
        feature: true,
        required: true,
      },
      {
        id: 'genre',
        prompt: 'Now name the genre, for the sake of the paperwork.',
        kind: 'short',
        required: true,
      },
      {
        id: 'influences',
        prompt: 'Who shaped it?',
        kind: 'long',
        help: 'Artists, producers, records, eras, anything.',
        required: true,
      },
      {
        id: 'best-song',
        prompt: 'Which of your songs is the best introduction to you, and why that one?',
        kind: 'long',
        required: true,
      },
      {
        id: 'sound-evolution',
        prompt: 'How is your sound different now than two years ago?',
        kind: 'long',
      },
      {
        id: 'production-setup',
        prompt: 'How do you actually make a record?',
        kind: 'long',
        help: 'Self-produced, collaborators, studio, bedroom, all of it.',
        required: true,
      },
    ],
  },
  {
    number: '05',
    id: 'world',
    title: 'The World',
    intro: 'This is the part most artists have never been asked about, and the part we care about most.',
    questions: [
      {
        id: 'music-as-place',
        prompt: 'If your music were a place, what would it look like?',
        kind: 'long',
        feature: true,
        required: true,
      },
      {
        id: 'colors-materials',
        prompt: 'What colours, textures, and materials belong to it?',
        kind: 'long',
        required: true,
      },
      {
        id: 'time-and-weather',
        prompt: 'What time of day is it there? What is the weather?',
        kind: 'long',
      },
      {
        id: 'what-it-is-not',
        prompt: 'What visual direction would be completely wrong for you?',
        kind: 'long',
        help: 'Ruling things out is faster than guessing.',
        required: true,
      },
      {
        id: 'film-comparison',
        prompt: 'Name a film, photographer, or building that feels like your music.',
        kind: 'long',
      },
    ],
  },
  {
    number: '06',
    id: 'references',
    title: 'References',
    intro: 'Show us instead of describing it. Upload anything that helps.',
    allowUploads: true,
    questions: [
      {
        id: 'reference-notes',
        prompt: 'What are we looking at?',
        kind: 'long',
        help: 'Explain what each reference is doing for you, if it needs explaining.',
      },
      {
        id: 'reference-links',
        prompt: 'Links to anything you cannot upload.',
        kind: 'long',
        help: 'Pinterest boards, moodboards, drive folders, artist pages. One per line.',
      },
    ],
  },
  {
    number: '07',
    id: 'current-brand',
    title: 'Current Brand',
    intro: 'An honest audit of what exists today.',
    questions: [
      {
        id: 'brand-assets',
        prompt: 'What do you already have?',
        kind: 'multiselect',
        options: [
          { value: 'logo', label: 'Logo or wordmark' },
          { value: 'website', label: 'Website' },
          { value: 'photos', label: 'Professional photos' },
          { value: 'epk', label: 'EPK' },
          { value: 'merch', label: 'Merch' },
          { value: 'visual-identity', label: 'A defined visual identity' },
          { value: 'none', label: 'None of the above' },
        ],
        required: true,
      },
      {
        id: 'brand-weakest',
        prompt: 'What is the weakest part of how you currently present yourself?',
        kind: 'long',
        required: true,
      },
      {
        id: 'website-url',
        prompt: 'Current website, if you have one.',
        kind: 'url',
        placeholder: 'https://',
      },
      {
        id: 'brand-consistency',
        prompt: 'Does your visual presence look like one artist across every platform?',
        kind: 'select',
        options: [
          { value: 'yes', label: 'Yes, it is consistent' },
          { value: 'mostly', label: 'Mostly' },
          { value: 'no', label: 'No, it is scattered' },
          { value: 'nothing', label: 'There is not much to be consistent about yet' },
        ],
        required: true,
      },
    ],
  },
  {
    number: '08',
    id: 'audience',
    title: 'Audience',
    intro: 'Who is already listening, and who you want listening.',
    questions: [
      {
        id: 'audience-who',
        prompt: 'Who listens to you right now?',
        kind: 'long',
        help: 'Be specific. "Everyone" is not an audience.',
        required: true,
      },
      {
        id: 'audience-target',
        prompt: 'Who should be listening but is not yet?',
        kind: 'long',
        required: true,
      },
      {
        id: 'audience-size',
        prompt: 'Roughly how large is your following across platforms?',
        kind: 'select',
        options: [
          { value: 'under-1k', label: 'Under 1,000' },
          { value: '1k-10k', label: '1,000–10,000' },
          { value: '10k-50k', label: '10,000–50,000' },
          { value: '50k-250k', label: '50,000–250,000' },
          { value: '250k-plus', label: '250,000+' },
        ],
        required: true,
      },
      {
        id: 'audience-relationship',
        prompt: 'Do your listeners know anything about you as a person?',
        kind: 'long',
      },
      {
        id: 'audience-geography',
        prompt: 'Where are they, geographically?',
        kind: 'short',
      },
    ],
  },
  {
    number: '09',
    id: 'content',
    title: 'Content',
    intro: 'How you show up between releases.',
    questions: [
      {
        id: 'content-current',
        prompt: 'What do you post, and how often?',
        kind: 'long',
        required: true,
      },
      {
        id: 'content-feeling',
        prompt: 'How do you feel about making content?',
        kind: 'select',
        options: [
          { value: 'enjoy', label: 'I enjoy it' },
          { value: 'neutral', label: 'Neutral: it is part of the job' },
          { value: 'dislike', label: 'I dislike it but I do it' },
          { value: 'avoid', label: 'I avoid it' },
        ],
        required: true,
      },
      {
        id: 'content-blockers',
        prompt: 'What stops you from posting more?',
        kind: 'long',
        help: 'Time, ideas, equipment, confidence: whichever is actually true.',
        required: true,
      },
      {
        id: 'content-camera',
        prompt: 'Are you comfortable on camera?',
        kind: 'long',
      },
      {
        id: 'content-help',
        prompt: 'What kind of content support would change the most for you?',
        kind: 'long',
        required: true,
      },
    ],
  },
  {
    number: '10',
    id: 'releases',
    title: 'Releases',
    intro: 'What is finished, what is coming, and how it has gone so far.',
    questions: [
      {
        id: 'catalog',
        prompt: 'What have you released?',
        kind: 'long',
        help: 'Singles, EPs, projects, features. Approximate is fine.',
        required: true,
      },
      {
        id: 'unreleased',
        prompt: 'What is sitting finished and unreleased?',
        kind: 'long',
        required: true,
      },
      {
        id: 'next-release',
        prompt: 'What is the next release, and when?',
        kind: 'long',
        required: true,
      },
      {
        id: 'release-process',
        prompt: 'Walk us through how you released your last song.',
        kind: 'long',
        help: 'Including the parts that did not go well.',
        required: true,
      },
      {
        id: 'distribution-current',
        prompt: 'How do you distribute?',
        kind: 'short',
        help: 'DistroKid, TuneCore, a label, something else.',
      },
      {
        id: 'rights',
        prompt: 'Do you own your masters and publishing?',
        kind: 'select',
        options: [
          { value: 'all', label: 'Yes, everything' },
          { value: 'some', label: 'Some of it' },
          { value: 'no', label: 'No' },
          { value: 'unsure', label: 'I am not sure' },
        ],
        required: true,
      },
    ],
  },
  {
    number: '11',
    id: 'performance',
    title: 'Performance',
    intro: 'The live side.',
    questions: [
      {
        id: 'performed',
        prompt: 'Have you performed live?',
        kind: 'long',
        help: 'Where, how often, what size.',
        required: true,
      },
      {
        id: 'live-quality',
        prompt: 'Honestly, how good is your live show right now?',
        kind: 'long',
        required: true,
      },
      {
        id: 'live-goal',
        prompt: 'What do you want a WCG show to feel like?',
        kind: 'long',
      },
      {
        id: 'live-blockers',
        prompt: 'What is stopping you from playing more?',
        kind: 'long',
      },
    ],
  },
  {
    number: '12',
    id: 'fashion-merch',
    title: 'Fashion + Merch',
    intro: 'WCG builds clothing brands. This is a real overlap, not a bolt-on.',
    questions: [
      {
        id: 'style',
        prompt: 'How would you describe how you dress?',
        kind: 'long',
        required: true,
      },
      {
        id: 'style-role',
        prompt: 'Is clothing part of your artistry, or separate from it?',
        kind: 'long',
        required: true,
      },
      {
        id: 'merch-history',
        prompt: 'Have you made merch before? How did it go?',
        kind: 'long',
        required: true,
      },
      {
        id: 'merch-want',
        prompt: 'What would you actually want to make?',
        kind: 'long',
        help: 'Assume quality is not the constraint.',
        required: true,
      },
      {
        id: 'merch-wouldnt',
        prompt: 'What merch would feel like a betrayal of your brand?',
        kind: 'long',
      },
    ],
  },
  {
    number: '13',
    id: 'business',
    title: 'Business',
    intro: 'Uncomfortable but necessary. Nothing here is used to price anything.',
    questions: [
      {
        id: 'revenue-sources',
        prompt: 'Does music make you any money right now?',
        kind: 'long',
        required: true,
      },
      {
        id: 'investment',
        prompt: 'What are you currently able to invest in your own career?',
        kind: 'select',
        options: [
          { value: 'nothing', label: 'Nothing right now' },
          { value: 'under-100', label: 'Under $100/month' },
          { value: '100-500', label: '$100–$500/month' },
          { value: '500-2000', label: '$500–$2,000/month' },
          { value: '2000-plus', label: '$2,000+/month' },
        ],
        required: true,
      },
      {
        id: 'time-available',
        prompt: 'Realistically, how many hours a week can you give this?',
        kind: 'short',
        required: true,
      },
      {
        id: 'other-commitments',
        prompt: 'What else is competing for that time?',
        kind: 'long',
        help: 'Job, school, family. We would rather plan around reality.',
        required: true,
      },
      {
        id: 'existing-agreements',
        prompt: 'Are you signed to, or in conversation with, anyone else?',
        kind: 'long',
        help: 'Labels, managers, publishers, distributors, producers with claims on your work.',
        required: true,
      },
    ],
  },
  {
    number: '14',
    id: 'team',
    title: 'The Team',
    intro: 'Who is already around you.',
    questions: [
      {
        id: 'team-current',
        prompt: 'Who helps you today?',
        kind: 'long',
        help: 'Manager, producer, photographer, friend who films everything. Anyone.',
        required: true,
      },
      {
        id: 'team-gaps',
        prompt: 'What role is most obviously missing?',
        kind: 'long',
        required: true,
      },
      {
        id: 'team-decisions',
        prompt: 'Who makes the final call on your creative decisions?',
        kind: 'long',
        required: true,
      },
      {
        id: 'team-collaboration',
        prompt: 'How do you handle creative disagreement?',
        kind: 'long',
        help: 'We will disagree with you at some point.',
      },
    ],
  },
  {
    number: '15',
    id: 'wcg',
    title: 'WCG',
    intro: 'What you would actually want from us.',
    questions: [
      {
        id: 'wcg-priority',
        prompt: 'If we could only fix one thing for you, what would it be?',
        kind: 'long',
        feature: true,
        required: true,
      },
      {
        id: 'wcg-interests',
        prompt: 'Which areas are you most interested in?',
        kind: 'multiselect',
        options: [
          { value: 'branding', label: 'Branding & visual identity' },
          { value: 'website', label: 'Website & digital infrastructure' },
          { value: 'creative-direction', label: 'Creative direction' },
          { value: 'photography', label: 'Photography' },
          { value: 'video', label: 'Music video / video content' },
          { value: 'release-strategy', label: 'Release & rollout strategy' },
          { value: 'marketing', label: 'Marketing & campaigns' },
          { value: 'content', label: 'Content systems' },
          { value: 'merch', label: 'Merch & product' },
          { value: 'community', label: 'Community & fan platforms' },
          { value: 'business', label: 'Business & strategy' },
        ],
        required: true,
      },
      {
        id: 'wcg-expectations',
        prompt: 'What would make this a waste of your time?',
        kind: 'long',
        required: true,
      },
      {
        id: 'wcg-found',
        prompt: 'How did you hear about WCG?',
        kind: 'short',
        required: true,
      },
    ],
  },
  {
    number: '16',
    id: 'case-study',
    title: 'Case Study',
    intro:
      'The pilot is documented. We want to publish what we build: and you have to be genuinely comfortable with that.',
    questions: [
      {
        id: 'case-study-consent',
        prompt: 'Are you willing to have this work published as a WCG case study?',
        kind: 'consent',
        help: 'You can say no and still be considered. Nothing is published without a separate written agreement.',
        required: true,
      },
      {
        id: 'case-study-limits',
        prompt: 'Is there anything you would not want shared publicly?',
        kind: 'long',
      },
      {
        id: 'documentation-comfort',
        prompt: 'How do you feel about the process being photographed and filmed?',
        kind: 'long',
      },
    ],
  },
  {
    number: '17',
    id: 'deep-end',
    title: 'The Deep End',
    intro: 'No right answers here. Answer the ones that pull at you.',
    questions: [
      {
        id: 'deep-afraid',
        prompt: 'What are you afraid will happen if this works?',
        kind: 'long',
        feature: true,
      },
      {
        id: 'deep-quit',
        prompt: 'What would have to happen for you to quit?',
        kind: 'long',
      },
      {
        id: 'deep-remembered',
        prompt: 'In forty years, what do you want to have made?',
        kind: 'long',
      },
      {
        id: 'deep-honest',
        prompt: 'What is the one thing you have not told anyone about your career?',
        kind: 'long',
        help: 'Skip this if you want to. We will not read anything into a blank.',
      },
    ],
  },
  {
    number: '18',
    id: 'final',
    title: 'Final',
    intro: 'Last page.',
    allowUploads: true,
    questions: [
      {
        id: 'final-anything-else',
        prompt: 'Anything we did not ask about?',
        kind: 'long',
      },
      {
        id: 'final-one-song',
        prompt: 'If we listen to one thing before we talk, which is it?',
        kind: 'short',
        help: 'A link, or just a title.',
        required: true,
      },
      {
        id: 'final-availability',
        prompt: 'When could you have a real conversation with us?',
        kind: 'long',
        required: true,
      },
    ],
  },
]

export const totalIntakeChapters = intakeChapters.length

/** Ids that map onto dedicated columns on the application record. */
export const intakeIdentityFields = {
  artistName: 'artist-name',
  legalName: 'legal-name',
  email: 'email',
  location: 'location',
  caseStudyConsent: 'case-study-consent',
} as const

export function getChapter(index: number): IntakeChapter | undefined {
  return intakeChapters[index]
}

export function countRequiredQuestions(): number {
  return intakeChapters.reduce(
    (sum, chapter) => sum + chapter.questions.filter((q) => q.required).length,
    0
  )
}

export const totalIntakeQuestions = intakeChapters.reduce(
  (sum, chapter) => sum + chapter.questions.length,
  0
)
