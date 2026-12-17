import type { JournalCategory, JournalFilterId, JournalProvenance, JournalEntryFull } from './types'

export const journalIntro = 'Notes from inside the build.'

export const categoryLabels: Record<JournalCategory, string> = {
  essay: 'Founder Notes',
  'process-note': 'Building',
  'research-note': 'Ideas',
  decision: 'Building',
  entertainment: 'Entertainment',
  sports: 'Sports',
  music: 'Music',
  'founder-notes': 'Founder Notes',
}

export const categoryShelfLabels: Record<JournalCategory, string> = {
  essay: 'Founder Notes',
  'process-note': 'Building',
  'research-note': 'Ideas',
  decision: 'Building',
  entertainment: 'Entertainment',
  sports: 'Sports',
  music: 'Music',
  'founder-notes': 'Founder Notes',
}

export const journalFilters: { id: JournalFilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'sports', label: 'Sports' },
  { id: 'music', label: 'Music' },
  { id: 'founder-notes', label: 'Founder Notes' },
  { id: 'building', label: 'Building' },
  { id: 'ideas', label: 'Ideas' },
]

export function entryMatchesFilter(entry: JournalEntryFull, filter: JournalFilterId): boolean {
  if (filter === 'all') return true
  if (filter === 'sports') return entry.category === 'sports'
  if (filter === 'music') return entry.category === 'music' || entry.category === 'entertainment'
  if (filter === 'founder-notes') return entry.category === 'founder-notes' || entry.category === 'essay'
  if (filter === 'building') return entry.category === 'process-note' || entry.category === 'decision'
  if (filter === 'ideas') return entry.category === 'research-note'
  return false
}

export const provenanceLabels: Record<JournalProvenance, string> = {
  'reconstructed-founder-archive': 'Reconstructed Founder Archive',
  'founder-record': 'Founder Record',
  'company-record': 'Company Record',
  'development-record': 'Development Record',
}

export const provenanceDescriptions: Record<JournalProvenance, string | null> = {
  'reconstructed-founder-archive':
    'This entry was written later using early ideas, project notes and remembered decisions from this period.',
  'founder-record': null,
  'company-record': null,
  'development-record': null,
}

export function countWords(entry: { sections: { paragraphs: string[] }[] }): number {
  return entry.sections.reduce(
    (sum, s) => sum + s.paragraphs.join(' ').split(/\s+/).filter(Boolean).length,
    0,
  )
}

export function readingTime(entry: { sections: { paragraphs: string[] }[] }): string {
  const words = countWords(entry)
  const minutes = Math.max(1, Math.round(words / 200))
  return `${minutes} min`
}

export function formatJournalDate(iso: string): string {
  const date = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}
