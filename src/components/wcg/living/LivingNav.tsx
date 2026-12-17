import { Link } from 'react-router-dom'
import { livingNavLinks, livingMeta } from '../../../content/living'

interface LivingSubNavProps {
  current?: string
}

export function LivingSubNav({ current }: LivingSubNavProps) {
  return (
    <nav
      aria-label="WCG Living sections"
      className="flex flex-wrap gap-x-5 gap-y-2 border-b border-mineral pb-4 mb-10"
    >
      {livingNavLinks.map((link) => {
        const active = current === link.href || (current === undefined && link.href === '/living')
        return (
          <Link
            key={link.href}
            to={link.href}
            className={`wcg-caption tracking-wide transition-colors wcg-focus ${
              active ? 'text-ink font-medium' : 'text-muted hover:text-charcoal'
            }`}
          >
            {link.label}
          </Link>
        )
      })}
      <span className="wcg-meta ml-auto hidden sm:inline self-center">{livingMeta.phaseLabel}</span>
    </nav>
  )
}

export function LivingParentNote({ className = '' }: { className?: string }) {
  return (
    <p className={`wcg-caption text-muted ${className}`}>
      {livingMeta.divisionLine}{' '}
      <Link to="/company" className="wcg-link wcg-focus">
        Wilson Collective Group
      </Link>
    </p>
  )
}

export function LivingFooterBar() {
  return (
    <div className="border-t border-mineral mt-16 pt-8">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div>
          <p className="font-display text-lg text-ink">{livingMeta.name}</p>
          <p className="mt-1 wcg-caption text-muted">A Wilson Collective Group Division.</p>
          <p className="mt-3 wcg-meta">{livingMeta.location}</p>
        </div>
        <nav aria-label="WCG Living footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {livingNavLinks.map((link) => (
            <Link key={link.href} to={link.href} className="wcg-caption text-muted hover:text-ink wcg-focus">
              {link.label}
            </Link>
          ))}
          <Link to="/home" className="wcg-caption text-muted hover:text-ink wcg-focus">
            Wilson Collective Group
          </Link>
        </nav>
      </div>
    </div>
  )
}
