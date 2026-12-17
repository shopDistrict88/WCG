import { Link } from 'react-router-dom'
import { entertainmentJournalRefs } from '../../../content/entertainment'
import { getJournalEntry, readingTime } from '../../../content/journal'

/**
 * Resolves the Entertainment journal codes against the journal itself, so a
 * retitled or removed entry cannot leave a dead link behind.
 */
export function EntertainmentJournalStrip() {
  const entries = entertainmentJournalRefs
    .map((ref) => {
      const entry = getJournalEntry(ref.slug)
      return entry ? { code: ref.code, entry } : null
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)

  if (entries.length === 0) return null

  return (
    <div>
      <div className="space-y-0">
        {entries.map(({ code, entry }) => (
          <Link
            key={entry.slug}
            to={`/journal/${entry.slug}`}
            className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-6 border-t border-mineral items-baseline transition-colors hover:bg-paper-warm no-underline wcg-focus"
          >
            <span className="md:col-span-2 wcg-meta">{code}</span>
            <span className="md:col-span-7 font-display text-lg md:text-xl text-ink">
              {entry.title}
            </span>
            <span className="md:col-span-2 wcg-caption font-mono text-muted">
              {readingTime(entry)}
            </span>
            <span className="md:col-span-1 wcg-caption text-accent md:text-right">Read →</span>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <Link to="/journal" className="wcg-btn-secondary wcg-focus">
          View All Journal
        </Link>
      </div>
    </div>
  )
}
