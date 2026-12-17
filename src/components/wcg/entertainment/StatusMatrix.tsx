import { Link } from 'react-router-dom'
import type { EntertainmentStatus } from '../../../content/entertainment/types'
import { entertainmentStatusMeta, entertainmentVerticals } from '../../../content/entertainment'
import { EntertainmentStatusBadge } from './EntertainmentStatusBadge'

const STATUS_ORDER: EntertainmentStatus[] = ['active', 'pilot', 'developing', 'future']

/**
 * The honesty mechanism, stated as a matrix. Every vertical appears exactly
 * once, so the ratio of active work to future direction is visible rather than
 * buried.
 */
export function StatusMatrix({ linkToSystem = true }: { linkToSystem?: boolean }) {
  return (
    <div className="space-y-0">
      {STATUS_ORDER.map((status) => {
        const meta = entertainmentStatusMeta[status]
        const items = entertainmentVerticals.filter((v) => v.status === status)

        return (
          <section
            key={status}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-10 border-t border-mineral"
            aria-labelledby={`status-${status}`}
          >
            <div className="md:col-span-3">
              <EntertainmentStatusBadge status={status} />
              <h3 id={`status-${status}`} className="mt-4 font-display text-xl text-ink">
                {meta.description}
              </h3>
              <p className="mt-3 wcg-caption text-muted">{meta.matrixNote}</p>
            </div>

            <div className="md:col-span-2">
              <p className="font-display text-4xl md:text-5xl text-ink/20 tracking-tight leading-none">
                {String(items.length).padStart(2, '0')}
              </p>
              <p className="mt-2 wcg-meta">
                {items.length === 1 ? 'Vertical' : 'Verticals'}
              </p>
            </div>

            <ul className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
              {items.map((vertical) => (
                <li
                  key={vertical.id}
                  className="border-b border-mineral/60 py-1.5 flex items-baseline gap-3"
                >
                  <span className="wcg-meta shrink-0">{vertical.number}</span>
                  {linkToSystem ? (
                    <Link
                      to={`/entertainment/system#${vertical.id}`}
                      className="wcg-caption text-charcoal hover:text-accent wcg-focus"
                    >
                      {vertical.name}
                    </Link>
                  ) : (
                    <span className="wcg-caption text-charcoal">{vertical.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
