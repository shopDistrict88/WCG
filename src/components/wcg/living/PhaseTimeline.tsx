import type { LivingPhase } from '../../../content/living/types'
import { DivisionStatusBadge } from './DivisionStatusBadge'

interface PhaseTimelineProps {
  phases: LivingPhase[]
}

export function PhaseTimeline({ phases }: PhaseTimelineProps) {
  return (
    <ol className="space-y-0">
      {phases.map((phase, i) => (
        <li
          key={phase.id}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-8 border-t border-mineral"
        >
          <div className="md:col-span-2">
            <span className="font-display text-3xl md:text-4xl text-ink/20 tracking-tight">
              {phase.number}
            </span>
          </div>
          <div className="md:col-span-3">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h3 className="font-display text-xl text-ink">{phase.name}</h3>
              <DivisionStatusBadge
                status={phase.status}
                label={phase.status === 'active' ? 'Now' : undefined}
              />
            </div>
            <p className="wcg-meta">Phase {phase.number}</p>
          </div>
          <div className="md:col-span-7">
            <p className="wcg-body text-muted">{phase.description}</p>
            {phase.highlights && (
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                {phase.highlights.map((h) => (
                  <li key={h} className="wcg-caption font-mono text-charcoal">
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {i === phases.length - 1 && <span className="sr-only">End of phase roadmap</span>}
        </li>
      ))}
    </ol>
  )
}
