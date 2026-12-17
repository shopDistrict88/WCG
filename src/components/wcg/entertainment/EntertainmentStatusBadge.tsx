import type { EntertainmentStatus } from '../../../content/entertainment/types'
import { entertainmentStatusMeta } from '../../../content/entertainment'

/**
 * Four visually distinct states. Pilot carries the live dot because it is the
 * only status that means "running right now, deliberately small".
 */
const statusClassMap: Record<EntertainmentStatus, string> = {
  active: 'wcg-status--active',
  pilot: 'wcg-status--in-production',
  developing: 'wcg-status--in-development',
  future: 'wcg-status--paused',
}

interface EntertainmentStatusBadgeProps {
  status: EntertainmentStatus
  className?: string
  label?: string
}

export function EntertainmentStatusBadge({
  status,
  className = '',
  label,
}: EntertainmentStatusBadgeProps) {
  const meta = entertainmentStatusMeta[status]
  return (
    <span className={`wcg-status ${statusClassMap[status]} ${className}`}>
      {status === 'pilot' && <span className="wcg-status-dot" aria-hidden="true" />}
      {label ?? meta.label}
    </span>
  )
}
