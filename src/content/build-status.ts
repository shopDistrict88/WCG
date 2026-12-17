/**
 * The company-wide build status system.
 *
 * WCG describes long-term ambition on the public site. That only works if every
 * claim carries a label that says what it actually is today. This is the single
 * source of truth for those labels: divisions, ventures, formats, and roadmap
 * entries all resolve against it rather than inventing local vocabulary.
 *
 * Ordering runs from "operating now" to "an idea we are watching". Never
 * upgrade a status to make something read better.
 */
export type BuildStatus =
  | 'live'
  | 'active'
  | 'in-production'
  | 'in-development'
  | 'coming-soon'
  | 'future'
  | 'long-term'
  | 'exploring'

export interface BuildStatusMeta {
  id: BuildStatus
  label: string
  /** One line, used inside badges and dense lists. */
  description: string
  /** The commitment this label makes. Shown where the system is explained. */
  note: string
  /** Lower is closer to reality. Drives sorting on the roadmap. */
  weight: number
}

export const buildStatusMeta: Record<BuildStatus, BuildStatusMeta> = {
  live: {
    id: 'live',
    label: 'Live',
    description: 'Operating publicly.',
    note: 'Anyone can use it, see it, or buy it right now without talking to us first.',
    weight: 0,
  },
  active: {
    id: 'active',
    label: 'Active',
    description: 'Running today.',
    note: 'Real work is happening and we can point to the output. Some of it is client-facing rather than public.',
    weight: 1,
  },
  'in-production': {
    id: 'in-production',
    label: 'In Production',
    description: 'Being built right now.',
    note: 'Under active construction with people assigned to it. Not finished, and not available yet.',
    weight: 2,
  },
  'in-development': {
    id: 'in-development',
    label: 'In Development',
    description: 'Designed, not yet built.',
    note: 'The thinking, structure, and architecture exist. The thing itself does not operate.',
    weight: 3,
  },
  'coming-soon': {
    id: 'coming-soon',
    label: 'Coming Soon',
    description: 'Committed, not launched.',
    note: 'We have decided to do it and it is next in the sequence. It has not opened.',
    weight: 4,
  },
  future: {
    id: 'future',
    label: 'Future',
    description: 'On the map. Not staffed.',
    note: 'A direction this leads to. Nothing is funded, scheduled, or promised.',
    weight: 5,
  },
  'long-term': {
    id: 'long-term',
    label: 'Long-Term',
    description: 'Years out, by design.',
    note: 'A vision we are building toward deliberately slowly. WCG does not own or operate this today.',
    weight: 6,
  },
  exploring: {
    id: 'exploring',
    label: 'Exploring',
    description: 'Watched, not committed.',
    note: 'An area we find interesting. Most things at this stage will never become anything.',
    weight: 7,
  },
}

export const buildStatusOrder: BuildStatus[] = (
  Object.values(buildStatusMeta) as BuildStatusMeta[]
)
  .sort((a, b) => a.weight - b.weight)
  .map((s) => s.id)

/**
 * How the honesty system is explained wherever it is surfaced. Kept here so the
 * roadmap page and the division pages never drift from each other.
 */
export const buildStatusIntro = {
  headline: 'Everything on this site carries a label.',
  body: 'WCG writes about things that do not exist yet, because that is what building looks like from the inside. The labels are the contract: they say what is operating today, what is under construction, and what is only a direction. Nothing gets a better label than it has earned.',
}
