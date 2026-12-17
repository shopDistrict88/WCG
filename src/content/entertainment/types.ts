/**
 * WCG Entertainment content types.
 *
 * The four-state status system is deliberate: the public site must be able to
 * describe long-term ambition without implying WCG operates it today.
 */
export type EntertainmentStatus = 'active' | 'pilot' | 'developing' | 'future'

export interface EntertainmentStatusMeta {
  id: EntertainmentStatus
  label: string
  shortLabel: string
  description: string
  matrixNote: string
}

/** Grouping used to break the 34 verticals into readable editorial sections. */
export type VerticalGroupId =
  | 'talent'
  | 'music'
  | 'creators'
  | 'screen'
  | 'live'
  | 'brand'
  | 'commerce'
  | 'interactive'
  | 'property'
  | 'infrastructure'

export interface VerticalGroup {
  id: VerticalGroupId
  code: string
  name: string
  description: string
}

export interface EntertainmentVertical {
  /** Zero-padded editorial number, e.g. "01". Also the public reference. */
  number: string
  id: string
  name: string
  group: VerticalGroupId
  status: EntertainmentStatus
  /** One-line positioning shown in the collapsed row. */
  summary: string
  /** What WCG actually does or intends to do, in plain language. */
  whatWeDo: string
  /** Concrete capability list. Labelled by status, never implied as delivered. */
  capabilities: string[]
  /** Honest constraint or clarification. Rendered as a caveat. */
  note?: string
  /** Ordered pipeline shown as a process line, where a vertical has one. */
  pipeline?: string[]
}

export interface EntertainmentPhase {
  id: string
  number: string
  name: string
  status: EntertainmentStatus
  description: string
  highlights?: string[]
}

export interface CrossBranchRelationship {
  id: string
  code: string
  partner: string
  status: EntertainmentStatus
  description: string
  examples: string[]
  href?: string
}

/** Areas WCG is watching but has not committed to. Deliberately unranked. */
export interface ExplorationArea {
  id: string
  name: string
  status: EntertainmentStatus
}

export interface CurrentWorkItem {
  id: string
  code: string
  name: string
  status: EntertainmentStatus
  description: string
  href?: string
}

/**
 * Artist case studies are intentionally data-driven and empty until real
 * pilot work is completed. Never populate with invented artists.
 */
export interface ArtistCaseStudy {
  id: string
  code: string
  slug: string
  artistName: string
  statusLabel: string
  overview: string
  startingPoint: string
  goals: string[]
  creativeDirection: string
  deliverables: string[]
  results?: string[]
  consentedToPublish: boolean
}

export type EntertainmentArchiveCategory =
  | 'artists'
  | 'music'
  | 'film'
  | 'creators'
  | 'events'
  | 'fashion'
  | 'ip'
  | 'experiences'
  | 'originals'

export interface EntertainmentArchiveRecord {
  id: string
  slug: string
  recordNumber: string
  title: string
  category: EntertainmentArchiveCategory
  status: EntertainmentStatus
  period: string
  summary: string
  /** Optional link into the main WCG Archive once a record is filed there. */
  archiveSlug?: string
}

/* ------------------------------------------------------------------ */
/* Artist intake                                                       */
/* ------------------------------------------------------------------ */

export type IntakeFieldKind = 'short' | 'long' | 'email' | 'url' | 'select' | 'multiselect' | 'consent'

export interface IntakeQuestion {
  /** Stable key. Persisted in the application record: do not rename casually. */
  id: string
  /** The question as a person would ask it out loud. */
  prompt: string
  kind: IntakeFieldKind
  /** Supporting guidance shown under the prompt. */
  help?: string
  placeholder?: string
  required?: boolean
  options?: { value: string; label: string }[]
  /** Marks a question as the chapter's headline question, set in display type. */
  feature?: boolean
}

export interface IntakeChapter {
  /** Zero-padded chapter number used in the "01 / 18" progress indicator. */
  number: string
  id: string
  title: string
  /** Framing sentence. Keep it short: the questions carry the weight. */
  intro: string
  questions: IntakeQuestion[]
  /** Enables the reference/asset uploader on this chapter. */
  allowUploads?: boolean
}

/* ------------------------------------------------------------------ */
/* Application + access records (shared with the API layer)             */
/* ------------------------------------------------------------------ */

export type ApplicationStatus =
  | 'INVITED'
  | 'IN_PROGRESS'
  | 'SUBMITTED'
  | 'REVIEWING'
  | 'ACCEPTED'
  | 'DECLINED'
  | 'ACTIVE'
  | 'COMPLETED'

export const applicationStatusLabels: Record<ApplicationStatus, string> = {
  INVITED: 'Invited',
  IN_PROGRESS: 'In Progress',
  SUBMITTED: 'Submitted',
  REVIEWING: 'Reviewing',
  ACCEPTED: 'Accepted',
  DECLINED: 'Declined',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
}

export type AccessCodeStatus = 'active' | 'revoked' | 'expired' | 'exhausted'

export interface UploadedAsset {
  id: string
  label: string
  path: string
  sizeLabel: string
  contentType: string
  uploadedAt: string
}

/**
 * The public shape of an artist application. Answers are stored keyed by
 * question id so the intake can evolve without a migration per question.
 */
export interface ArtistApplication {
  id: string
  accessCodeId: string
  artistName: string
  legalName: string
  location: string
  email: string
  /** Keyed by IntakeQuestion.id. */
  answers: Record<string, string | string[]>
  uploadedAssets: UploadedAsset[]
  caseStudyConsent: boolean
  status: ApplicationStatus
  currentChapter: number
  createdAt: string
  updatedAt: string
  submittedAt?: string
  reviewedAt?: string
  internalNotes?: string
}

/** Admin-facing access code record. Codes themselves are never returned. */
export interface AccessCodeRecord {
  id: string
  label: string
  status: AccessCodeStatus
  artistName?: string
  createdAt: string
  expiresAt?: string
  useCount: number
  maxUses: number
  lastUsedAt?: string
}
