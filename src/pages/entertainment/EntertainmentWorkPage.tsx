import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import {
  EntertainmentCTA,
  EntertainmentFooterBar,
  EntertainmentStatusBadge,
  EntertainmentSubNav,
  SectionHeading,
} from '../../components/wcg/entertainment'
import { getCorePageSeo } from '../../seo/pages'
import type { EntertainmentArchiveCategory } from '../../content/entertainment/types'
import {
  entertainmentArchiveCategoryLabels,
  entertainmentArchiveEmptyState,
  entertainmentArchiveRecords,
  entertainmentCurrentWork,
  entertainmentMeta,
} from '../../content/entertainment'

const seo = getCorePageSeo('entertainmentWork')

const CATEGORIES = Object.keys(
  entertainmentArchiveCategoryLabels
) as EntertainmentArchiveCategory[]

export default function EntertainmentWorkPage() {
  const [category, setCategory] = useState<EntertainmentArchiveCategory | 'all'>('all')

  const records = useMemo(() => {
    if (category === 'all') return entertainmentArchiveRecords
    return entertainmentArchiveRecords.filter((record) => record.category === category)
  }, [category])

  const countFor = (value: EntertainmentArchiveCategory) =>
    entertainmentArchiveRecords.filter((record) => record.category === value).length

  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'WCG Entertainment', href: '/entertainment' },
            { label: 'Work' },
          ]}
        />

        <EntertainmentSubNav current="/entertainment/work" />

        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>{entertainmentMeta.name}</RecordLabel>
            <RecordLabel>Work Record</RecordLabel>
          </div>

          <p className="wcg-meta mb-4">WCG-ENT / 004</p>
          <h1 className="wcg-display text-balance max-w-4xl">{seo.h1}</h1>
          <p className="mt-8 wcg-body text-muted max-w-2xl">
            Finished entertainment work is filed here and in the main WCG Archive. Work in progress
            appears below it, labelled as such.
          </p>
        </header>

        {/* ----------------------------------------------------- The archive */}
        <section className="mb-16" aria-labelledby="record-heading">
          <SectionHeading
            titleId="record-heading"
            label="Archive"
            title="Completed work"
            body="Records are added once a project is finished and the people involved have agreed to publish it."
            className="mb-8"
          />

          <div className="flex flex-wrap items-center gap-3 mb-10">
            <label htmlFor="ent-archive-filter" className="wcg-meta">
              Category
            </label>
            <select
              id="ent-archive-filter"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as EntertainmentArchiveCategory | 'all')
              }
              className="bg-paper border border-mineral px-3 py-2 text-caption wcg-focus"
            >
              <option value="all">All ({entertainmentArchiveRecords.length})</option>
              {CATEGORIES.map((value) => (
                <option key={value} value={value}>
                  {entertainmentArchiveCategoryLabels[value]} ({countFor(value)})
                </option>
              ))}
            </select>
          </div>

          {records.length === 0 ? (
            <div className="border border-mineral bg-paper-warm p-8 md:p-16 text-center">
              <p className="wcg-meta mb-6">
                {category === 'all'
                  ? 'Empty Register'
                  : `No ${entertainmentArchiveCategoryLabels[category]} Records`}
              </p>
              <p className="wcg-title text-balance max-w-2xl mx-auto">
                {entertainmentArchiveEmptyState.headline}
              </p>
              <p className="mt-6 wcg-body text-muted max-w-xl mx-auto">
                {entertainmentArchiveEmptyState.body}
              </p>
              <p className="mt-8 wcg-caption text-muted">
                {entertainmentArchiveEmptyState.note}{' '}
                <Link to="/archive" className="wcg-link wcg-focus">
                  View the WCG Archive
                </Link>
              </p>
            </div>
          ) : (
            <div className="space-y-0">
              {records.map((record) => (
                <article
                  key={record.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-7 border-t border-mineral"
                >
                  <span className="md:col-span-2 wcg-meta">{record.recordNumber}</span>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-lg text-ink">{record.title}</h3>
                    <p className="mt-2 wcg-meta">
                      {entertainmentArchiveCategoryLabels[record.category]} · {record.period}
                    </p>
                  </div>
                  <div className="md:col-span-5">
                    <p className="wcg-body text-muted text-sm">{record.summary}</p>
                    {record.archiveSlug && (
                      <Link
                        to={`/archive/${record.archiveSlug}`}
                        className="mt-2 inline-block wcg-link text-small wcg-focus"
                      >
                        Full record →
                      </Link>
                    )}
                  </div>
                  <div className="md:col-span-1 md:text-right">
                    <EntertainmentStatusBadge status={record.status} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <Rule className="my-4" />

        {/* -------------------------------------------------- In progress now */}
        <section className="wcg-section-tight" aria-labelledby="progress-heading">
          <SectionHeading
            titleId="progress-heading"
            label="In Progress"
            title="What is being built right now"
            body="Not finished, so not in the archive. Listed here so the record is complete."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {entertainmentCurrentWork.map((item) => (
              <div key={item.id} className="border border-mineral p-6 md:p-8 bg-paper">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <span className="wcg-meta">{item.code}</span>
                  <EntertainmentStatusBadge status={item.status} />
                </div>
                <h3 className="font-display text-xl text-ink">{item.name}</h3>
                <p className="mt-3 wcg-body text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
                {item.href && (
                  <Link
                    to={item.href}
                    className="mt-5 inline-block wcg-link text-small wcg-focus"
                  >
                    Read more →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        <Rule className="my-12" />

        <EntertainmentCTA
          title="The archive is just beginning."
          body="The first artist development projects are underway. When they are finished, they will be documented here in full."
          primaryHref="/entertainment/artists"
          primaryLabel="Artist Development"
          secondaryHref="/archive"
          secondaryLabel="WCG Archive"
          tertiaryHref="/journal"
          tertiaryLabel="Read the Journal →"
        />

        <EntertainmentFooterBar />
      </div>
    </>
  )
}
