export type ArchiveCategory =
  | 'brand-research'
  | 'identity-exploration'
  | 'product-research'
  | 'platform-iteration'
  | 'previous-direction'
  | 'site-version'

export type ArchiveStatus =
  | 'archived'
  | 'superseded'
  | 'retained-for-reference'
  | 'expanded'
  | 'recalibrated'
  | 'replaced'
  | 'redirected'
  | 'expanded-through-research'
  | 'resolved-into-character'
  | 'refined'
  | 'sequenced'
  | 'deferred'
  | 'named-and-structured'
  | 'given-a-reason-to-exist'

export interface ArchiveRecord {
  id: string
  slug: string
  recordNumber: string
  title: string
  category: ArchiveCategory
  period: string
  archiveDate: string
  status: ArchiveStatus
  summary: string
  sections: {
    id: string
    title: string
    paragraphs: string[]
  }[]
  supersededBy?: string
  relatedVentures?: string[]
  relatedJournal?: string[]
  assetLabel?: string
  lastRevised: string
}
