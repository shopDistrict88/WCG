import type { ArchiveRecord, ArchiveCategory } from './types'
import { archiveRecords } from './records'

export const archiveEntries = archiveRecords.sort((a, b) =>
  a.archiveDate.localeCompare(b.archiveDate)
)

export function getArchiveRecord(slug: string): ArchiveRecord | undefined {
  return archiveRecords.find((r) => r.slug === slug)
}

export function getArchiveByCategory(category: ArchiveCategory): ArchiveRecord[] {
  return archiveRecords.filter((r) => r.category === category)
}

export function getAdjacentArchiveRecords(slug: string): {
  prev: ArchiveRecord | null
  next: ArchiveRecord | null
} {
  const idx = archiveEntries.findIndex((r) => r.slug === slug)
  if (idx === -1) return { prev: null, next: null }
  return {
    prev: idx > 0 ? archiveEntries[idx - 1] : null,
    next: idx < archiveEntries.length - 1 ? archiveEntries[idx + 1] : null,
  }
}

export {
  archiveIntro,
  categoryLabels,
  categoryShelfLabels,
  statusLabels,
} from './meta'

export type { ArchiveRecord, ArchiveCategory, ArchiveStatus } from './types'
