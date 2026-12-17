import type { BuildStatus } from '../build-status'

/**
 * WCG Sports content types.
 *
 * The division is in development. Every shape here carries a status so the
 * public site can describe the full ecosystem without implying WCG operates a
 * league, runs events, or represents athletes today.
 */

/* ------------------------------------------------------------------ */
/* Competitive formats                                                 */
/* ------------------------------------------------------------------ */

export type SportsFormatSlug = 'basketball' | 'soccer' | 'football'

/** A named group of planned capabilities inside a format page. */
export interface CapabilityGroup {
  id: string
  label: string
  /** Applies to every item in the group. Formats are not live, so this is
   *  usually 'in-development' or 'future': never 'live'. */
  status: BuildStatus
  items: string[]
}

export interface SportsFormat {
  slug: SportsFormatSlug
  /** Editorial reference, e.g. "FMT / 01". */
  code: string
  /** "BASKETBALL": the sport. */
  sport: string
  /** "3V3": the format, set as the second display line. */
  format: string
  /** Combined label for dense lists and navigation. */
  shortLabel: string
  status: BuildStatus
  /** The one-line hook. Short, declarative, no hype. */
  tagline: string
  /** Opening description, two paragraphs from the brief. */
  description: string[]
  /** Why this format specifically: the structural argument. */
  rationale: { headline: string; paragraphs: string[] }
  /** What a WCG event of this format is designed to feel like. */
  characteristics: string[]
  /** Planned capability groups. Labelled, never implied as available. */
  capabilityGroups: CapabilityGroup[]
  /** Honest constraint. Rendered as a caveat block. */
  note: string
}

export interface FutureFormat {
  id: string
  name: string
  status: BuildStatus
}

/* ------------------------------------------------------------------ */
/* Ecosystem                                                           */
/* ------------------------------------------------------------------ */

/** The people and organisations a sports platform has to serve. */
export interface EcosystemActor {
  id: string
  name: string
  role: string
}

/** The seven layers WCG Sports is being designed to combine. */
export interface SportsPillar {
  id: string
  code: string
  name: string
  description: string
  status: BuildStatus
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

export interface EventConcept {
  id: string
  code: string
  name: string
  status: BuildStatus
  description: string
  /** Which formats the concept would apply to, by slug or 'all'. */
  formats: (SportsFormatSlug | 'all')[]
}

export interface EventStage {
  id: string
  name: string
  description: string
}

/** Operational surfaces a modern event platform has to own end to end. */
export interface OperationalLayer {
  id: string
  label: string
  status: BuildStatus
  items: string[]
}

/* ------------------------------------------------------------------ */
/* Athletes and teams                                                  */
/* ------------------------------------------------------------------ */

/** A field on the planned athlete profile. Grouped for the card concept. */
export interface ProfileField {
  id: string
  label: string
  /** What the field holds, described rather than filled with sample data. */
  note: string
}

export interface ProfileSection {
  id: string
  label: string
  status: BuildStatus
  fields: ProfileField[]
}

export interface ManagementCapability {
  id: string
  label: string
  description: string
  status: BuildStatus
}

/* ------------------------------------------------------------------ */
/* Live game architecture                                              */
/* ------------------------------------------------------------------ */

/** Sport-specific statistics the game model is being designed to accept. */
export interface StatModel {
  format: SportsFormatSlug
  label: string
  stats: string[]
}

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */

export interface MediaProperty {
  id: string
  code: string
  name: string
  premise: string
  status: BuildStatus
}

/* ------------------------------------------------------------------ */
/* Talent, brands, partners                                            */
/* ------------------------------------------------------------------ */

export interface ServiceArea {
  id: string
  name: string
  description: string
  status: BuildStatus
  items?: string[]
}

export interface PartnerCategory {
  id: string
  name: string
}

/* ------------------------------------------------------------------ */
/* Platform                                                            */
/* ------------------------------------------------------------------ */

export interface PlatformModule {
  id: string
  code: string
  name: string
  description: string
  status: BuildStatus
  capabilities: string[]
}

/* ------------------------------------------------------------------ */
/* Sports x Entertainment                                              */
/* ------------------------------------------------------------------ */

export interface CrossoverProject {
  id: string
  code: string
  name: string
  description: string
  status: BuildStatus
}

/** A connection between WCG Sports and another part of the company. */
export interface DivisionLink {
  id: string
  code: string
  partner: string
  status: BuildStatus
  description: string
  href?: string
}
