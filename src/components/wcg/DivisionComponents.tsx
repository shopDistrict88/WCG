import { Link } from 'react-router-dom'
import { RecordLabel } from './ArchiveComponents'

/**
 * Editorial primitives shared by WCG's operating divisions.
 *
 * These started inside the Entertainment module. Sports needs the same shapes,
 * so they moved up rather than being copied: the Entertainment module re-exports
 * them under its original names.
 */

interface SectionHeadingProps {
  label: string
  title: string
  body?: string
  /** Set when the surrounding section uses aria-labelledby. */
  titleId?: string
  className?: string
}

export function SectionHeading({
  label,
  title,
  body,
  titleId,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${className}`}>
      <RecordLabel>{label}</RecordLabel>
      <h2 id={titleId} className="wcg-heading mt-2 text-balance">
        {title}
      </h2>
      {body && <p className="mt-3 wcg-body text-muted max-w-2xl">{body}</p>}
    </div>
  )
}

/**
 * Full-bleed editorial statement. Used sparingly: two or three per page at
 * most, otherwise it stops carrying weight.
 */
export function StatementBlock({
  lines,
  note,
  className = '',
}: {
  lines: string[]
  note?: string
  className?: string
}) {
  return (
    <section className={`py-16 md:py-24 border-y border-mineral text-center ${className}`}>
      {lines.map((line, i) => (
        <p
          key={line}
          className={`wcg-display text-balance max-w-3xl mx-auto ${
            i === 0 ? '' : 'mt-6 text-muted'
          }`}
        >
          {line}
        </p>
      ))}
      {note && <p className="mt-10 wcg-caption text-muted">{note}</p>}
    </section>
  )
}

export function DisclaimerNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="wcg-caption text-muted border border-mineral bg-paper-warm p-4 leading-relaxed">
      {children}
    </p>
  )
}

interface DivisionCTAProps {
  title: string
  body: string
  primaryHref: string
  primaryLabel: string
  secondaryHref?: string
  secondaryLabel?: string
  tertiaryHref?: string
  tertiaryLabel?: string
}

export function DivisionCTA({
  title,
  body,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  tertiaryHref,
  tertiaryLabel,
}: DivisionCTAProps) {
  return (
    <section className="border border-mineral bg-paper-warm p-8 md:p-12">
      <h2 className="wcg-heading text-balance">{title}</h2>
      <p className="mt-4 wcg-body text-muted max-w-2xl">{body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to={primaryHref} className="wcg-btn-primary wcg-focus">
          {primaryLabel}
        </Link>
        {secondaryHref && secondaryLabel && (
          <Link to={secondaryHref} className="wcg-btn-secondary wcg-focus">
            {secondaryLabel}
          </Link>
        )}
      </div>
      {tertiaryHref && tertiaryLabel && (
        <Link to={tertiaryHref} className="mt-6 inline-block wcg-link text-small wcg-focus">
          {tertiaryLabel}
        </Link>
      )}
    </section>
  )
}

/** Horizontal process line, e.g. Idea → Brand → Product → Business. */
export function ProcessLine({ steps, label }: { steps: string[]; label?: string }) {
  return (
    <div>
      {label && <p className="wcg-meta mb-3">{label}</p>}
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-2">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className="wcg-caption font-mono text-charcoal border border-mineral bg-paper px-2 py-1">
              {step}
            </span>
            {i < steps.length - 1 && (
              <span className="text-muted-light text-caption" aria-hidden="true">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * Vertical process line for multi-stage pipelines where each stage needs a
 * description. Reads as a sequence on mobile without horizontal overflow.
 */
export function StageLadder({
  stages,
  label,
}: {
  stages: { id: string; name: string; description: string }[]
  label?: string
}) {
  return (
    <div>
      {label && <p className="wcg-meta mb-4">{label}</p>}
      <ol className="border-t border-mineral">
        {stages.map((stage, i) => (
          <li
            key={stage.id}
            className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-6 border-b border-mineral items-baseline"
          >
            <span className="md:col-span-1 wcg-meta">{String(i + 1).padStart(2, '0')}</span>
            <span className="md:col-span-4 font-display text-lg text-ink">{stage.name}</span>
            <span className="md:col-span-7 wcg-body text-muted text-sm">{stage.description}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * Dense keyword grid. Used where a list of capabilities is the content and
 * prose would only dilute it.
 */
export function TermGrid({
  items,
  columns = 4,
  className = '',
}: {
  items: string[]
  columns?: 2 | 3 | 4
  className?: string
}) {
  const columnClass =
    columns === 2
      ? 'sm:grid-cols-2'
      : columns === 3
        ? 'sm:grid-cols-2 lg:grid-cols-3'
        : 'sm:grid-cols-2 lg:grid-cols-4'

  return (
    <ul className={`grid grid-cols-1 ${columnClass} gap-x-8 gap-y-0 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="wcg-caption font-mono text-charcoal border-b border-mineral py-2.5"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
