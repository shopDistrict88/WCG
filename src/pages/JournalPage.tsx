import { useMemo, useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import {
  JournalEntryCard,
  JournalArticleHeader,
  JournalArticleBody,
  JournalArticleNav,
} from '../components/wcg/JournalComponents'
import { getCorePageSeo } from '../seo/pages'
import { journalArticleSchema, journalCollectionSchema } from '../seo/structured-data'
import Breadcrumbs from '../components/wcg/Breadcrumbs'
import {
  getJournalEntry,
  getAdjacentEntries,
  getJournalIndex,
  journalIntro,
  journalFilters,
  entryMatchesFilter,
  journalEntries,
} from '../content/journal'
import type { JournalFilterId } from '../content/journal'

export default function JournalPage() {
  const seo = getCorePageSeo('journal')
  const [filter, setFilter] = useState<JournalFilterId>('all')

  const filtered = useMemo(() => getJournalIndex(filter), [filter])

  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={journalCollectionSchema()}
      />

      <div className="wcg-container wcg-section">
        <header className="mb-14 md:mb-20">
          <p className="wcg-meta mb-4">WCG Journal</p>
          <h1 className="wcg-display">Journal</h1>
          <p className="mt-6 font-display text-xl md:text-2xl text-charcoal max-w-2xl">
            {journalIntro}
          </p>
        </header>

        <div
          className="flex flex-wrap gap-x-1 gap-y-2 mb-4 border-b border-mineral"
          role="tablist"
          aria-label="Filter journal entries"
        >
          {journalFilters.map((item) => {
            const count =
              item.id === 'all'
                ? journalEntries.length
                : journalEntries.filter((entry) => entryMatchesFilter(entry, item.id)).length
            const selected = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(item.id)}
                className={`px-3 py-3 text-caption tracking-wide wcg-focus border-b-2 -mb-px ${
                  selected
                    ? 'border-ink text-ink'
                    : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span className="text-muted-light font-mono ml-2">{count}</span>
              </button>
            )
          })}
        </div>

        <div>
          {filtered.length === 0 ? (
            <p className="wcg-body text-muted py-16">Nothing in this shelf yet.</p>
          ) : (
            filtered.map((entry) => <JournalEntryCard key={entry.id} entry={entry} />)
          )}
        </div>
      </div>
    </>
  )
}

export function JournalArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const entry = slug ? getJournalEntry(slug) : undefined

  if (!entry) {
    return <Navigate to="/journal" replace />
  }

  const { prev, next } = getAdjacentEntries(entry.slug)
  const related = entry.relatedEntries
    .map((s) => getJournalEntry(s))
    .filter((e): e is NonNullable<typeof e> => Boolean(e))

  return (
    <>
      <SeoHead
        title={entry.seoTitle}
        description={entry.seoDescription}
        path={`/journal/${entry.slug}`}
        type="article"
        titleAsIs
        publishedTime={entry.publicationDate}
        modifiedTime={entry.lastRevised}
        author={entry.author}
        jsonLd={journalArticleSchema(entry)}
      />

      <article className="wcg-container wcg-section journal-article print:py-8">
        <Breadcrumbs
          className="print:hidden"
          items={[
            { label: 'Home', href: '/home' },
            { label: 'Journal', href: '/journal' },
            { label: entry.title },
          ]}
        />

        <JournalArticleHeader entry={entry} />

        <JournalArticleBody entry={entry} />
        <JournalArticleNav prev={prev} next={next} related={related} />

        <p className="mt-16">
          <Link to="/journal" className="wcg-link text-small wcg-focus">
            All journal entries
          </Link>
        </p>
      </article>
    </>
  )
}
