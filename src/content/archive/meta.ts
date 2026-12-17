import type { ArchiveCategory, ArchiveStatus } from './types'

export const archiveIntro =
  'Past concepts, previous versions, and research that informed current direction. The archive preserves what changed, what replaced it, and why: without treating abandoned paths as failures or current direction as inevitable from the start.'

export const categoryLabels: Record<ArchiveCategory, string> = {
  'brand-research': 'Brand Research',
  'identity-exploration': 'Identity Exploration',
  'product-research': 'Product Research',
  'platform-iteration': 'Platform Iteration',
  'previous-direction': 'Previous Direction',
  'site-version': 'Site Version',
}

export const categoryShelfLabels: Record<ArchiveCategory, string> = {
  'brand-research': 'Brand Research',
  'identity-exploration': 'Identity Exploration',
  'product-research': 'Product Research',
  'platform-iteration': 'Platform Iterations',
  'previous-direction': 'Previous Directions',
  'site-version': 'Site Versions',
}

export const statusLabels: Record<ArchiveStatus, string> = {
  archived: 'Archived',
  superseded: 'Superseded',
  'retained-for-reference': 'Retained for Reference',
  expanded: 'Expanded',
  recalibrated: 'Recalibrated',
  replaced: 'Replaced',
  redirected: 'Redirected',
  'expanded-through-research': 'Expanded Through Research',
  'resolved-into-character': 'Resolved Into a Character',
  refined: 'Refined',
  sequenced: 'Sequenced',
  deferred: 'Deferred',
  'named-and-structured': 'Named and Structured',
  'given-a-reason-to-exist': 'Given a Reason to Exist',
}
