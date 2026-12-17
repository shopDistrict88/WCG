import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import { Rule, RecordLabel } from '../../components/wcg/ArchiveComponents'
import {
  LivingDivisionCard,
  LivingSubNav,
  LivingParentNote,
  LivingFooterBar,
  LivingCTA,
  PhaseTimeline,
  DivisionStatusBadge,
} from '../../components/wcg/living'
import { getCorePageSeo } from '../../seo/pages'
import {
  livingDivisions,
  livingMeta,
  livingPhases,
  livingStory,
  livingLegalNote,
} from '../../content/living'

const seo = getCorePageSeo('living')

export default function LivingPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'Industries', href: '/industries' },
            { label: 'WCG Living' },
          ]}
        />

        <LivingSubNav current="/living" />

        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>{livingMeta.name}</RecordLabel>
            <RecordLabel>{livingMeta.descriptor}</RecordLabel>
            <DivisionStatusBadge status="active" label={livingMeta.phaseLabel} />
          </div>

          <p className="wcg-meta mb-4">WCG-LIVING / 001</p>
          <h1 className="wcg-display text-balance max-w-4xl">{seo.h1}</h1>
          <p className="mt-8 wcg-body text-muted max-w-2xl">
            WCG Living is Wilson Collective Group&apos;s housing and residential division. We are
            beginning by helping developers, builders, operators, and residential companies create
            stronger property brands, digital experiences, and content. Over time, WCG Living will
            expand into property ownership, residential technology, and development.
          </p>

          <LivingParentNote className="mt-6" />

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/living/contact" className="wcg-btn-primary wcg-focus">
              Work With WCG Living
            </Link>
            <Link to="/living/vision" className="wcg-btn-secondary wcg-focus">
              Explore the Vision
            </Link>
          </div>

          <p className="mt-8 wcg-caption text-muted max-w-xl">{livingMeta.market}</p>
        </header>

        <section className="mb-16">
          <RecordLabel>Available Now</RecordLabel>
          <h2 className="wcg-heading mt-2 mb-3">WCG Living Studio</h2>
          <p className="wcg-body text-muted max-w-2xl mb-8">
            The currently available part of WCG Living: creative and digital services for apartment
            communities, multifamily properties, developers, builders, and residential companies.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LivingDivisionCard division={livingDivisions[0]} />
            <div className="border border-mineral p-6 md:p-8 flex flex-col justify-between">
              <div>
                <p className="wcg-meta mb-3">Status System</p>
                <h3 className="font-display text-xl text-ink">What is available vs. planned</h3>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-3">
                    <DivisionStatusBadge status="active" label="Available Now" />
                    <span className="wcg-caption text-charcoal pt-0.5">WCG Living Studio</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <DivisionStatusBadge status="planned" />
                    <span className="wcg-caption text-charcoal pt-0.5">
                      Properties / Technology / Development
                    </span>
                  </li>
                </ul>
              </div>
              <Link to="/living/studio" className="mt-8 wcg-link text-small wcg-focus">
                See Studio services →
              </Link>
            </div>
          </div>
        </section>

        <Rule className="my-4" />

        <section className="wcg-section-tight">
          <div className="mb-10">
            <RecordLabel>Long-Term Structure</RecordLabel>
            <h2 className="wcg-heading mt-2">The WCG Living System</h2>
            <p className="mt-3 wcg-body text-muted max-w-2xl">
              WCG Living is being built as a system: starting with Studio, then expanding into
              ownership, technology, residential concepts, and development. Future areas are labeled
              honestly.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {livingDivisions.map((division) => (
              <LivingDivisionCard key={division.id} division={division} />
            ))}
          </div>
        </section>

        <Rule className="my-4" />

        <section className="wcg-section-tight">
          <RecordLabel>Roadmap</RecordLabel>
          <h2 className="wcg-heading mt-2 mb-8">Built in Phases</h2>
          <PhaseTimeline phases={livingPhases} />
        </section>

        <Rule className="my-4" />

        <section className="wcg-section-tight">
          <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4">
            <RecordLabel>About WCG Living</RecordLabel>
            <RecordLabel>{livingMeta.location}</RecordLabel>
          </div>
          <h2 className="wcg-title text-balance max-w-3xl">
            Housing is where many of those worlds come together.
          </h2>
          <p className="mt-4 wcg-body text-muted max-w-2xl">
            A residential property is simultaneously architecture, design, technology, hospitality,
            community, business, and brand.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 wcg-caption font-mono mb-8">
            <span>Ref. {livingMeta.recordId}</span>
            <span>Updated {livingMeta.lastUpdated}</span>
          </div>
          <div className="wcg-reading space-y-5">
            {livingStory.paragraphs.map((para) => (
              <p key={para.slice(0, 32)} className="wcg-body text-muted">
                {para}
              </p>
            ))}
          </div>
          <p className="mt-8 wcg-caption text-muted max-w-2xl">{livingLegalNote}</p>
        </section>

        <section className="my-16 py-16 md:py-24 border-y border-mineral text-center">
          <p className="wcg-display text-balance max-w-3xl mx-auto">
            Today, we help tell the story of where people live.
          </p>
          <p className="mt-6 wcg-display text-balance max-w-3xl mx-auto text-muted">
            Tomorrow, we want to help build those places.
          </p>
          <p className="mt-10 wcg-caption text-muted">
            WCG Living is being developed in phases through Wilson Collective Group.
          </p>
        </section>

        <LivingCTA
          title="Building Something Residential?"
          body="If you're developing, operating, designing, renovating, or launching a residential property, WCG Living Studio may be able to help."
          primaryHref="/living/contact"
          primaryLabel="Start a Project"
          secondaryHref="/living/studio"
          secondaryLabel="Explore Studio"
          tertiaryHref="/living/vision"
          tertiaryLabel="View the WCG Living Roadmap →"
        />

        <LivingFooterBar />
      </div>
    </>
  )
}
