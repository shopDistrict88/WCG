import { useMemo, useState } from 'react'
import type { EntertainmentStatus, EntertainmentVertical } from '../../../content/entertainment/types'
import {
  entertainmentStatusMeta,
  entertainmentVerticals,
  verticalGroups,
} from '../../../content/entertainment'
import { EntertainmentStatusBadge } from './EntertainmentStatusBadge'
import { ProcessLine } from './EntertainmentShared'
import { RecordLabel } from '../ArchiveComponents'

const STATUS_ORDER: EntertainmentStatus[] = ['active', 'pilot', 'developing', 'future']

interface VerticalRowProps {
  vertical: EntertainmentVertical
  expanded: boolean
  onToggle: () => void
}

function VerticalRow({ vertical, expanded, onToggle }: VerticalRowProps) {
  const panelId = `vertical-panel-${vertical.id}`
  const buttonId = `vertical-button-${vertical.id}`

  return (
    <article id={vertical.id} className="border-t border-mineral scroll-mt-24">
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={panelId}
          className={`w-full text-left grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-6 items-baseline transition-colors wcg-focus ${
            expanded ? 'bg-paper-warm' : 'hover:bg-paper-warm/60'
          }`}
        >
          <span className="md:col-span-1 wcg-meta">{vertical.number}</span>

          <span className="md:col-span-3 font-display text-lg md:text-xl text-ink block">
            {vertical.name}
          </span>

          <span className="md:col-span-6 wcg-body text-muted text-sm block">
            {vertical.summary}
          </span>

          <span className="md:col-span-2 flex md:justify-end items-center gap-3 mt-2 md:mt-0">
            <EntertainmentStatusBadge status={vertical.status} />
            <span
              className={`text-muted-light text-caption transition-transform duration-200 ${
                expanded ? 'rotate-45' : ''
              }`}
              aria-hidden="true"
            >
              +
            </span>
          </span>
        </button>
      </h3>

      {expanded && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          className="bg-paper-warm border-t border-mineral/60 px-0 pb-10 pt-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-start-2 md:col-span-5">
              <RecordLabel>What WCG Does</RecordLabel>
              <p className="mt-3 wcg-body text-charcoal">{vertical.whatWeDo}</p>

              {vertical.pipeline && (
                <div className="mt-8">
                  <ProcessLine steps={vertical.pipeline} label="Process" />
                </div>
              )}
            </div>

            <div className="md:col-span-4">
              <RecordLabel>
                {vertical.status === 'active' || vertical.status === 'pilot'
                  ? 'Capabilities'
                  : 'Potential Scope'}
              </RecordLabel>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                {vertical.capabilities.map((item) => (
                  <li
                    key={item}
                    className="wcg-caption font-mono text-charcoal border-b border-mineral/60 py-1"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <RecordLabel>Status</RecordLabel>
                <p className="mt-2 wcg-caption text-charcoal">
                  {entertainmentStatusMeta[vertical.status].matrixNote}
                </p>
              </div>
            </div>
          </div>

          {vertical.note && (
            <div className="grid grid-cols-1 md:grid-cols-12 mt-8">
              <p className="md:col-start-2 md:col-span-9 wcg-caption text-muted italic border-l border-mineral-dark pl-3">
                {vertical.note}
              </p>
            </div>
          )}
        </div>
      )}
    </article>
  )
}

export function VerticalSystem() {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<EntertainmentStatus | 'all'>('all')

  const visible = useMemo(() => {
    if (statusFilter === 'all') return entertainmentVerticals
    return entertainmentVerticals.filter((v) => v.status === statusFilter)
  }, [statusFilter])

  const statusCounts = useMemo(() => {
    const counts = {} as Record<EntertainmentStatus, number>
    for (const status of STATUS_ORDER) {
      counts[status] = entertainmentVerticals.filter((v) => v.status === status).length
    }
    return counts
  }, [])

  const toggle = (id: string) => setExpandedId((prev) => (prev === id ? null : id))

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-10">
        <label htmlFor="vertical-status-filter" className="wcg-meta">
          Filter
        </label>
        <select
          id="vertical-status-filter"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as EntertainmentStatus | 'all')
            setExpandedId(null)
          }}
          className="bg-paper border border-mineral px-3 py-2 text-caption wcg-focus"
        >
          <option value="all">All statuses ({entertainmentVerticals.length})</option>
          {STATUS_ORDER.map((status) => (
            <option key={status} value={status}>
              {entertainmentStatusMeta[status].label} ({statusCounts[status]})
            </option>
          ))}
        </select>
        <span className="wcg-caption font-mono text-muted self-center" role="status">
          {visible.length} of {entertainmentVerticals.length} shown
        </span>
        {expandedId && (
          <button
            type="button"
            onClick={() => setExpandedId(null)}
            className="wcg-caption text-muted hover:text-ink underline underline-offset-4 wcg-focus ml-auto"
          >
            Collapse
          </button>
        )}
      </div>

      {verticalGroups.map((group) => {
        const groupVerticals = visible.filter((v) => v.group === group.id)
        if (groupVerticals.length === 0) return null

        return (
          <section key={group.id} className="mb-16" aria-labelledby={`group-${group.id}`}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-2">
              <span className="md:col-span-1 wcg-meta pt-1">{group.code}</span>
              <div className="md:col-span-9">
                <h3 id={`group-${group.id}`} className="wcg-title">
                  {group.name}
                </h3>
                <p className="mt-2 wcg-body text-muted max-w-2xl">{group.description}</p>
              </div>
              <span className="md:col-span-2 wcg-meta md:text-right pt-1">
                {groupVerticals.length}{' '}
                {groupVerticals.length === 1 ? 'vertical' : 'verticals'}
              </span>
            </div>

            <div className="mt-6">
              {groupVerticals.map((vertical) => (
                <VerticalRow
                  key={vertical.id}
                  vertical={vertical}
                  expanded={expandedId === vertical.id}
                  onToggle={() => toggle(vertical.id)}
                />
              ))}
            </div>
          </section>
        )
      })}

      {visible.length === 0 && (
        <p className="wcg-body text-muted py-16 border-t border-mineral">
          Nothing in the system currently carries that status.
        </p>
      )}
    </div>
  )
}
