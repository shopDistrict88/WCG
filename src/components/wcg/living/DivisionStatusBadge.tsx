import type { LivingStatus } from '../../../content/living/types'
import { livingStatusMeta } from '../../../content/living'

const statusClassMap: Record<LivingStatus, string> = {
  active: 'wcg-status--active',
  pilot: 'wcg-status--in-development',
  'in-development': 'wcg-status--in-development',
  planned: 'wcg-status--research',
  'long-term': 'wcg-status--paused',
  concept: 'wcg-status--research',
  next: 'wcg-status--in-development',
}

interface DivisionStatusBadgeProps {
  status: LivingStatus
  className?: string
  label?: string
}

export function DivisionStatusBadge({ status, className = '', label }: DivisionStatusBadgeProps) {
  const meta = livingStatusMeta[status]
  return (
    <span className={`wcg-status ${statusClassMap[status]} ${className}`}>
      {label ?? meta?.label ?? status}
    </span>
  )
}
