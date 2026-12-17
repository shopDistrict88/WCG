import { Link } from 'react-router-dom'
import type { LivingConceptStudy } from '../../../content/living/types'
import { DivisionStatusBadge } from './DivisionStatusBadge'

export function ConceptDisclaimer({ children }: { children: React.ReactNode }) {
  return (
    <p className="wcg-caption text-muted border border-mineral bg-paper-warm p-4 leading-relaxed">
      {children}
    </p>
  )
}

interface LivingProjectCardProps {
  study: LivingConceptStudy
}

export function LivingProjectCard({ study }: LivingProjectCardProps) {
  return (
    <Link
      to={`/living/work#${study.slug}`}
      className="block border border-mineral p-6 md:p-8 hover:border-accent hover:bg-paper-warm/50 transition-colors wcg-focus no-underline"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="wcg-meta">{study.code}</span>
        <DivisionStatusBadge status="concept" label={study.statusLabel} />
      </div>
      <h3 className="font-display text-xl text-ink">{study.title}</h3>
      <p className="mt-3 wcg-caption text-muted line-clamp-3">{study.overview}</p>
      <span className="mt-5 inline-block wcg-link text-small">View study →</span>
    </Link>
  )
}

interface LivingCTAProps {
  title: string
  body: string
  primaryHref: string
  primaryLabel: string
  secondaryHref?: string
  secondaryLabel?: string
  tertiaryHref?: string
  tertiaryLabel?: string
}

export function LivingCTA({
  title,
  body,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  tertiaryHref,
  tertiaryLabel,
}: LivingCTAProps) {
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
