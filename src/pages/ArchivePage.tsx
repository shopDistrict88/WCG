import { useMemo, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import { PageHeader, Rule } from '../components/wcg/ArchiveComponents'
import {
  ArchiveIndexRow,
  ArchiveShelf,
  ArchiveRecordHeader,
  ArchiveRecordBody,
  ArchiveRecordNav,
} from '../components/wcg/ArchiveRecordComponents'
import {
  archiveEntries,
  getArchiveRecord,
  getArchiveByCategory,
  getAdjacentArchiveRecords,
  archiveIntro,
  categoryShelfLabels,
} from '../content/archive'
import type { ArchiveCategory } from '../content/archive'
import { siteMeta } from '../content/site'
import { getCorePageSeo } from '../seo/pages'
import { archiveRecordSchema, archiveCollectionSchema } from '../seo/structured-data'
import Breadcrumbs from '../components/wcg/Breadcrumbs'

type ArchiveView = 'register' | 'shelves'

export default function ArchivePage() {
  const seo = getCorePageSeo('archive')
  const [view, setView] = useState<ArchiveView>('register')
  const [categoryFilter, setCategoryFilter] = useState<ArchiveCategory | 'all'>('all')

  const filtered = useMemo(() => {
    if (categoryFilter === 'all') return archiveEntries
    return archiveEntries.filter((r) => r.category === categoryFilter)
  }, [categoryFilter])

  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={archiveCollectionSchema()}
      />

      <div className="wcg-container wcg-section">
        <PageHeader
          metadata={['Historical Record', siteMeta.documentEdition]}
          title={seo.h1}
          subtitle={archiveIntro}
          recordId="AR-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <div className="flex flex-wrap gap-0 border border-mineral mb-8" role="tablist">
          {([
            ['register', 'Full Register'],
            ['shelves', 'By Category'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              role="tab"
              aria-selected={view === id}
              onClick={() => setView(id)}
              className={`px-4 py-2.5 text-caption tracking-wide wcg-focus ${
                view === id ? 'bg-ink text-paper' : 'bg-paper text-muted hover:bg-paper-warm'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as ArchiveCategory | 'all')}
            className="bg-paper border border-mineral px-3 py-2 text-caption wcg-focus"
            aria-label="Filter by category"
          >
            <option value="all">All categories ({archiveEntries.length})</option>
            {(Object.keys(categoryShelfLabels) as ArchiveCategory[]).map((cat) => (
              <option key={cat} value={cat}>
                {categoryShelfLabels[cat]} ({getArchiveByCategory(cat).length})
              </option>
            ))}
          </select>
          <span className="wcg-caption font-mono text-muted self-center">
            {filtered.length} records
          </span>
        </div>

        {view === 'register' && (
          <>
            <div className="hidden md:grid md:grid-cols-12 gap-4 pb-2 border-b border-mineral wcg-meta sticky top-12 md:top-14 bg-paper z-10 py-2">
              <div className="col-span-1">No.</div>
              <div className="col-span-4">Title</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2">Period</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-1">Year</div>
            </div>
            {filtered.map((record) => (
              <ArchiveIndexRow key={record.id} record={record} />
            ))}
          </>
        )}

        {view === 'shelves' && (
          <div>
            {(Object.keys(categoryShelfLabels) as ArchiveCategory[]).map((cat) => {
              const shelfRecords =
                categoryFilter === 'all' || categoryFilter === cat
                  ? getArchiveByCategory(cat)
                  : []
              return (
                <ArchiveShelf
                  key={cat}
                  category={cat}
                  label={categoryShelfLabels[cat]}
                  records={shelfRecords}
                />
              )
            })}
          </div>
        )}

        <Rule className="my-12" />

        <p className="wcg-caption text-muted max-w-2xl">
          Archived records document what changed and why: not to perform transparency, but to
          preserve context for future decisions. For ongoing company writing, see the{' '}
          <Link to="/journal" className="wcg-link wcg-focus">
            Journal
          </Link>
          .
        </p>
      </div>
    </>
  )
}

export function ArchiveRecordPage() {
  const { slug } = useParams<{ slug: string }>()
  const record = slug ? getArchiveRecord(slug) : undefined

  if (!record) {
    return <Navigate to="/archive" replace />
  }

  const { prev, next } = getAdjacentArchiveRecords(record.slug)

  return (
    <>
      <SeoHead
        title={`${record.title} | WCG Historical Record`}
        description={record.summary}
        path={`/archive/${record.slug}`}
        type="article"
        titleAsIs
        jsonLd={archiveRecordSchema(record)}
      />

      <article className="wcg-container wcg-section archive-record print:py-8">
        <Breadcrumbs
          className="print:hidden"
          items={[
            { label: 'Home', href: '/home' },
            { label: 'Archive', href: '/archive' },
            { label: record.title },
          ]}
        />

        <p className="wcg-caption text-muted border border-mineral p-4 mb-8 max-w-2xl">
          Historical record: describes a previous direction or concept and may not represent current WCG plans.
        </p>

        <ArchiveRecordHeader record={record} />

        <ArchiveRecordBody record={record} />
        <ArchiveRecordNav
          prev={prev}
          next={next}
          relatedJournal={record.relatedJournal}
        />
      </article>
    </>
  )
}
