import { Link } from 'react-router-dom'
import type { JournalEntryFull } from '../../content/journal/types'
import {
  categoryLabels,
  provenanceLabels,
  provenanceDescriptions,
  readingTime,
  formatJournalDate,
} from '../../content/journal/meta'
import { getVentureBySlug } from '../../content/ventures'
import { getSeriesEntries } from '../../content/journal'

interface JournalEntryCardProps {
  entry: JournalEntryFull
}

export function JournalEntryCard({ entry }: JournalEntryCardProps) {
  const category = categoryLabels[entry.category]
  return (
    <Link
      to={`/journal/${entry.slug}`}
      className="journal-entry-card group wcg-focus block no-underline text-inherit py-10 border-t border-mineral"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-3">
        <span className="wcg-meta">
          {category}
          {entry.series ? (
            <span className="text-muted-light"> · {entry.series.number} / {entry.series.label}</span>
          ) : null}
        </span>
        <span className="wcg-caption font-mono text-muted">
          {formatJournalDate(entry.archiveDate)}
          <span className="text-muted-light"> · {readingTime(entry)}</span>
        </span>
      </div>
      <h2 className="font-display text-2xl md:text-3xl text-ink text-balance group-hover:text-accent transition-colors">
        {entry.title}
      </h2>
      <p className="mt-4 wcg-body text-muted max-w-3xl">{entry.summary}</p>
    </Link>
  )
}

interface JournalIndexRowProps {
  entry: JournalEntryFull
}

export function JournalIndexRow({ entry }: JournalIndexRowProps) {
  return <JournalEntryCard entry={entry} />
}

interface ProvenanceBadgeProps {
  provenance: JournalEntryFull['provenance']
}

export function ProvenanceBadge({ provenance }: ProvenanceBadgeProps) {
  const description = provenanceDescriptions[provenance]
  if (!description) return null
  return (
    <div className="border-t border-b border-mineral py-5 mb-10">
      <p className="wcg-meta mb-1">{provenanceLabels[provenance]}</p>
      <p className="wcg-caption text-muted mt-2">{description}</p>
    </div>
  )
}

function JournalHero({ entry }: { entry: JournalEntryFull }) {
  const label = entry.featuredImageLabel
  if (!label) return null
  return (
    <figure className="journal-hero mb-12">
      <div
        className="journal-hero-frame"
        data-category={entry.category}
        data-mark={entry.coverMark}
        aria-hidden="true"
      />
      <figcaption className="mt-3 wcg-caption text-muted">{label}</figcaption>
    </figure>
  )
}

interface JournalArticleHeaderProps {
  entry: JournalEntryFull
}

export function JournalArticleHeader({ entry }: JournalArticleHeaderProps) {
  const category = categoryLabels[entry.category]
  const kicker = entry.kicker ?? 'From the Journal'
  const showCategory = kicker !== category

  return (
    <header className="mb-12">
      <p className="wcg-meta mb-4">
        {kicker}
        {showCategory ? <span className="text-muted-light"> · {category}</span> : null}
      </p>

      {entry.series && (
        <p className="wcg-caption font-mono text-muted mb-3">
          {entry.series.navLabel
            ? `${entry.series.navLabel} / ${entry.series.number}`
            : `${entry.series.number} / ${entry.series.label}`}
        </p>
      )}

      <h1 className="wcg-title text-balance">{entry.title}</h1>
      {entry.subtitle && (
        <p className="mt-4 font-display text-lg md:text-xl text-charcoal max-w-3xl">{entry.subtitle}</p>
      )}

      <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 wcg-caption text-muted">
        <time dateTime={entry.archiveDate}>{formatJournalDate(entry.archiveDate)}</time>
        <span aria-hidden="true">·</span>
        <span>{readingTime(entry)} read</span>
      </div>

      <div className="mt-8 pt-6 border-t border-mineral">
        <p className="font-display text-base text-ink">{entry.author}</p>
        {entry.author === 'Devin Wilson' && (
          <p className="wcg-caption text-muted mt-1">Founder, Wilson Collective Group</p>
        )}
      </div>
      {entry.series && <JournalSeriesNav name={entry.series.name} current={entry.slug} />}
    </header>
  )
}

