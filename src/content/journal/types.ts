export type JournalCategory =
  | 'essay'
  | 'process-note'
  | 'research-note'
  | 'decision'
  | 'entertainment'
  | 'sports'
  | 'music'
  | 'founder-notes'

export type JournalFilterId =
  | 'all'
  | 'sports'
  | 'music'
  | 'founder-notes'
  | 'building'
  | 'ideas'

export type JournalProvenance =
  | 'reconstructed-founder-archive'
  | 'founder-record'
  | 'company-record'
  | 'development-record'

export type JournalDraftStatus = 'editorial-review-required' | 'published'

export interface JournalSection {
  id: string
  title?: string
  paragraphs: string[]
}

export interface JournalEntryFull {
  id: string
  slug: string
  entryNumber: string
  title: string
  category: JournalCategory
  archiveDate: string
  publicationDate: string
  author: string
  provenance: JournalProvenance
  /** Optional editorial framing, e.g. "The Idea". Shown as a record label. */
  theme?: string
  /** Small kicker above the title, e.g. "From the Journal" or "Founder Notes". */
  kicker?: string
  summary: string
  sections: JournalSection[]
  footnotes?: { id: string; text: string }[]
  pullQuote?: string
  relatedVentures: string[]
  relatedEntries: string[]
  currentRelevance: string
  lastRevised: string
  draftStatus: JournalDraftStatus
  seoTitle: string
  seoDescription: string
  featuredImageLabel?: string
}

export interface JournalEntryPreview {
  slug: string
  entryNumber: string
  title: string
  category: JournalCategory
  archiveDate: string
  readingTime: string
  provenance: JournalProvenance
}
