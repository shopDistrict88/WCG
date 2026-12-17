import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import {
  LivingSubNav,
  LivingParentNote,
  LivingFooterBar,
  LivingServiceGrid,
  LivingCTA,
  DivisionStatusBadge,
} from '../../components/wcg/living'
import { getCorePageSeo } from '../../seo/pages'
import {
  livingClientTypes,
  livingDifferentiators,
  livingMeta,
  livingPackages,
  livingServices,
} from '../../content/living'

const seo = getCorePageSeo('livingStudio')

export default function LivingStudioPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'WCG Living', href: '/living' },
            { label: 'Studio' },
          ]}
        />

        <LivingSubNav current="/living/studio" />

        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>WCG Living Studio</RecordLabel>
            <DivisionStatusBadge status="active" label="Active Now" />
          </div>
          <h1 className="wcg-display text-balance max-w-4xl">{seo.h1}</h1>
          <p className="mt-8 wcg-body text-muted max-w-2xl">
            WCG Living Studio works with residential properties, builders, developers, and housing
            companies to strengthen how they look, communicate, launch, and grow.
          </p>
          <LivingParentNote className="mt-6" />
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/living/contact" className="wcg-btn-primary wcg-focus">
              Start a Project
            </Link>
            <a href="#services" className="wcg-btn-secondary wcg-focus">
              View Services
            </a>
          </div>
          <p className="mt-8 wcg-caption text-muted">{livingMeta.market}</p>
        </header>

        <section className="mb-16">
          <RecordLabel>Positioning</RecordLabel>
          <h2 className="wcg-heading mt-2 mb-6">A Property Is Still a Brand.</h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <p className="wcg-body text-muted">
                People don&apos;t experience housing only through floorplans and pricing. They
                experience the website, the photography, the signage, the lobby, the amenities, the
                communication, the story, and the feeling of the community.
              </p>
              <p className="wcg-body text-muted">
                WCG Living Studio treats all of those elements as one connected brand experience.
              </p>
            </div>
            <ul className="lg:col-span-5 space-y-3 wcg-caption text-charcoal font-mono">
              {[
                'the website',
                'the photography',
                'the signage',
                'the lobby',
                'the amenities',
                'the communication',
                'the story',
                'the feeling of the community',
              ].map((item) => (
                <li key={item} className="border-b border-mineral pb-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Rule />

        <section id="services" className="wcg-section-tight scroll-mt-24">
          <RecordLabel>Services</RecordLabel>
          <h2 className="wcg-heading mt-2 mb-3">What Studio Delivers</h2>
          <p className="wcg-body text-muted max-w-2xl mb-10">
            Service categories for residential companies. We design and communicate: we do not
            provide brokerage or legal leasing services.
          </p>
          <LivingServiceGrid services={livingServices} />
        </section>

        <Rule />

        <section className="wcg-section-tight">
          <RecordLabel>Engagements</RecordLabel>
          <h2 className="wcg-heading mt-2 mb-3">Starting Points</h2>
          <p className="wcg-body text-muted max-w-2xl mb-4">
            Starting prices that vary by property size, scope, travel, production requirements, and
            ongoing needs. These are consultative scopes: not rigid e-commerce packages.
          </p>
          <p className="wcg-caption text-muted mb-10">
            Pricing is based on property size, scope, travel, production requirements, and ongoing
            needs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {livingPackages.map((pkg) => (
              <article key={pkg.id} className="border border-mineral p-6 flex flex-col">
                <h3 className="font-display text-lg text-ink">{pkg.name}</h3>
                <p className="mt-2 font-mono text-sm text-charcoal">Starting around {pkg.priceLabel}</p>
                <p className="mt-4 wcg-caption text-muted flex-1">{pkg.description}</p>
                <ul className="mt-5 space-y-1.5">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="wcg-caption text-charcoal">
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/living/contact" className="mt-6 wcg-link text-small wcg-focus">
                  Request Scope →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <Rule />

        <section className="wcg-section-tight">
          <RecordLabel>Clients</RecordLabel>
          <h2 className="wcg-heading mt-2 mb-8">Built for the Residential Industry</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-mineral border border-mineral">
            {livingClientTypes.map((client) => (
              <div key={client.id} className="bg-paper p-5">
                <p className="wcg-caption text-charcoal">{client.name}</p>
              </div>
            ))}
          </div>
        </section>

        <Rule />

        <section className="wcg-section-tight">
          <h2 className="wcg-heading mb-10">How We Work Across a Property</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {livingDifferentiators.map((item) => (
              <div key={item.id}>
                <h3 className="font-display text-lg text-ink">{item.title}</h3>
                <p className="mt-3 wcg-body text-muted text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <LivingCTA
          title="Ready to strengthen a property brand?"
          body="Tell us about the community, development, or residential company you're working on."
          primaryHref="/living/contact"
          primaryLabel="Start a Project"
          secondaryHref="/living/work"
          secondaryLabel="View Work"
        />

        <LivingFooterBar />
      </div>
    </>
  )
}
