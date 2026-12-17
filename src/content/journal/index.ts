import type { JournalEntryFull, JournalCategory, JournalFilterId } from './types'
import { essayEntries } from './essays'
import { processNoteEntries } from './process-notes'
import { researchNoteEntries } from './research-notes'
import { decisionEntries } from './decisions'
import { entertainmentEntries } from './entertainment'
import { sportsEntries } from './sports'
import { musicEntries } from './music'
import { founderNoteEntries } from './founder-notes'
import { readingTime, entryMatchesFilter } from './meta'

export const journalEntries: JournalEntryFull[] = [
  ...essayEntries,
  ...processNoteEntries,
  ...researchNoteEntries,
  ...decisionEntries,
  ...entertainmentEntries,
  ...sportsEntries,
  ...musicEntries,
  ...founderNoteEntries,
].sort((a, b) => a.archiveDate.localeCompare(b.archiveDate))

export function getJournalIndex(filter: JournalFilterId = 'all'): JournalEntryFull[] {
  const filtered = journalEntries.filter((entry) => entryMatchesFilter(entry, filter))
  return [...filtered].reverse()
}

export function getJournalEntry(slug: string): JournalEntryFull | undefined {
  return journalEntries.find((e) => e.slug === slug)
}

export function getJournalByCategory(category: JournalCategory): JournalEntryFull[] {
  return journalEntries.filter((e) => e.category === category)
}

export function getJournalTimeline(): { year: string; entries: JournalEntryFull[] }[] {
  const byYear = new Map<string, JournalEntryFull[]>()
  for (const entry of journalEntries) {
    const year = entry.archiveDate.slice(0, 4)
    if (!byYear.has(year)) byYear.set(year, [])
    byYear.get(year)!.push(entry)
  }
  return [...byYear.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([year, entries]) => ({ year, entries }))
}

export function getAdjacentEntries(slug: string): {
  prev: JournalEntryFull | null
  next: JournalEntryFull | null
} {
  const idx = journalEntries.findIndex((e) => e.slug === slug)
  if (idx === -1) return { prev: null, next: null }
  return {
    prev: idx > 0 ? journalEntries[idx - 1] : null,
    next: idx < journalEntries.length - 1 ? journalEntries[idx + 1] : null,
  }
}

export function getJournalPreview(entry: JournalEntryFull) {
  return {
    slug: entry.slug,
    entryNumber: entry.entryNumber,
    title: entry.title,
    category: entry.category,
    archiveDate: entry.archiveDate,
    readingTime: readingTime(entry),
    provenance: entry.provenance,
  }
}

export {
  readingTime,
  categoryLabels,
  categoryShelfLabels,
  provenanceLabels,
  provenanceDescriptions,
  journalIntro,
  journalFilters,
  entryMatchesFilter,
  formatJournalDate,
  countWords,
} from './meta'
export type { JournalEntryFull, JournalCategory, JournalProvenance, JournalFilterId } from './types'
