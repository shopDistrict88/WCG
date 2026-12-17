import { Link } from 'react-router-dom'
import type { LivingDivision } from '../../../content/living/types'
import { DivisionStatusBadge } from './DivisionStatusBadge'

interface LivingDivisionCardProps {
  division: LivingDivision
}

export function LivingDivisionCard({ division }: LivingDivisionCardProps) {
  const content = (
    <>
      <div className="flex items-baseline justify-between gap-4 mb-4">
        <span className="wcg-meta">{division.code}</span>
        <DivisionStatusBadge status={division.status} />
      </div>
      <h3 className="font-display text-xl text-ink">{division.name}</h3>
      <p className="mt-3 wcg-body text-muted text-sm leading-relaxed">{division.description}</p>

      {(division.capabilities || division.potentialAreas) && (
        <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
          {(division.capabilities ?? division.potentialAreas ?? []).map((item) => (
            <li key={item} className="wcg-caption text-charcoal font-mono">
              {item}
            </li>
          ))}
        </ul>
      )}

      {division.note && (
        <p className="mt-4 wcg-caption text-muted italic border-l border-mineral-dark pl-3">
          {division.note}
        </p>
      )}

      {division.href && (
        <span className="mt-5 inline-block wcg-link text-small">
          {division.emphasize ? 'Explore Studio →' : 'View Long-Term Vision →'}
        </span>
      )}
    </>
  )

  const className = `block h-full border border-mineral p-6 md:p-8 transition-colors wcg-focus no-underline ${
    division.emphasize
      ? 'bg-paper-warm border-charcoal/20 hover:border-accent'
      : 'bg-paper hover:border-accent hover:bg-paper-warm/60'
  }`

  if (division.href) {
    return (
      <Link to={division.href} className={className}>
        {content}
      </Link>
    )
  }

  return <div className={className}>{content}</div>
}
