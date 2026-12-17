import { Link } from 'react-router-dom'
import type {
  DivisionLink,
  EcosystemActor,
  PlatformModule,
  SportsPillar,
} from '../../../content/sports'
import BuildStatusBadge from '../BuildStatusBadge'
import { RecordLabel } from '../ArchiveComponents'

/** Everyone the platform has to serve, as a dense editorial grid. */
export function ActorGrid({ actors }: { actors: EcosystemActor[] }) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-mineral border border-mineral">
      {actors.map((actor) => (
        <li key={actor.id} className="bg-paper p-4 sm:p-5">
          <span className="block font-display text-base sm:text-lg text-ink">{actor.name}</span>
          <span className="mt-1 block wcg-caption text-muted">{actor.role}</span>
        </li>
      ))}
    </ul>
  )
}

/** The layers the division combines. Each carries its own status. */
export function PillarGrid({ pillars }: { pillars: SportsPillar[] }) {
  return (
    <ul className="space-y-0 border-t border-mineral">
      {pillars.map((pillar) => (
        <li
          key={pillar.id}
          className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-6 border-b border-mineral items-baseline"
        >
          <span className="md:col-span-1 wcg-meta">{pillar.code}</span>
          <span className="md:col-span-3 font-display text-lg md:text-xl text-ink">
            {pillar.name}
          </span>
          <span className="md:col-span-6 wcg-body text-muted text-sm">{pillar.description}</span>
          <span className="md:col-span-2 flex md:justify-end">
            <BuildStatusBadge status={pillar.status} />
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Platform modules with their capability lists expanded inline. */
export function ModuleList({ modules }: { modules: PlatformModule[] }) {
  return (
    <div className="space-y-0">
      {modules.map((module) => (
        <section
          key={module.id}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-t border-mineral"
          aria-labelledby={`mod-${module.id}`}
        >
          <div className="md:col-span-1 wcg-meta">{module.code}</div>

          <div className="md:col-span-4">
            <h3 id={`mod-${module.id}`} className="font-display text-lg text-ink">
              {module.name}
            </h3>
            <p className="mt-2 wcg-body text-muted text-sm">{module.description}</p>
            <div className="mt-4">
              <BuildStatusBadge status={module.status} />
            </div>
          </div>

          <ul className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0 self-start">
            {module.capabilities.map((capability) => (
              <li
                key={capability}
                className="wcg-caption font-mono text-charcoal border-b border-mineral py-2.5"
              >
                {capability}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** How sports connects to the rest of the company. */
export function DivisionLinkGrid({ links }: { links: DivisionLink[] }) {
  return (
    <div className="space-y-0">
      {links.map((link) => {
        const body = (
          <>
            <div className="md:col-span-1 wcg-meta">{link.code}</div>
            <div className="md:col-span-4">
              <h3 className="font-display text-lg text-ink">{link.partner}</h3>
              <div className="mt-3">
                <BuildStatusBadge status={link.status} />
              </div>
            </div>
            <div className="md:col-span-7">
              <p className="wcg-body text-muted text-sm">{link.description}</p>
              {link.href && (
                <span className="mt-3 inline-block wcg-link text-small">Read more →</span>
              )}
            </div>
          </>
        )

        const className =
          'grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-8 border-t border-mineral no-underline transition-colors'

        return link.href ? (
          <Link
            key={link.id}
            to={link.href}
            className={`${className} hover:bg-paper-warm/60 wcg-focus -mx-[var(--space-inline)] px-[var(--space-inline)]`}
          >
            {body}
          </Link>
        ) : (
          <div key={link.id} className={className}>
            {body}
          </div>
        )
      })}
    </div>
  )
}

/**
 * A named concept with a status and a supporting list. Used for the many
 * "here is a future direction" blocks without repeating the markup nine times.
 */
export function ConceptBlock({
  label,
  title,
  status,
  paragraphs,
  children,
  note,
  titleId,
}: {
  label: string
  title: string
  status: Parameters<typeof BuildStatusBadge>[0]['status']
  paragraphs: string[]
  children?: React.ReactNode
  note?: string
  titleId?: string
}) {
  return (
    <section className="wcg-section-tight" aria-labelledby={titleId}>
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <RecordLabel>{label}</RecordLabel>
        <BuildStatusBadge status={status} />
      </div>

      <h2 id={titleId} className="wcg-title text-balance max-w-3xl">
        {title}
      </h2>

      <div className="mt-6 wcg-reading space-y-5">
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
            {paragraph}
          </p>
        ))}
      </div>

      {children && <div className="mt-10">{children}</div>}

      {note && (
        <p className="mt-8 wcg-caption text-muted border-l-2 border-mineral-dark pl-4 max-w-3xl">
          {note}
        </p>
      )}
    </section>
  )
}

/**
 * Live game architecture shown as a labelled empty board.
 * No scores, teams, or clocks are invented.
 */
export function GameDayBlueprint() {
  return (
    <figure className="border border-mineral bg-paper-warm p-5 sm:p-8">
      <div className="border border-mineral-dark bg-paper">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-mineral px-5 py-4">
          <span className="wcg-meta">Game</span>
          <span className="wcg-meta text-muted-light">Format · Court</span>
          <span className="wcg-meta text-muted-light">Not in play</span>
        </div>
        <div className="grid grid-cols-3 items-center text-center">
          <div className="p-6 sm:p-8">
            <span className="wcg-meta">Team A</span>
            <span className="mt-3 block font-display text-4xl sm:text-5xl text-muted-light" aria-label="No score">
              ·
            </span>
          </div>
          <div className="p-6 sm:p-8 border-x border-mineral">
            <span className="wcg-meta">Clock</span>
            <span className="mt-3 block font-mono text-2xl text-muted-light" aria-hidden="true">
              00:00
            </span>
          </div>
          <div className="p-6 sm:p-8">
            <span className="wcg-meta">Team B</span>
            <span className="mt-3 block font-display text-4xl sm:text-5xl text-muted-light" aria-label="No score">
              ·
            </span>
          </div>
        </div>
        <div className="border-t border-mineral px-5 py-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {['Score', 'Stats', 'Events', 'Result'].map((slot) => (
            <span key={slot} className="wcg-meta text-muted-light">
              {slot}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="mt-6 wcg-caption text-muted text-center max-w-md mx-auto">
        Structural concept. Every field is empty because WCG has not recorded a game.
      </figcaption>
    </figure>
  )
}
