import { Link } from 'react-router-dom'
import type { BreadcrumbItem } from '../../seo/types'
import { JsonLd } from './JsonLd'
import { breadcrumbSchema } from '../../seo/structured-data'

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  includeSchema?: boolean
  className?: string
}

export default function Breadcrumbs({
  items,
  includeSchema = true,
  className = '',
}: BreadcrumbsProps) {
  const schemaItems = items.map((item) => ({
    name: item.label,
    url: item.href,
  }))

  return (
    <>
      {includeSchema && <JsonLd data={breadcrumbSchema(schemaItems)} />}
      <nav aria-label="Breadcrumb" className={`wcg-caption font-mono text-muted mb-6 ${className}`}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map((item, i) => (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="text-muted-light">/</span>}
              {item.href && i < items.length - 1 ? (
                <Link to={item.href} className="wcg-link text-small wcg-focus">
                  {item.label}
                </Link>
              ) : (
                <span className={i === items.length - 1 ? 'text-charcoal' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
