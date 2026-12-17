import { Link } from 'react-router-dom'
import { entertainmentNavLinks, entertainmentMeta } from '../../../content/entertainment'

interface EntertainmentSubNavProps {
  current?: string
}

export function EntertainmentSubNav({ current }: EntertainmentSubNavProps) {
  return (
    <nav
      aria-label="WCG Entertainment sections"
      className="flex flex-wrap gap-x-5 gap-y-2 border-b border-mineral pb-4 mb-10"
    >
      {entertainmentNavLinks.map((link) => {
        const active =
          current === link.href || (current === undefined && link.href === '/entertainment')
        return (
          <Link
            key={link.href}
            to={link.href}
            aria-current={active ? 'page' : undefined}
            className={`wcg-caption tracking-wide transition-colors wcg-focus ${
              active ? 'text-ink font-medium' : 'text-muted hover:text-charcoal'
            }`}
          >
            {link.label}
          </Link>
        )
      })}
      <span className="wcg-meta ml-auto hidden sm:inline self-center">
        {entertainmentMeta.phaseLabel}
      </span>
    </nav>
  )
}

export function EntertainmentParentNote({ className = '' }: { className?: string }) {
  return (
    <p className={`wcg-caption text-muted ${className}`}>
      {entertainmentMeta.divisionLine}{' '}
      <Link to="/company" className="wcg-link wcg-focus">
        Wilson Collective Group
      </Link>
    </p>
  )
}

export function EntertainmentFooterBar() {
  return (
    <div className="border-t border-mineral mt-16 pt-8">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div>
          <p className="font-display text-lg text-ink">{entertainmentMeta.name}</p>
          <p className="mt-1 wcg-caption text-muted">A Wilson Collective Group Division.</p>
          <p className="mt-3 wcg-meta">{entertainmentMeta.location}</p>
        </div>
        <nav aria-label="WCG Entertainment footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {entertainmentNavLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="wcg-caption text-muted hover:text-ink wcg-focus"
            >
              {link.label}
            </Link>
          ))}
          <Link to="/sports" className="wcg-caption text-muted hover:text-ink wcg-focus">
            WCG Sports
          </Link>
          <Link to="/home" className="wcg-caption text-muted hover:text-ink wcg-focus">
            Wilson Collective Group
          </Link>
        </nav>
      </div>
    </div>
  )
}
