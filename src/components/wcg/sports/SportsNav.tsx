import { Link, useLocation } from 'react-router-dom'
import { sportsFormats, sportsMeta, sportsNavLinks } from '../../../content/sports'

/**
 * The sports division uses a two-row navigation: sections on the first row,
 * competitive formats on the second. Eleven flat links would be unreadable, and
 * the formats deserve their own persistent shelf.
 */
export function SportsSubNav({ current }: { current?: string }) {
  return (
    <nav
      aria-label="WCG Sports sections"
      className="flex flex-wrap gap-x-5 gap-y-2 border-b border-mineral pb-4 mb-4"
    >
      {sportsNavLinks.map((link) => {
        const active = current === link.href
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
        {sportsMeta.phaseLabel}
      </span>
    </nav>
  )
}

/** Persistent shelf of the three competitive formats. */
export function FormatStrip({ className = '' }: { className?: string }) {
  const { pathname } = useLocation()

  return (
    <nav
      aria-label="WCG Sports formats"
      className={`flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-mineral pb-4 mb-10 ${className}`}
    >
      <span className="wcg-meta">Formats</span>
      {sportsFormats.map((format) => {
        const href = `/sports/${format.slug}`
        const active = pathname === href
        return (
          <Link
            key={format.slug}
            to={href}
            aria-current={active ? 'page' : undefined}
            className={`wcg-caption font-mono uppercase tracking-[0.1em] transition-colors wcg-focus ${
              active ? 'text-ink font-medium' : 'text-muted hover:text-charcoal'
            }`}
          >
            {format.sport} {format.format}
          </Link>
        )
      })}
      <Link
        to="/sports/future"
        aria-current={pathname === '/sports/future' ? 'page' : undefined}
        className={`wcg-caption font-mono uppercase tracking-[0.1em] transition-colors wcg-focus ${
          pathname === '/sports/future' ? 'text-ink font-medium' : 'text-muted-light hover:text-charcoal'
        }`}
      >
        More on the way
      </Link>
    </nav>
  )
}

export function SportsParentNote({ className = '' }: { className?: string }) {
  return (
    <p className={`wcg-caption text-muted ${className}`}>
      {sportsMeta.divisionLine}{' '}
      <Link to="/company" className="wcg-link wcg-focus">
        Wilson Collective Group
      </Link>
    </p>
  )
}

export function SportsFooterBar() {
  return (
    <div className="border-t border-mineral mt-16 pt-8">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div>
          <p className="font-display text-lg text-ink">{sportsMeta.divisionName}</p>
          <p className="mt-1 wcg-caption text-muted">A Wilson Collective Group Division.</p>
          <p className="mt-3 wcg-meta">{sportsMeta.location}</p>
        </div>
        <nav aria-label="WCG Sports footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {sportsNavLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="wcg-caption text-muted hover:text-ink wcg-focus"
            >
              {link.label}
            </Link>
          ))}
          <Link to="/entertainment" className="wcg-caption text-muted hover:text-ink wcg-focus">
            WCG Entertainment
          </Link>
          <Link to="/home" className="wcg-caption text-muted hover:text-ink wcg-focus">
            Wilson Collective Group
          </Link>
        </nav>
      </div>
    </div>
  )
}
