import { Link } from 'react-router-dom'
import { crossBranchRelationships } from '../../../content/entertainment'
import { EntertainmentStatusBadge } from './EntertainmentStatusBadge'

export function CrossBranchGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {crossBranchRelationships.map((relationship) => {
        const body = (
          <>
            <div className="flex items-baseline justify-between gap-4 mb-4">
              <span className="wcg-meta">{relationship.code}</span>
              <EntertainmentStatusBadge status={relationship.status} />
            </div>
            <h3 className="font-display text-xl text-ink">{relationship.partner}</h3>
            <p className="mt-3 wcg-body text-muted text-sm leading-relaxed">
              {relationship.description}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
              {relationship.examples.map((example) => (
                <li key={example} className="wcg-caption text-charcoal font-mono">
                  {example}
                </li>
              ))}
            </ul>
            {relationship.href && (
              <span className="mt-5 inline-block wcg-link text-small">Explore →</span>
            )}
          </>
        )

        const className =
          'block h-full border border-mineral p-6 md:p-8 transition-colors wcg-focus no-underline bg-paper hover:border-accent hover:bg-paper-warm/60'

        return relationship.href ? (
          <Link key={relationship.id} to={relationship.href} className={className}>
            {body}
          </Link>
        ) : (
          <div key={relationship.id} className={className}>
            {body}
          </div>
        )
      })}
    </div>
  )
}
