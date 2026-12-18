import { journalEntries } from './journal'
import type { JournalEntryFull } from './journal/types'
import type { Venture } from './types'
import { ventures } from './ventures'

function collectStrings(value: unknown, out: string[]) {
  if (typeof value === 'string') {
    out.push(value)
    return
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out)
    return
  }
  if (value && typeof value === 'object') {
    for (const item of Object.values(value)) collectStrings(item, out)
  }
}

export function matchesQuery(haystack: string, query: string): boolean {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return true
  const text = haystack.toLowerCase()
  return words.every((word) => text.includes(word))
}

function haystack(value: unknown): string {
  const parts: string[] = []
  collectStrings(value, parts)
  return parts.join(' ')
}

export function searchVentures(query: string, source: Venture[] = ventures): Venture[] {
  const q = query.trim()
  if (!q) return source
  return source.filter((venture) => matchesQuery(haystack(venture), q))
}

export function searchJournal(query: string, source: JournalEntryFull[] = journalEntries): JournalEntryFull[] {
  const q = query.trim()
  if (!q) return source
  return source.filter((entry) => matchesQuery(haystack(entry), q))
}
