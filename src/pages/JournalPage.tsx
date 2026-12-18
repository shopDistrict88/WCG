import { useMemo } from 'react'
import { useParams, Navigate, Link, useSearchParams } from 'react-router-dom'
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
import { searchJournal, searchVentures } from '../content/search'

function isJournalFilter(value: string | null): value is JournalFilterId {
  return journalFilters.some((item) => item.id === value)
}

export default function JournalPage() {
  const seo = getCorePageSeo('journal')
  const [searchParams, setSearchParams] = useSearchParams()
  const shelf = searchParams.get('shelf')
  const filter: JournalFilterId = isJournalFilter(shelf) ? shelf : 'all'
  const query = searchParams.get('q') ?? ''
  const venture = searchParams.get('venture') ?? ''

  const filtered = useMemo(() => {
    const indexed = getJournalIndex(filter).filter(
      (entry) => !venture || entry.relatedVentures.includes(venture),
    )
    return query.trim() ? searchJournal(query, indexed) : indexed
  }, [filter, query, venture])

  const ventureMatches = useMemo(
    () => (query.trim() ? searchVentures(query) : []),
    [query],
  )

  const setFilter = (id: JournalFilterId) => {
    const next = new URLSearchParams(searchParams)
    if (id === 'all') next.delete('shelf')
    else next.set('shelf', id)
    setSearchParams(next, { replace: true })
  }

  const setQuery = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value.trim()) next.set('q', value)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }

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
          <h1 className="wcg-display">{seo.h1}</h1>
          <p className="mt-6 font-display text-xl md:text-2xl text-charcoal max-w-2xl">
            {journalIntro}
          </p>
        </header>

        <div className="mb-8 max-w-xl">
          <label htmlFor="journal-search" className="wcg-meta block mb-2">
            Search
          </label>
          <input
            id="journal-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Title, venture, or phrase"
            className="w-full bg-paper border border-mineral px-3 py-2 text-small text-charcoal wcg-focus"
          />
        </div>

        {venture && (
          <p className="mb-6 wcg-caption text-muted">
            Showing entries linked to <span className="text-charcoal">{venture}</span>.{' '}
            <button
              type="button"
              className="wcg-link wcg-focus"
              onClick={() => {
                const next = new URLSearchParams(searchParams)
                next.delete('venture')
                setSearchParams(next, { replace: true })
              }}
            >
              Clear
            </button>
          </p>
        )}

        {ventureMatches.length > 0 && (
          <section className="mb-10 border-b border-mineral pb-6" aria-label="Venture results">
            <h2 className="wcg-meta mb-4">Ventures</h2>
            <ul className="space-y-3">
              {ventureMatches.map((venture) => (
                <li key={venture.id}>
                  <Link to={`/ventures/${venture.slug}`} className="group block no-underline wcg-focus">
                    <span className="font-display text-xl text-ink group-hover:text-accent">{venture.name}</span>
                    <span className="mt-1 block wcg-caption text-muted">{venture.shortDescription}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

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
