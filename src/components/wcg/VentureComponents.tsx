import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Venture, DirectoryViewMode, FounderStoryBlock } from '../../content/types'
import {
  relationshipLabels,
  statusLabels,
  categoryLabels,
} from '../../content/site'
import VentureStatusBadge from './ArchiveComponents'
import { RecordLabel } from './ArchiveComponents'

interface VentureIndexRowProps {
  venture: Venture
  variant?: 'standard' | 'compact' | 'featured'
}

export function VentureIndexRow({ venture, variant = 'standard' }: VentureIndexRowProps) {
  if (variant === 'featured') {
    return (
      <article className="border border-mineral bg-paper-warm p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <RecordLabel>{venture.id}</RecordLabel>
          <VentureStatusBadge status={venture.status} />
          <RecordLabel>{relationshipLabels[venture.relationship]}</RecordLabel>
        </div>
        <h3 className="wcg-heading">
          <Link to={`/ventures/${venture.slug}`} className="hover:text-accent wcg-focus">
            {venture.name}
          </Link>
        </h3>
        <p className="mt-3 wcg-body text-muted max-w-2xl">{venture.shortDescription}</p>
        <div className="mt-6 flex flex-wrap gap-4 wcg-caption font-mono">
          <span>{venture.currentPhase}</span>
          <span>Init. {venture.startYear}</span>
          <span>Updated {venture.lastUpdated}</span>
        </div>
        <Link to={`/ventures/${venture.slug}`} className="inline-block mt-6 wcg-link text-small wcg-focus">
          View venture record →
        </Link>
      </article>
    )
  }

  return (
    <Link
      to={`/ventures/${venture.slug}`}
      className="wcg-index-row group wcg-focus block no-underline text-inherit"
    >
      <div className="md:col-span-1 flex items-center gap-2">
        <span
          className="w-2 h-2 shrink-0"
          style={{ backgroundColor: venture.identityColor }}
          aria-hidden="true"
        />
        <span className="font-mono text-caption text-muted">{venture.id}</span>
      </div>
      <div className="md:col-span-2">
        <span className="font-display text-ink group-hover:text-accent transition-colors">
          {venture.name}
        </span>
      </div>
      <div className="md:col-span-2 hidden md:block wcg-caption">
        {relationshipLabels[venture.relationship]}
      </div>
      <div className="md:col-span-2 hidden lg:block">
        <VentureStatusBadge status={venture.status} />
      </div>
      <div className="md:col-span-3 wcg-caption text-muted line-clamp-2">
        {venture.shortDescription}
      </div>
      <div className="md:col-span-2 hidden xl:block wcg-caption font-mono text-muted-light">
        {venture.lastUpdated}
      </div>
    </Link>
  )
}

interface VentureEditorialCardProps {
  venture: Venture
}

export function VentureEditorialCard({ venture }: VentureEditorialCardProps) {
  return (
    <Link
      to={`/ventures/${venture.slug}`}
      className="group block border border-mineral hover:border-accent transition-colors wcg-focus no-underline"
    >
      <div
        className="h-1 w-full"
        style={{ backgroundColor: venture.identityColor }}
        aria-hidden="true"
      />
      <div className="p-5">
        <div className="flex flex-wrap gap-2 mb-3">
          <RecordLabel>{venture.id}</RecordLabel>
          <VentureStatusBadge status={venture.status} />
        </div>
        <h3 className="font-display text-lg text-ink group-hover:text-accent transition-colors">
          {venture.name}
        </h3>
        <p className="mt-2 wcg-caption text-muted line-clamp-2">{venture.shortDescription}</p>
        <p className="mt-3 wcg-caption font-mono text-muted-light">
          {relationshipLabels[venture.relationship]}
        </p>
      </div>
    </Link>
  )
}

interface VentureFilterBarProps {
  activeFilters: {
    relationship?: string
    status?: string
    category?: string
  }
  onFilterChange: (key: string, value: string | undefined) => void
  resultCount: number
  query?: string
  onQueryChange?: (value: string) => void
}

