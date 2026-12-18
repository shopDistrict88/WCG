import { Link } from 'react-router-dom'
import type { Venture } from '../../../content/types'
import { bithxrEditorial } from '../../../content/ventures/bithxr'
import { statusLabels } from '../../../content/site'

interface BithxrHomeFeatureProps {
  venture: Venture
}

export default function BithxrHomeFeature({ venture }: BithxrHomeFeatureProps) {
  return (
    <article className="bithxr-home">
      <div className="bithxr-home-mark">
        <p>{bithxrEditorial.wordmark}</p>
        <p>{bithxrEditorial.legalName}</p>
      </div>
      <div className="bithxr-home-copy">
        <p>
          {bithxrEditorial.categoryLabel}
          <span aria-hidden="true"> / </span>
          {statusLabels[venture.status] ?? 'In Development'}
        </p>
        <p>{venture.shortDescription}</p>
        <Link to={`/ventures/${venture.slug}`} className="bithxr-link">
          View the venture
        </Link>
      </div>
    </article>
  )
}
