import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import { SearchResultList } from '../components/wcg/Search'
import { inquiryFor, relatedSearches, searchSite, searchTypeLabels } from '../search/engine'
import type { SearchType } from '../search/types'

const filters: Array<SearchType | 'all'> = [
  'all', 'service', 'venture', 'journal', 'project', 'collection', 'pricing', 'company', 'resource', 'faq', 'location',
]

export default function SearchPage() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const type = (params.get('type') as SearchType | 'all' | null) ?? 'all'
  const [visible, setVisible] = useState(12)
  const response = useMemo(() => searchSite(query, { type, limit: 80 }), [query, type])
  const counts = useMemo(() => {
    const all = searchSite(query, { limit: 80 })
    const map = new Map<string, number>()
    for (const hit of all.hits) map.set(hit.type, (map.get(hit.type) ?? 0) + 1)
    return map
  }, [query])
  const inquiry = inquiryFor(query)
  const related = relatedSearches(query)
  const shown = response.hits.slice(0, visible)

  const setQuery = (next: string) => {
    const paramsNext = new URLSearchParams(params)
    if (next.trim()) paramsNext.set('q', next.trim())
    else paramsNext.delete('q')
    setParams(paramsNext, { replace: true })
    setVisible(12)
  }

  return (
    <>
      <SeoHead
        title="Search Wilson Collective Group | Services, Ventures & Journal"
        description="Search Wilson Collective Group to discover website development, branding, marketing, independent ventures, journal articles, and business services."
        path="/search"
        titleAsIs
        noIndex
      />
      <div className="wcg-container wcg-section">
        <p className="wcg-meta mb-4">Search</p>
        <h1 className="wcg-display text-balance max-w-3xl">Find a service, a venture, or a record.</h1>
        <form
          className="mt-8 max-w-2xl"
          onSubmit={(event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            setQuery(String(data.get('q') ?? ''))
          }}
        >
          <label htmlFor="site-search" className="wcg-meta block mb-2">Query</label>
          <input
            id="site-search"
            name="q"
            type="search"
            defaultValue={query}
            key={query}
            className="w-full bg-transparent border-b border-mineral text-ink py-3 text-lg focus:outline-none focus:border-ink wcg-focus"
          />
        </form>

        {query.trim() && (
          <>
            <p className="mt-6 wcg-caption text-muted" aria-live="polite">
              {response.hits.length} result{response.hits.length === 1 ? '' : 's'} for “{query}”
              {response.correction ? `. Showing matches for ${response.correction}.` : '.'}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 wcg-caption" role="tablist" aria-label="Result types">
              {filters.filter((item) => item === 'all' || (counts.get(item) ?? 0) > 0).map((item) => {
                const selected = type === item
                const label = item === 'all' ? 'All' : searchTypeLabels[item]
                const count = item === 'all' ? [...counts.values()].reduce((sum, value) => sum + value, 0) : counts.get(item)
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`wcg-focus ${selected ? 'text-ink border-b border-ink' : 'text-muted'}`}
                    onClick={() => {
                      const next = new URLSearchParams(params)
                      if (item === 'all') next.delete('type')
                      else next.set('type', item)
                      setParams(next)
                      setVisible(12)
                    }}
                  >
                    {label}{count ? ` ${count}` : ''}
                  </button>
                )
              })}
            </div>
            {shown.length > 0 ? (
              <div className="mt-8">
                <SearchResultList hits={shown} query={response.correction ?? query} activeIndex={-1} idPrefix="page-search" onPick={(hit) => navigate(hit.url)} />
              </div>
            ) : (
              <div className="mt-10 max-w-xl">
                <p className="wcg-body text-charcoal">
                  No exact match for “{query}”. The pages below are still open, and a project note is the direct way to ask.
                </p>
                <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2 wcg-caption">
                  <Link to="/services" className="wcg-link wcg-focus">Services</Link>
                  <Link to="/ventures" className="wcg-link wcg-focus">Ventures</Link>
                  <Link to="/contact" className="wcg-link wcg-focus">Contact</Link>
                  <Link to="/start-a-project" className="wcg-link wcg-focus">Start a project</Link>
                </nav>
              </div>
            )}
            {shown.length < response.hits.length && (
              <button type="button" className="mt-8 wcg-btn-secondary wcg-focus" onClick={() => setVisible((count) => count + 12)}>
                Show more
              </button>
            )}
            {inquiry && (
              <p className="mt-8">
                <Link to={inquiry.href} className="wcg-link wcg-focus">{inquiry.label}</Link>
              </p>
            )}
            {related.length > 0 && (
              <nav className="mt-8" aria-label="Related searches">
                <p className="wcg-meta mb-3">Related</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 wcg-caption">
                  {related.map((item) => (
                    <li key={item}>
                      <Link to={`/search?q=${encodeURIComponent(item)}`} className="wcg-link wcg-focus">{item}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </>
        )}
      </div>
    </>
  )
}
