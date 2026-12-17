import { Link } from 'react-router-dom'
import type { CapabilityGroup, SportsFormat } from '../../../content/sports'
import { buildStatusMeta } from '../../../content/build-status'
import BuildStatusBadge from '../BuildStatusBadge'
import { RecordLabel } from '../ArchiveComponents'

/**
 * The large format block used on the sports overview.
 *
 * There is no event photography to use and stock sports imagery is explicitly
 * out of bounds, so the visual weight is carried typographically: the sport set
 * at display scale, the format as an oversized mono numeral beside it.
 */
export function FormatBlock({ format }: { format: SportsFormat }) {
  return (
    <article className="border-t border-mineral">
      <Link
        to={`/sports/${format.slug}`}
        className="group block no-underline py-10 md:py-14 transition-colors hover:bg-paper-warm/60 wcg-focus -mx-[var(--space-inline)] px-[var(--space-inline)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <RecordLabel>{format.code}</RecordLabel>
              <BuildStatusBadge status={format.status} />
            </div>

            <h3 className="wcg-display leading-[0.95]">
              <span className="block">{format.sport}</span>
              <span className="block text-muted-light font-mono tracking-[-0.02em]">
                {format.format}
              </span>
            </h3>

            <p className="mt-6 wcg-body text-muted max-w-xl">{format.tagline}</p>

            <span className="mt-6 inline-block wcg-link text-small">
              {format.sport} {format.format} →
            </span>
          </div>

          <ul className="lg:col-span-5 lg:pt-16">
            {format.characteristics.map((item) => (
              <li
                key={item}
                className="wcg-caption font-mono text-charcoal border-b border-mineral py-2.5"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  )
}

/** Compact three-up format index, used on pages that are not the overview. */
export function FormatIndex({ formats }: { formats: SportsFormat[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-mineral border border-mineral">
      {formats.map((format) => (
        <Link
          key={format.slug}
          to={`/sports/${format.slug}`}
          className="bg-paper p-6 no-underline hover:bg-paper-warm transition-colors wcg-focus"
        >
          <span className="wcg-meta">{format.code}</span>
          <span className="mt-3 block font-display text-xl text-ink">{format.sport}</span>
          <span className="block font-mono text-lg text-muted-light">{format.format}</span>
          <span className="mt-4 block">
            <BuildStatusBadge status={format.status} />
          </span>
        </Link>
      ))}
    </div>
  )
}

/**
 * Planned capabilities, grouped and labelled by status.
 *
 * The status sits on the group rather than each item so the page cannot imply
 * that anything in the list is available. The heading wording also changes with
 * the status: "Planned" and "Under consideration" are different promises.
 */
export function CapabilityGroups({ groups }: { groups: CapabilityGroup[] }) {
  return (
    <div className="space-y-0">
      {groups.map((group) => (
        <section
          key={group.id}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-t border-mineral"
          aria-labelledby={`cap-${group.id}`}
        >
          <div className="md:col-span-4">
            <h3 id={`cap-${group.id}`} className="font-display text-lg text-ink">
              {group.label}
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <BuildStatusBadge status={group.status} />
            </div>
            <p className="mt-3 wcg-caption text-muted">
              {group.status === 'in-development'
                ? 'Being designed now.'
                : buildStatusMeta[group.status].note}
            </p>
          </div>

          <ul className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0">
            {group.items.map((item) => (
              <li
                key={item}
                className="wcg-caption font-mono text-charcoal border-b border-mineral py-2.5"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** The honesty caveat that closes every format page. */
export function FormatNote({ children }: { children: React.ReactNode }) {
  return (
    <aside className="border-l-2 border-mineral-dark bg-paper-warm p-6 md:p-8">
      <p className="wcg-meta mb-3">What this is not</p>
      <p className="wcg-body text-charcoal text-sm max-w-3xl">{children}</p>
    </aside>
  )
}