export function VentureFilterBar({
  activeFilters,
  onFilterChange,
  resultCount,
  query = '',
  onQueryChange,
}: VentureFilterBarProps) {
  const filterGroups = [
    {
      key: 'relationship',
      label: 'Relationship',
      options: Object.entries(relationshipLabels).map(([value, label]) => ({ value, label })),
    },
    {
      key: 'status',
      label: 'Status',
      options: Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
    },
    {
      key: 'category',
      label: 'Category',
      options: Object.entries(categoryLabels).map(([value, label]) => ({ value, label })),
    },
  ]

  return (
    <div className="border-y border-mineral py-4 mb-8">
      {onQueryChange && (
        <div className="mb-4">
          <label htmlFor="venture-search" className="wcg-meta block mb-2">
            Search
          </label>
          <input
            id="venture-search"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Name, subject, or phrase"
            className="w-full md:max-w-md bg-paper border border-mineral px-3 py-2 text-small text-charcoal wcg-focus"
          />
        </div>
      )}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {filterGroups.map((group) => (
          <div key={group.key} className="flex items-center gap-2">
            <span className="wcg-meta">{group.label}</span>
            <select
              value={activeFilters[group.key as keyof typeof activeFilters] ?? ''}
              onChange={(e) => onFilterChange(group.key, e.target.value || undefined)}
              className="bg-paper border border-mineral px-2 py-1 text-caption text-charcoal wcg-focus"
              aria-label={`Filter by ${group.label}`}
            >
              <option value="">All</option>
              {group.options.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        ))}
        <span className="ml-auto wcg-caption font-mono">
          {resultCount} record{resultCount !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  )
}

interface DirectoryViewTabsProps {
  active: DirectoryViewMode
  onChange: (mode: DirectoryViewMode) => void
}

export function DirectoryViewTabs({ active, onChange }: DirectoryViewTabsProps) {
  const tabs: { id: DirectoryViewMode; label: string }[] = [
    { id: 'index', label: 'Index' },
    { id: 'editorial', label: 'Editorial' },
    { id: 'status', label: 'By Status' },
    { id: 'industry', label: 'By Industry' },
    { id: 'relationship', label: 'By Relationship' },
  ]

  return (
    <div className="flex flex-wrap gap-0 border border-mineral mb-8" role="tablist" aria-label="Directory view">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-4 py-2.5 text-caption tracking-wide transition-colors wcg-focus ${
            active === tab.id
              ? 'bg-ink text-paper'
              : 'bg-paper text-muted hover:text-charcoal hover:bg-paper-warm'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

interface GroupedVentureListProps {
  groups: { label: string; ventures: Venture[] }[]
}

export function GroupedVentureList({ groups }: GroupedVentureListProps) {
  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <section key={group.label}>
          <h2 className="wcg-heading mb-4 pb-2 border-b border-mineral">{group.label}</h2>
          {group.ventures.length === 0 ? (
            <p className="wcg-caption text-muted">No records in this group.</p>
          ) : (
            group.ventures.map((v) => <VentureIndexRow key={v.id} venture={v} />)
          )}
        </section>
      ))}
    </div>
  )
}

interface EcosystemComparisonProps {
  title: string
  summary?: string
  entries: { slug: string; name: string; role: string; primaryValue?: string }[]
}

export function EcosystemComparison({ title, summary, entries }: EcosystemComparisonProps) {
  return (
    <section className="border-t border-mineral pt-10 mt-10">
      <h2 className="wcg-heading mb-4">{title}</h2>
      {summary && <p className="wcg-body text-muted max-w-3xl mb-8">{summary}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-mineral border border-mineral">
        {entries.map((entry) => (
          <Link
            key={entry.slug}
            to={`/ventures/${entry.slug}`}
            className="bg-paper p-5 hover:bg-paper-warm transition-colors wcg-focus no-underline block"
          >
            <h3 className="font-display text-base text-ink">{entry.name}</h3>
            <p className="mt-1 wcg-caption text-muted">{entry.role}</p>
            {entry.primaryValue && (
              <p className="mt-2 wcg-caption text-charcoal">{entry.primaryValue}</p>
            )}
          </Link>
        ))}
      </div>
    </section>
  )
}

interface TechnologyDiagramProps {
  entries: { slug: string; name: string; role: string }[]
  connections: string[]
}

export function TechnologyDiagram({ entries, connections }: TechnologyDiagramProps) {
  return (
    <section className="border-t border-mineral pt-10 mt-10">
      <h2 className="wcg-heading mb-6">Technology Ecosystem</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {entries.map((entry) => (
          <Link
            key={entry.slug}
            to={`/ventures/${entry.slug}`}
            className="border border-mineral p-4 hover:border-accent transition-colors wcg-focus no-underline"
          >
            <h3 className="font-display text-sm text-ink">{entry.name}</h3>
            <p className="mt-1 wcg-caption text-muted">{entry.role}</p>
          </Link>
        ))}
      </div>
      <div className="border border-mineral p-6 bg-paper-warm">
        <h3 className="wcg-meta mb-4">Architectural Direction</h3>
        <ul className="space-y-2">
          {connections.map((c) => (
            <li key={c} className="wcg-caption text-charcoal flex gap-2">
              <span className="text-accent shrink-0">→</span>{c}
            </li>
          ))}
        </ul>
        <p className="mt-4 wcg-caption text-muted-light italic">
          Direction only: not a completed technical ecosystem.
        </p>
      </div>
    </section>
  )
}

export function EditorialBlock({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="wcg-section-tight">
      <h2 className="wcg-heading mb-6">{title}</h2>
      <div className="wcg-reading wcg-body space-y-4">{children}</div>
    </section>
  )
}

function renderInlineFormatting(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-medium text-ink">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

function FounderStoryBlockView({ block }: { block: FounderStoryBlock }) {
  if (block.type === 'list') {
    return (
      <ul className="space-y-2 pl-0 list-none">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="text-muted shrink-0">:</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )
  }
  return <p>{renderInlineFormatting(block.content)}</p>
}

interface FounderStoryProps {
  blocks: FounderStoryBlock[]
  previewCount?: number
}

export function FounderStory({ blocks, previewCount = 2 }: FounderStoryProps) {
  const [expanded, setExpanded] = useState(false)
  const hasMore = blocks.length > previewCount
  const visibleBlocks = expanded ? blocks : blocks.slice(0, previewCount)

  return (
    <div>
      <div className="space-y-4">
        {visibleBlocks.map((block, i) => (
          <FounderStoryBlockView key={`${block.type}-${i}`} block={block} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            className="wcg-btn-secondary wcg-focus text-caption"
            aria-expanded={expanded}
          >
            {expanded ? 'Show less' : 'Read all'}
          </button>
        </div>
      )}
    </div>
  )
}

export function BeliefItem({ principle, explanation }: { principle: string; explanation: string }) {
  return (
    <div className="border-t border-mineral pt-6">
      <h3 className="font-display text-lg text-ink">{principle}</h3>
      <p className="mt-2 wcg-caption">{explanation}</p>
    </div>
  )
}

export function JournalPreviewRow({
  issueNumber, title, category, date, readingTime, slug,
}: {
  issueNumber: string; title: string; category: string; date: string; readingTime: string; slug: string
}) {
  return (
    <Link to={`/journal/${slug}`} className="wcg-index-row group wcg-focus block no-underline text-inherit">
      <div className="md:col-span-1 font-mono text-caption text-muted">No. {issueNumber}</div>
      <div className="md:col-span-5">
        <span className="font-display text-ink group-hover:text-accent transition-colors">{title}</span>
      </div>
      <div className="md:col-span-2 wcg-caption">{category}</div>
      <div className="md:col-span-2 wcg-caption font-mono">{date}</div>
      <div className="md:col-span-2 wcg-caption">{readingTime}</div>
    </Link>
  )
}

export function CurrentWorkRow({
  title, category, status, description, ventureSlug,
}: {
  title: string; category: string; status: string; description: string; ventureSlug?: string
}) {
  return (
    <div className="border-t border-mineral py-5">
      <div className="flex flex-wrap items-baseline gap-3 mb-2">
        <h3 className="font-display text-lg text-ink">
          {ventureSlug ? (
            <Link to={`/ventures/${ventureSlug}`} className="hover:text-accent wcg-focus">{title}</Link>
          ) : title}
        </h3>
        <span className="wcg-meta">{category}</span>
        <span className="wcg-meta border border-mineral px-2 py-0.5">{status}</span>
      </div>
      <p className="wcg-caption text-muted max-w-2xl">{description}</p>
    </div>
  )
}
