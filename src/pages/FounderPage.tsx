import { Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import Breadcrumbs from '../components/wcg/Breadcrumbs'
import { PageHeader, Rule } from '../components/wcg/ArchiveComponents'
import { getCorePageSeo } from '../seo/pages'
import { founderProfileSchema } from '../seo/structured-data'
import { seoConfig } from '../seo/config'
import { siteMeta } from '../content/site'
import { founderInfo } from '../content/company'
import {
  founderPageIntro,
  founderPageSections,
  founderJournalLinks,
} from '../content/founder-page'

const seo = getCorePageSeo('founder')

export default function FounderPage() {
  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={founderProfileSchema()}
      />

      <article className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'Founder' },
          ]}
        />

        <PageHeader
          metadata={['Founder Record', siteMeta.documentEdition]}
          title={seo.h1}
          subtitle={founderPageIntro}
          recordId="FD-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <div className="max-w-3xl wcg-reading space-y-12">
          {founderPageSections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="wcg-heading text-xl mb-4">{section.title}</h2>
              <div className="space-y-4 wcg-body text-charcoal">
                {section.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="mt-12 max-w-3xl border border-mineral p-6 bg-paper-warm">
          <p className="wcg-meta mb-2">Author</p>
          <p className="font-display text-lg text-ink">{seoConfig.founder.name}</p>
          <p className="mt-1 wcg-caption text-muted">
            Founder, {siteMeta.legalName} · {seoConfig.location.display}
          </p>
          <p className="mt-4 wcg-body text-muted">
            Journal entries by Devin Wilson are marked{' '}
            <strong className="text-charcoal font-medium">Editorial Review Required</strong> until
            reviewed as exact personal words.
          </p>
          <ul className="mt-4 space-y-2">
            {founderJournalLinks.map((link) => (
              <li key={link.slug}>
                <Link to={`/journal/${link.slug}`} className="wcg-link text-small wcg-focus">
                  {link.label} →
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <Rule className="my-10" />

        <nav aria-label="Related pages" className="max-w-3xl">
          <h2 className="wcg-meta mb-4">Explore WCG</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 wcg-caption">
            {[
              { href: '/company', label: 'Company' },
              { href: '/ventures', label: 'Ventures' },
              { href: '/ventures/district88', label: 'District88 venture record' },
              { href: '/ventures/wcg-hq-os', label: 'WCG HQ OS' },
              { href: '/ventures/willa', label: 'Willa' },
              { href: '/journal', label: 'WCG Journal' },
              { href: '/archive', label: 'Historical Archive' },
              { href: '/current-work', label: 'Current Work' },
              { href: '/partnerships', label: 'Partnerships' },
            ].map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="wcg-link wcg-focus">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 border border-mineral p-5">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 wcg-caption">
            <div>
              <dt className="wcg-meta mb-1">Disciplines</dt>
              <dd className="flex flex-wrap gap-2">
                {founderInfo.disciplines.map((d) => (
                  <span key={d} className="border border-mineral px-2 py-0.5 text-caption">
                    {d}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="wcg-meta mb-1">Location</dt>
              <dd className="text-ink">{founderInfo.location}</dd>
            </div>
          </dl>
        </div>
      </article>
    </>
  )
}
