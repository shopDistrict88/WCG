import { Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import { primaryNav } from '../content/navigation'

/** Branded 404: noindex; not included in sitemap. */
export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Wilson Collective Group"
        description="The requested page could not be found on the Wilson Collective Group website."
        path="/404"
        titleAsIs
        noIndex
        noFollow
      />
      <div className="wcg-container wcg-section max-w-xl">
        <p className="wcg-meta mb-4">404</p>
        <h1 className="wcg-display text-balance">This page is not in the record.</h1>
        <p className="mt-6 wcg-body text-muted">
          The URL may be outdated, mistyped, or no longer public. Use the links below to continue.
        </p>
        <nav aria-label="Helpful links" className="mt-10 flex flex-wrap gap-x-5 gap-y-2 wcg-caption">
          {primaryNav.map((item) => (
            <Link key={item.href} to={item.href} className="wcg-link wcg-focus">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  )
}
