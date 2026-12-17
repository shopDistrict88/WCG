import { Link } from 'react-router-dom'
import type { ArchiveRecord, ArchiveCategory } from '../../content/archive/types'
import {
  categoryLabels,
  statusLabels,
} from '../../content/archive/meta'
import { getJournalEntry } from '../../content/journal'
import { RecordLabel } from './ArchiveComponents'

interface ArchiveIndexRowProps {
  record: ArchiveRecord
}

export function ArchiveIndexRow({ record }: ArchiveIndexRowProps) {
  return (
    <Link
      to={`/archive/${record.slug}`}
      className="wcg-index-row group wcg-focus block no-underline text-inherit"
    >
      <div className="md:col-span-1 font-mono text-caption text-muted">{record.recordNumber}</div>
      <div className="md:col-span-4">
        <span className="font-display text-ink group-hover:text-accent transition-colors">
          {record.title}
        </span>
      </div>
      <div className="md:col-span-2 hidden md:block wcg-caption">
        {categoryLabels[record.category]}
      </div>
      <div className="md:col-span-2 hidden lg:block wcg-caption font-mono">
        {record.period}
      </div>
      <div className="md:col-span-2 wcg-caption text-muted">{statusLabels[record.status]}</div>
      <div className="md:col-span-1 hidden xl:block wcg-caption text-muted-light truncate">
        {record.archiveDate.slice(0, 4)}
      </div>
    </Link>
  )
}

interface ArchiveShelfProps {
  category: ArchiveCategory
  label: string
  records: ArchiveRecord[]
}

export function ArchiveShelf({ label, records }: ArchiveShelfProps) {
  if (records.length === 0) return null
  return (
    <section className="border-t border-mineral pt-10 mt-10">
      <h2 className="wcg-heading mb-6">{label}</h2>
      <div className="hidden md:grid md:grid-cols-12 gap-4 pb-2 border-b border-mineral wcg-meta mb-0">
        <div className="col-span-1">No.</div>
        <div className="col-span-4">Title</div>
        <div className="col-span-2">Type</div>
        <div className="col-span-2">Period</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-1">Year</div>
      </div>
      {records.map((record) => (
        <ArchiveIndexRow key={record.id} record={record} />
      ))}
    </section>
  )
}

interface ArchiveRecordHeaderProps {
  record: ArchiveRecord
}

export function ArchiveRecordHeader({ record }: ArchiveRecordHeaderProps) {
  return (
    <header className="wcg-record-header">
      <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4">
        <RecordLabel>{record.recordNumber}</RecordLabel>
        <RecordLabel>{categoryLabels[record.category]}</RecordLabel>
        <RecordLabel>{statusLabels[record.status]}</RecordLabel>
      </div>

      <h1 className="wcg-title text-balance">{record.title}</h1>
      <p className="mt-4 wcg-body text-muted max-w-2xl">{record.summary}</p>

      <dl className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 wcg-caption font-mono">
        <div>
          <dt className="wcg-meta mb-1">Period</dt>
          <dd>{record.period}</dd>
        </div>
        <div>
          <dt className="wcg-meta mb-1">Archived</dt>
          <dd>{record.archiveDate}</dd>
        </div>
        <div>
          <dt className="wcg-meta mb-1">Revised</dt>
          <dd>{record.lastRevised}</dd>
        </div>
        {record.supersededBy && (
          <div className="sm:col-span-2 lg:col-span-3">
            <dt className="wcg-meta mb-1">Superseded By</dt>
            <dd className="font-sans normal-case">{record.supersededBy}</dd>
          </div>
        )}
      </dl>

      {record.relatedVentures && record.relatedVentures.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {record.relatedVentures.map((slug) => (
            <Link
              key={slug}
              to={`/ventures/${slug}`}
              className="wcg-caption border border-mineral px-2 py-0.5 hover:border-accent wcg-focus capitalize"
            >
              {slug.replace(/-/g, ' ')}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}

interface ArchiveRecordBodyProps {
  record: ArchiveRecord
}

export function ArchiveRecordBody({ record }: ArchiveRecordBodyProps) {
  return (
    <div className="archive-record-body">
      {record.sections.map((section) => (
        <section key={section.id} id={section.id} className="mb-10">
          <h2 className="wcg-heading text-xl mb-4">{section.title}</h2>
          <div className="wcg-reading space-y-4">
            {section.paragraphs.map((para, i) => (
              <p key={i} className="wcg-body text-charcoal">
                {para}
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

interface ArchiveRecordNavProps {
  prev: ArchiveRecord | null
  next: ArchiveRecord | null
  relatedJournal?: string[]
}

export function ArchiveRecordNav({ prev, next, relatedJournal }: ArchiveRecordNavProps) {
  return (
    <nav className="border-t border-mineral pt-10 mt-12 space-y-8" aria-label="Archive navigation">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {prev ? (
          <Link
            to={`/archive/${prev.slug}`}
            className="block border border-mineral p-4 hover:border-accent wcg-focus"
          >
            <span className="wcg-meta">Previous</span>
            <p className="mt-2 font-display text-sm text-ink">{prev.title}</p>
          </Link>
        ) : (
          <div />
        )}
        {next && (
          <Link
            to={`/archive/${next.slug}`}
            className="block border border-mineral p-4 hover:border-accent wcg-focus sm:text-right"
          >
            <span className="wcg-meta">Next</span>
            <p className="mt-2 font-display text-sm text-ink">{next.title}</p>
          </Link>
        )}
      </div>

      {relatedJournal && relatedJournal.length > 0 && (
        <div>
          <h3 className="wcg-meta mb-4">Related Journal Entries</h3>
          <ul className="space-y-2">
            {relatedJournal.map((slug) => {
              const entry = getJournalEntry(slug)
              return (
                <li key={slug}>
                  <Link to={`/journal/${slug}`} className="wcg-link text-small wcg-focus">
                    {entry ? `${entry.entryNumber}: ${entry.title}` : slug.replace(/-/g, ' ')}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </nav>
  )
}
