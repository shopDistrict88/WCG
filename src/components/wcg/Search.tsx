import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { inquiryFor, searchSite, searchTypeLabels } from '../../search/engine'
import type { SearchHit, SearchType } from '../../search/types'
import { trackEvent } from '../../seo/analytics'
import { SearchContext, useSearch } from './search-context'

const RECENT_KEY = 'wcg-search-recent'

const suggested = [
  { label: 'Build a website', query: 'website' },
  { label: 'Start a clothing brand', query: 'clothing brand' },
  { label: 'Develop a business', query: 'start a business' },
  { label: 'Artist services', query: 'independent artist' },
  { label: 'Build an app', query: 'app' },
  { label: 'Pricing', query: 'pricing' },
]

const quickLinks = [
  { href: '/services', label: 'Services' },
  { href: '/ventures', label: 'Ventures' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/journal', label: 'Journal' },
  { href: '/start-a-project', label: 'Start a project' },
  { href: '/contact', label: 'Contact' },
]

function readRecent(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string').slice(0, 6) : []
  } catch {
    return []
  }
}

function writeRecent(query: string) {
  const next = [query, ...readRecent().filter((item) => item !== query)].slice(0, 6)
  localStorage.setItem(RECENT_KEY, JSON.stringify(next))
}

function Highlight({ text, query }: { text: string; query: string }) {
  const terms = query.toLowerCase().split(/\s+/).filter((term) => term.length > 2)
  if (terms.length === 0) return <>{text}</>
  const pattern = new RegExp(`(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig')
  const parts = text.split(pattern)
  return (
    <>
      {parts.map((part, index) =>
        terms.some((term) => part.toLowerCase() === term) ? (
          <mark key={`${part}-${index}`} className="wcg-search-mark">{part}</mark>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </>
  )
}

export function SearchResultList({
  hits,
  query,
  activeIndex,
  onPick,
  idPrefix,
}: {
  hits: SearchHit[]
  query: string
  activeIndex: number
  onPick: (hit: SearchHit) => void
  idPrefix: string
}) {
  const groups = new Map<SearchType, SearchHit[]>()
  for (const hit of hits) {
    const list = groups.get(hit.type) ?? []
    list.push(hit)
    groups.set(hit.type, list)
  }
  let index = 0
  return (
    <div className="wcg-search-groups">
      {[...groups.entries()].map(([type, items]) => (
        <section key={type} aria-label={searchTypeLabels[type]}>
          <h2 className="wcg-meta">{searchTypeLabels[type]}</h2>
          <ul role="listbox" aria-label={searchTypeLabels[type]}>
            {items.map((hit) => {
              const current = index
              const optionId = `${idPrefix}-${current}`
              index += 1
              return (
                <li key={hit.id}>
                  <button
                    id={optionId}
                    type="button"
                    role="option"
                    aria-selected={current === activeIndex}
                    className={`wcg-search-hit wcg-focus ${current === activeIndex ? 'is-active' : ''}`}
                    onClick={() => onPick(hit)}
                  >
                    <span className="wcg-search-hit-title">
                      <Highlight text={hit.title} query={query} />
                    </span>
                    <span className="wcg-search-hit-copy">
                      <Highlight text={hit.excerpt} query={query} />
                    </span>
                    {hit.status && <span className="wcg-meta">{hit.status}</span>}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [recent, setRecent] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const listId = useId()

  const response = useMemo(() => searchSite(query, { limit: 12 }), [query])
  const inquiry = inquiryFor(query)
  const shortcut = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'

  const close = () => {
    setOpen(false)
    setQuery('')
    setActive(0)
    triggerRef.current?.focus()
  }

  const openSearch = (trigger?: HTMLElement | null) => {
    triggerRef.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    setRecent(readRecent())
    setOpen(true)
    trackEvent('search_opened')
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target
      const editing = target instanceof HTMLElement && (
        target.isContentEditable ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT'
      )
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !editing) {
        event.preventDefault()
        if (open) close()
        else openSearch(document.activeElement instanceof HTMLElement ? document.activeElement : null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const go = (url: string, label: string) => {
    if (query.trim()) {
      writeRecent(query.trim())
      trackEvent('search_result_clicked', { results: response.hits.length })
    }
    trackEvent('search_quick_action_selected', { destination: label })
    close()
    navigate(url)
  }

  const onInputKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((current) => Math.min(current + 1, Math.max(response.hits.length - 1, 0)))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((current) => Math.max(current - 1, 0))
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      const selected = response.hits[active]
      if (selected && query.trim()) go(selected.url, selected.title)
      else if (query.trim()) {
        writeRecent(query.trim())
        trackEvent('search_submitted', { results: response.hits.length })
        if (response.hits.length === 0) trackEvent('search_no_results')
        const next = query.trim()
        close()
        navigate(`/search?q=${encodeURIComponent(next)}`)
      }
    }
  }

  return (
    <SearchContext.Provider value={{ openSearch, closeSearch: close }}>
      {children}
      {open && (
        <div className="wcg-search" role="presentation">
          <button type="button" className="wcg-search-backdrop" aria-label="Close search" onClick={close} />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="wcg-search-panel"
          >
            <h2 id={titleId} className="sr-only">Search Wilson Collective Group</h2>
            <div className="wcg-search-bar">
              <SearchIcon />
              <input
                ref={inputRef}
                role="combobox"
                aria-expanded={response.hits.length > 0}
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={response.hits[active] ? `${listId}-${active}` : undefined}
                className="wcg-search-input"
                placeholder="Search services, ventures, journal"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActive(0)
                }}
                onKeyDown={onInputKey}
              />
              <span className="wcg-search-hint">{shortcut}</span>
              <button type="button" className="wcg-search-close wcg-focus" onClick={close}>
                Close
              </button>
            </div>
            <div className="wcg-search-body" id={listId}>
              {query.trim() === '' ? (
                <div className="wcg-search-idle">
                  <section>
                    <h3 className="wcg-meta">Suggested</h3>
                    <ul>
                      {suggested.map((item) => (
                        <li key={item.query}>
                          <button type="button" className="wcg-search-chip wcg-focus" onClick={() => setQuery(item.query)}>
                            {item.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                  <section>
                    <h3 className="wcg-meta">Go to</h3>
                    <ul>
                      {quickLinks.map((item) => (
                        <li key={item.href}>
                          <button type="button" className="wcg-search-chip wcg-focus" onClick={() => go(item.href, item.label)}>
                            {item.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                  {recent.length > 0 && (
                    <section>
                      <div className="wcg-search-recent-head">
                        <h3 className="wcg-meta">Recent on this browser</h3>
                        <button
                          type="button"
                          className="wcg-link text-small wcg-focus"
                          onClick={() => {
                            localStorage.removeItem(RECENT_KEY)
                            setRecent([])
                          }}
                        >
                          Clear
                        </button>
                      </div>
                      <ul>
                        {recent.map((item) => (
                          <li key={item}>
                            <button type="button" className="wcg-search-chip wcg-focus" onClick={() => setQuery(item)}>
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              ) : (
                <>
                  <p className="wcg-caption text-muted" aria-live="polite">
                    {response.hits.length === 0
                      ? `No exact match for “${query}”.`
                      : `${response.hits.length} result${response.hits.length === 1 ? '' : 's'}${response.correction ? ` for ${response.correction}` : ''}.`}
                  </p>
                  {response.correction && (
                    <p className="wcg-caption text-charcoal">Showing matches for {response.correction}.</p>
                  )}
                  {response.hits.length > 0 && (
                    <SearchResultList
                      hits={response.hits}
                      query={response.correction ?? query}
                      activeIndex={active}
                      idPrefix={listId}
                      onPick={(hit) => go(hit.url, hit.title)}
                    />
                  )}
                  {response.hits.length === 0 && (
                    <div className="wcg-search-empty">
                      <p className="wcg-body text-charcoal">
                        Tell us what you are trying to build, and the studio can point you to the right page.
                      </p>
                      <div className="wcg-search-idle">
                        {quickLinks.slice(0, 4).map((item) => (
                          <Link key={item.href} to={item.href} className="wcg-link wcg-focus" onClick={close}>
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  {inquiry && (
                    <p className="wcg-search-inquiry">
                      <Link to={inquiry.href} className="wcg-link wcg-focus" onClick={() => { trackEvent('search_to_project_started'); close() }}>
                        {inquiry.label}
                      </Link>
                    </p>
                  )}
                  <Link
                    to={`/search?q=${encodeURIComponent(query.trim())}`}
                    className="wcg-link text-small wcg-focus"
                    onClick={() => {
                      writeRecent(query.trim())
                      close()
                    }}
                  >
                    View all results
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </SearchContext.Provider>
  )
}

export function SearchTrigger({ className = '', onOpen }: { className?: string; onOpen?: () => void }) {
  const { openSearch } = useSearch()
  return (
    <button
      type="button"
      className={`wcg-search-trigger wcg-focus ${className}`}
      aria-label="Search"
      onClick={(event) => {
        onOpen?.()
        openSearch(event.currentTarget)
      }}
    >
      <SearchIcon />
      <span className="wcg-search-trigger-label">Search</span>
    </button>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="wcg-search-icon">
      <circle cx="11" cy="11" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16.2 16.2 L20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
