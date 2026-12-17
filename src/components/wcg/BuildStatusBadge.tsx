import type { BuildStatus } from '../../content/build-status'
import { buildStatusMeta } from '../../content/build-status'

/**
 * The company-wide status badge.
 *
 * Only the two statuses that mean "happening right now" carry the live dot.
 * That signal loses its meaning the moment a Future item gets one.
 */
const statusClassMap: Record<BuildStatus, string> = {
  live: 'wcg-status--active',
  active: 'wcg-status--active',
  'in-production': 'wcg-status--in-production',
  'in-development': 'wcg-status--in-development',
  'coming-soon': 'wcg-status--in-development',
  future: 'wcg-status--paused',
  'long-term': 'wcg-status--paused',
  exploring: 'wcg-status--research',
}

const LIVE_DOT: BuildStatus[] = ['live', 'in-production']

interface BuildStatusBadgeProps {
  status: BuildStatus
  className?: string
  label?: string
}

export default function BuildStatusBadge({
  status,
  className = '',
  label,
}: BuildStatusBadgeProps) {
  const meta = buildStatusMeta[status]
  return (
    <span className={`wcg-status ${statusClassMap[status]} ${className}`}>
      {LIVE_DOT.includes(status) && <span className="wcg-status-dot" aria-hidden="true" />}
      {label ?? meta.label}
    </span>
  )
}

export { BuildStatusBadge }
