import type { VentureStatus } from '../../content/types'
import { statusLabels } from '../../content/site'

const statusClassMap: Record<VentureStatus, string> = {
  active: 'wcg-status--active',
  'in-production': 'wcg-status--in-production',
  'in-development': 'wcg-status--in-development',
  research: 'wcg-status--research',
  'pre-launch': 'wcg-status--in-development',
  sampling: 'wcg-status--in-development',
  prototype: 'wcg-status--research',
  'internal-testing': 'wcg-status--research',
  'client-development': 'wcg-status--in-development',
  paused: 'wcg-status--paused',
  archived: 'wcg-status--archived',
  evolving: 'wcg-status--research',
}

interface VentureStatusBadgeProps {
  status: VentureStatus
  className?: string
}

export default function VentureStatusBadge({ status, className = '' }: VentureStatusBadgeProps) {
  return (
    <span className={`wcg-status ${statusClassMap[status]} ${className}`}>
      {status === 'in-production' && (
        <span className="wcg-status-dot" aria-hidden="true" />
      )}
      {statusLabels[status]}
    </span>
  )
}

interface RecordLabelProps {
  children: React.ReactNode
  className?: string
}

export function RecordLabel({ children, className = '' }: RecordLabelProps) {
  return <span className={`wcg-meta ${className}`}>{children}</span>
}

interface MetadataRowProps {
  items: { label: string; value: string }[]
}

export function MetadataRow({ items }: MetadataRowProps) {
  return (
    <dl className="wcg-metadata-row">
      {items.map((item) => (
        <div key={item.label} className="flex gap-2">
          <dt className="text-muted-light">{item.label}</dt>
          <dd className="text-charcoal">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

interface PageHeaderProps {
  metadata?: string[]
  title: string
  subtitle?: string
  recordId?: string
  lastUpdated?: string
}

export function PageHeader({ metadata, title, subtitle, recordId, lastUpdated }: PageHeaderProps) {
  return (
    <header className="wcg-record-header">
      {metadata && metadata.length > 0 && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4">
          {metadata.map((item) => (
            <RecordLabel key={item}>{item}</RecordLabel>
          ))}
        </div>
      )}
      <h1 className="wcg-title text-balance">{title}</h1>
      {subtitle && <p className="mt-4 wcg-body text-muted max-w-2xl">{subtitle}</p>}
      {(recordId || lastUpdated) && (
        <div className="mt-6 flex flex-wrap gap-4 wcg-caption font-mono">
          {recordId && <span>Ref. {recordId}</span>}
          {lastUpdated && <span>Updated {lastUpdated}</span>}
        </div>
      )}
    </header>
  )
}

interface RuleProps {
  variant?: 'full' | 'accent'
  className?: string
}

export function Rule({ variant = 'full', className = '' }: RuleProps) {
  return (
    <hr
      className={`border-0 ${variant === 'accent' ? 'wcg-rule-accent' : 'wcg-rule'} ${className}`}
      aria-hidden="true"
    />
  )
}

interface PlaceholderMediaProps {
  label: string
  aspectRatio?: string
  className?: string
  style?: React.CSSProperties
}

export function PlaceholderMedia({
  label,
  aspectRatio = '16/9',
  className = '',
  style,
}: PlaceholderMediaProps) {
  return (
    <div
      className={`wcg-placeholder ${className}`}
      style={{ aspectRatio, ...style }}
      role="img"
      aria-label={`Placeholder: ${label}`}
    >
      {label}
    </div>
  )
}
