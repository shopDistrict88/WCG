import { Link } from 'react-router-dom'
import type { Venture } from '../../../content/types'
import { divergentEditorial, novaExhibition } from '../../../content/ventures/divergent'
import { statusLabels } from '../../../content/site'

interface DivergentHomeFeatureProps {
  venture: Venture
}

export default function DivergentHomeFeature({ venture }: DivergentHomeFeatureProps) {
  return (
    <article className="ds-home">
      <div className="ds-home-mark">
        <p>Divergent</p>
        <p>Studios</p>
      </div>
      <div className="ds-home-copy">
        <p>{divergentEditorial.disciplineLabel}</p>
        <p>{statusLabels[venture.status] ?? 'In Development'}</p>
        <p>{novaExhibition.reference}</p>
        <p>{venture.shortDescription}</p>
        <Link to={`/ventures/${venture.slug}`}>View the studio</Link>
      </div>
    </article>
  )
}
