import { Link } from 'react-router-dom'
import { footerColumns, primaryNav } from '../content/navigation'
import { siteMeta } from '../content/site'
import { siteRoutes } from '../content/site-routes'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-mineral bg-paper mt-auto">
      <div className="wcg-container py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-12 md:pb-16 border-b border-mineral">
          <div className="lg:col-span-4">
            <Link
              to={siteRoutes.home}
              className="font-display text-2xl text-ink hover:opacity-60 transition-opacity duration-150 wcg-focus"
            >
              {siteMeta.shortName}
            </Link>
            <p className="mt-4 wcg-body text-muted max-w-sm">
              {siteMeta.tagline}
              <span className="text-muted-light"> · </span>
              {siteMeta.location}
            </p>
            <p className="mt-6 wcg-caption text-muted max-w-sm">
              {siteMeta.legalName}
            </p>
            <div className="mt-8 flex flex-col gap-2">
              <a
                href={`mailto:${siteMeta.email}`}
                className="wcg-link text-small wcg-focus"
              >
                {siteMeta.email}
              </a>
              <a
                href={siteMeta.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="wcg-link text-small wcg-focus"
              >
                Instagram
              </a>
            </div>
          </div>

          <nav aria-label="Primary" className="lg:col-span-8 lg:pt-2">
            <p className="wcg-meta mb-5">Site</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-ink hover:opacity-60 transition-opacity duration-150 wcg-focus"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <nav
          aria-label="Footer"
          className="mt-12 md:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-x-6 gap-y-10"
        >
          {footerColumns.map((column) => (
            <div key={column.label}>
              {column.href ? (
                <Link
                  to={column.href}
                  className="wcg-meta inline-block mb-4 hover:text-ink transition-colors duration-150 wcg-focus"
                >
                  {column.label}
                </Link>
              ) : (
                <p className="wcg-meta mb-4">{column.label}</p>
              )}
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={`${column.label}-${link.href}-${link.label}`}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted hover:text-ink transition-colors duration-150 wcg-focus"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-14 md:mt-16 pt-8 border-t border-mineral flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <p className="wcg-caption text-muted-light">
            {siteMeta.legalName} · {siteMeta.location} · {year}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 wcg-caption text-muted-light">
            <Link to="/editorial-policy" className="hover:text-ink wcg-focus">
              Editorial Policy
            </Link>
            <Link to="/directory" className="hover:text-ink wcg-focus">
              Directory
            </Link>
            <Link to="/contact" className="hover:text-ink wcg-focus">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
