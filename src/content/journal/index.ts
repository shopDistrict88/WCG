import type { JournalEntryFull, JournalCategory, JournalFilterId } from './types'
import { essayEntries } from './essays'
import { processNoteEntries } from './process-notes'
import { researchNoteEntries } from './research-notes'
import { decisionEntries } from './decisions'
import { entertainmentEntries } from './entertainment'
import { sportsEntries } from './sports'
import { musicEntries } from './music'
import { founderNoteEntries } from './founder-notes'
import { bithxrJournalEntries } from './bithxr'
import { divergentJournalEntries } from './divergent'
import { portfolioJournalEntries } from './portfolio'
import { portfolioJournalEntriesB } from './portfolio-b'
import { portfolioJournalEntriesC } from './portfolio-c'
import { deepen } from './portfolio-depth'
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
  ...bithxrJournalEntries,
  ...divergentJournalEntries,
  ...deepen(portfolioJournalEntries),
  ...deepen(portfolioJournalEntriesB),
  ...deepen(portfolioJournalEntriesC),
].sort((a, b) => a.archiveDate.localeCompare(b.archiveDate) || a.entryNumber.localeCompare(b.entryNumber))

function orderSeriesRuns(entries: JournalEntryFull[]): JournalEntryFull[] {
  const ordered: JournalEntryFull[] = []
  let index = 0
  while (index < entries.length) {
    const seriesName = entries[index].series?.name
    if (!seriesName) {
      ordered.push(entries[index])
      index += 1
      continue
    }
    let end = index + 1
    while (end < entries.length && entries[end].series?.name === seriesName) end += 1
    const run = entries
      .slice(index, end)
      .sort((a, b) => (a.series?.number ?? '').localeCompare(b.series?.number ?? ''))
    ordered.push(...run)
    index = end
  }
  return ordered
}

export function getJournalIndex(filter: JournalFilterId = 'all'): JournalEntryFull[] {
  const filtered = journalEntries.filter((entry) => entryMatchesFilter(entry, filter))
  return orderSeriesRuns([...filtered].reverse())
}

export function getJournalEntry(slug: string): JournalEntryFull | undefined {
  return journalEntries.find((e) => e.slug === slug)
}

export function getJournalByCategory(category: JournalCategory): JournalEntryFull[] {
  return journalEntries.filter((e) => e.category === category)
}

export function getSeriesEntries(name: string): JournalEntryFull[] {
  return journalEntries
    .filter((entry) => entry.series?.name === name)
    .sort((a, b) => (a.series?.number ?? '').localeCompare(b.series?.number ?? ''))
}

export function getJournalForVenture(slug: string): JournalEntryFull[] {
  return journalEntries
    .filter((entry) => entry.relatedVentures.includes(slug))
    .sort((a, b) => (a.series?.number ?? a.entryNumber).localeCompare(b.series?.number ?? b.entryNumber))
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