function JournalSeriesNav({ name, current }: { name: string; current: string }) {
  const entries = getSeriesEntries(name)
  if (entries.length < 2) return null
  const label = entries[0]?.series?.navLabel ?? 'Series'

  return (
    <nav className="journal-series" aria-label={name}>
      {entries.map((item) =>
        item.slug === current ? (
          <span key={item.slug} aria-current="page">
            {label} / {item.series?.number}
          </span>
        ) : (
          <Link key={item.slug} to={`/journal/${item.slug}`}>
            {label} / {item.series?.number}
            <span className="sr-only">, {item.series?.label}</span>
          </Link>
        ),
      )}
    </nav>
  )
}

interface JournalArticleBodyProps {
  entry: JournalEntryFull
}

export function JournalArticleBody({ entry }: JournalArticleBodyProps) {
  return (
    <div className="journal-article-body">
      <JournalHero entry={entry} />
      <ProvenanceBadge provenance={entry.provenance} />

      {entry.pullQuote && (
        <blockquote className="border-l border-ink pl-6 my-10 font-display text-xl text-ink max-w-3xl">
          {entry.pullQuote}
        </blockquote>
      )}

      {entry.sections.map((section) => (
        <section key={section.id} id={section.id} className="mb-10">
          {section.title ? <h2 className="wcg-heading text-xl mb-4">{section.title}</h2> : null}
          <div className="journal-reading space-y-5">
            {section.paragraphs.map((para, i) => (
              <p key={i} className="wcg-body text-charcoal text-[1.05rem] leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </section>
      ))}

      {entry.tags && entry.tags.length > 0 && (
        <p className="mt-10 wcg-caption font-mono text-muted">{entry.tags.join(' · ')}</p>
      )}

      {entry.relatedVentures.length > 0 && (
        <div className="mt-12 pt-8 border-t border-mineral">
          <p className="wcg-meta mb-3">Related work</p>
          <div className="flex flex-wrap gap-2">
            {entry.relatedVentures.map((slug) => {
              const venture = getVentureBySlug(slug)
              return (
                <Link
                  key={slug}
                  to={`/ventures/${slug}`}
                  className="wcg-caption border border-mineral px-2 py-0.5 hover:border-ink wcg-focus"
                >
                  {venture?.name ?? slug.replace(/-/g, ' ')}
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {entry.footnotes && entry.footnotes.length > 0 && (
        <footer className="border-t border-mineral pt-8 mt-12">
          <h3 className="wcg-meta mb-4">Notes</h3>
          <ol className="space-y-2">
            {entry.footnotes.map((fn) => (
              <li key={fn.id} id={`fn-${fn.id}`} className="wcg-caption text-muted flex gap-2">
                <span className="font-mono shrink-0">{fn.id}.</span>
                {fn.text}
              </li>
            ))}
          </ol>
        </footer>
      )}
    </div>
  )
}

interface JournalArticleNavProps {
  prev: JournalEntryFull | null
  next: JournalEntryFull | null
  related: JournalEntryFull[]
}

export function JournalArticleNav({ prev, next, related }: JournalArticleNavProps) {
  return (
    <nav className="border-t border-mineral pt-10 mt-16 space-y-10" aria-label="Journal navigation">
      {related.length > 0 && (
        <div>
          <h3 className="wcg-meta mb-6">Related entries</h3>
          <ul className="space-y-4">
            {related.map((e) => (
              <li key={e.slug}>
                <Link to={`/journal/${e.slug}`} className="group block no-underline wcg-focus">
                  <span className="wcg-meta">{categoryLabels[e.category]}</span>
                  <span className="block mt-1 font-display text-lg text-ink group-hover:text-accent">
                    {e.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-mineral">
        {prev ? (
          <Link to={`/journal/${prev.slug}`} className="block no-underline wcg-focus group">
            <span className="wcg-meta">Previous</span>
            <p className="mt-2 font-display text-lg text-ink group-hover:text-accent">{prev.title}</p>
          </Link>
        ) : (
          <div />
        )}
        {next && (
          <Link to={`/journal/${next.slug}`} className="block no-underline wcg-focus group sm:text-right">
            <span className="wcg-meta">Next</span>
            <p className="mt-2 font-display text-lg text-ink group-hover:text-accent">{next.title}</p>
          </Link>
        )}
      </div>
    </nav>
  )
}

