import { Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import Breadcrumbs from '../components/wcg/Breadcrumbs'
import { PageHeader, RecordLabel } from '../components/wcg/ArchiveComponents'
import { DivisionStatusBadge } from '../components/wcg/living'
import BuildStatusBadge from '../components/wcg/BuildStatusBadge'
import { getCorePageSeo } from '../seo/pages'
import { industries } from '../content/industries'
import { siteMeta } from '../content/site'

const seo = getCorePageSeo('industries')

export default function IndustriesPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'Industries' },
          ]}
        />

        <PageHeader
          metadata={['Industries', siteMeta.documentEdition]}
          title="Where WCG operates"
          subtitle="Wilson Collective Group builds across multiple industries under one parent company. Status labels say how far each field has actually gone. A listed industry is not a claim that it is fully operating."
          recordId="IN-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <div className="space-y-0">
          {industries.map((industry) => {
            const inner = (
              <>
                <div className="md:col-span-2 wcg-meta">{industry.number}</div>
                <div className="md:col-span-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-xl md:text-2xl text-ink">{industry.name}</h2>
                    {industry.status ? (
                      <BuildStatusBadge status={industry.status} label={industry.badge} />
                    ) : industry.badge ? (
                      <DivisionStatusBadge status="active" label={industry.badge} />
                    ) : null}
                  </div>
                </div>
                <div className="md:col-span-6">
                  <p className="wcg-body text-muted">{industry.description}</p>
                  {industry.cta && industry.href && (
                    <span className="mt-4 inline-block wcg-link text-small">{industry.cta}</span>
                  )}
                </div>
              </>
            )

            const className =
              'wcg-anchor grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-10 border-t border-mineral items-start'

            if (industry.href && !industry.href.startsWith('/industries#')) {
              return (
                <Link key={industry.id} id={industry.id} to={industry.href} className={`${className} no-underline hover:bg-paper-warm/50 transition-colors wcg-focus -mx-[var(--space-inline)] px-[var(--space-inline)]`}>
                  {inner}
                </Link>
              )
            }

            return (
              <div key={industry.id} id={industry.id} className={className}>
                {inner}
              </div>
            )
          })}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="border border-mineral bg-paper-warm p-8 md:p-10">
            <RecordLabel>In Development</RecordLabel>
            <h2 className="wcg-heading mt-3">WCG Sports</h2>
            <p className="mt-4 wcg-body text-muted">
              Competition, athletes, events, and media: beginning with 3v3 basketball, 5v5 soccer,
              and 7v7 football. No events are scheduled.
            </p>
            <Link to="/sports" className="mt-6 inline-flex wcg-btn-primary wcg-focus">
              Explore WCG Sports
            </Link>
          </div>

          <div className="border border-mineral bg-paper-warm p-8 md:p-10">
            <RecordLabel>In Development</RecordLabel>
            <h2 className="wcg-heading mt-3">WCG Entertainment</h2>
            <p className="mt-4 wcg-body text-muted">
              Talent, media, production, and intellectual property: 34 directions across music,
              film, creators, live events, fashion, and digital media, beginning with a limited
              artist development pilot.
            </p>
            <Link to="/entertainment" className="mt-6 inline-flex wcg-btn-primary wcg-focus">
              Explore WCG Entertainment
            </Link>
          </div>

          <div className="border border-mineral bg-paper-warm p-8 md:p-10">
            <RecordLabel>Active</RecordLabel>
            <h2 className="wcg-heading mt-3">WCG Living</h2>
            <p className="mt-4 wcg-body text-muted">
              Housing, property branding, residential experiences, and a long-term path toward
              ownership and development: beginning with Studio services that are available now.
            </p>
            <Link to="/living" className="mt-6 inline-flex wcg-btn-primary wcg-focus">
              Explore WCG Living
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
