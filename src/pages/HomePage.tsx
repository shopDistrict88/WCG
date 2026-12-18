import { Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import { RecordLabel, Rule } from '../components/wcg/ArchiveComponents'
import {
  VentureIndexRow,
  BeliefItem,
  CurrentWorkRow,
} from '../components/wcg/VentureComponents'
import { JournalIndexRow } from '../components/wcg/JournalComponents'
import { DivisionStatusBadge } from '../components/wcg/living'
import BuildStatusBadge from '../components/wcg/BuildStatusBadge'
import { getCorePageSeo } from '../seo/pages'
import { homePageSchema } from '../seo/structured-data'
import { siteMeta } from '../content/site'
import { companyBeliefs, companyBrief, operatingStages } from '../content/company'
import { ventures } from '../content/ventures'
import { currentWork, capabilityGroups } from '../content/capabilities'
import { getJournalIndex } from '../content/journal'
import BithxrHomeFeature from '../components/wcg/ventures/BithxrHomeFeature'
import DivergentHomeFeature from '../components/wcg/ventures/DivergentHomeFeature'
import { industries } from '../content/industries'
import { ecosystemAreas, ecosystemStatement, sportsFeature } from '../content/ecosystem'
import { primaryNav } from '../content/navigation'
import { buildingIntro } from '../content/building'
import { partnershipTypes, partnershipsIntro } from '../content/partnerships'
import { servicePages } from '../content/growth/pages'

export default function HomePage() {
  const seo = getCorePageSeo('home')
  const featuredVentures = ventures.filter((v) => v.prominence === 'primary')
  const indexVentures = ventures.filter((v) => v.prominence !== 'primary')
  const recentJournal = getJournalIndex('all').slice(0, 3)

  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={homePageSchema()}
      />

      {/* 14.1 Opening Statement */}
      <section className="wcg-section border-b border-mineral">
        <div className="wcg-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8">
                <RecordLabel>{siteMeta.legalName}</RecordLabel>
                <RecordLabel>Independent Venture Studio</RecordLabel>
                <RecordLabel>{siteMeta.location}</RecordLabel>
              </div>

              <h1 className="wcg-display text-balance max-w-3xl">
                {seo.h1}
              </h1>

              <p className="mt-8 wcg-body text-muted max-w-xl">
                Wilson Collective Group is an independent venture studio in Raleigh, founded by{' '}
                <Link to="/founder" className="wcg-link wcg-focus">{siteMeta.founder}</Link>.
                The company develops its own brands and products, and it takes selected client work
                in websites, identity, software, and creative development.
              </p>

              <div className="mt-8 flex flex-wrap gap-4 wcg-caption font-mono text-muted">
                <span>Founder: {siteMeta.founder}</span>
                <span>Est. multiple ventures, one ecosystem</span>
              </div>

              <nav aria-label="Primary site sections" className="mt-10 flex flex-wrap gap-x-5 gap-y-2 wcg-caption">
                {primaryNav.map((item) => (
                  <Link key={item.href} to={item.href} className="wcg-link wcg-focus">
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-5">
              <figure>
                <img
                  src="/images/wcg-company-visual.png"
                  alt="Wilson Collective Group office entrance at night, Raleigh, North Carolina"
                  className="w-full border border-mineral object-cover"
                  style={{ aspectRatio: '4/5' }}
                />
                <figcaption className="mt-2 wcg-caption text-muted-light">
                  {siteMeta.location}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 14.2 Current Company Brief */}
      <section className="wcg-section-tight bg-paper-warm border-b border-mineral">
        <div className="wcg-container">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="wcg-heading">Current Company Brief</h2>
            <RecordLabel>As of {siteMeta.siteRevision}</RecordLabel>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companyBrief.focusAreas.map((area) => (
              <div key={area.label}>
                <h3 className="wcg-meta mb-3">{area.label}</h3>
                <ul className="space-y-1">
                  {area.items.map((item) => (
                    <li key={item} className="wcg-caption text-charcoal">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link to="/building" className="wcg-link text-small wcg-focus">
              Building
            </Link>
          </div>
        </div>
      </section>

      <section className="wcg-section border-b border-mineral">
        <div className="wcg-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <RecordLabel>Services</RecordLabel>
              <h2 className="wcg-heading mt-2">Work a client can ask for</h2>
              <p className="mt-3 wcg-caption text-muted max-w-lg">
                These are separate from the ventures. A venture page is the company’s own project. A service page is something that can be scoped.
              </p>
            </div>
            <Link to="/services" className="wcg-btn-secondary wcg-focus shrink-0">
              All services
            </Link>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {servicePages.map((service) => (
              <li key={service.path} className="border-t border-mineral py-5">
                <Link to={service.path} className="wcg-link wcg-focus font-display text-xl text-ink">
                  {service.kicker}
                </Link>
                <p className="mt-2 wcg-caption text-muted">{service.h1}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section className="wcg-section border-b border-mineral">
        <div className="wcg-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <RecordLabel>Industries</RecordLabel>
              <h2 className="wcg-heading mt-2">Where WCG operates</h2>
              <p className="mt-3 wcg-caption text-muted max-w-lg">
                Sports, entertainment, housing, fashion, technology, and other fields, each labeled by how far it has actually gone.
              </p>
            </div>
            <Link to="/industries" className="wcg-btn-secondary wcg-focus shrink-0">
              All industries
            </Link>
          </div>

          <div className="space-y-0">
            {industries.map((industry) => {
              const row = (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-t border-mineral items-start">
                  <div className="md:col-span-1 wcg-meta">{industry.number}</div>
                  <div className="md:col-span-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-xl text-ink">{industry.name}</h3>
                      {industry.status ? (
                        <BuildStatusBadge status={industry.status} label={industry.badge} />
                      ) : industry.badge ? (
                        <DivisionStatusBadge status="active" label={industry.badge} />
                      ) : null}
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <p className="wcg-body text-muted text-sm">{industry.description}</p>
                    {industry.cta && (
                      <span className="mt-3 inline-block wcg-link text-small">{industry.cta}</span>
                    )}
                  </div>
                </div>
              )

              if (industry.href) {
                return (
                  <Link
                    key={industry.id}
                    to={industry.href}
                    className="block no-underline hover:bg-paper-warm/60 transition-colors wcg-focus"
                  >
                    {row}
                  </Link>
                )
              }

              return <div key={industry.id}>{row}</div>
            })}
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="wcg-section border-b border-mineral">
        <div className="wcg-container">
          <RecordLabel>The ecosystem</RecordLabel>
          <h2 className="wcg-title mt-3 text-balance max-w-3xl">{ecosystemStatement.headline}</h2>
          <p className="mt-6 wcg-body text-muted max-w-2xl">{ecosystemStatement.body}</p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            {ecosystemStatement.principles.map((principle) => (
              <li key={principle} className="font-display text-lg text-ink">
                {principle}
              </li>
            ))}
          </ul>

          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-mineral border border-mineral">
            {ecosystemAreas.map((area) => (
              <li key={area.id}>
                <Link
                  to={area.href}
                  className="block h-full bg-paper p-6 no-underline hover:bg-paper-warm transition-colors wcg-focus"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl text-ink">{area.name}</h3>
                    <BuildStatusBadge status={area.status} />
                  </div>
                  <p className="mt-4 wcg-caption text-muted">{area.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sports feature */}
      <section className="wcg-section border-b border-mineral">
        <div className="wcg-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <RecordLabel>Industries · Sports</RecordLabel>
              <h2 className="wcg-display mt-4 text-balance">
                {sportsFeature.headline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mt-8 wcg-body text-muted max-w-xl">{sportsFeature.body}</p>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {sportsFeature.formats.map((format) => (
                  <li key={format} className="wcg-caption font-mono uppercase tracking-[0.12em] text-ink">
                    {format}
                  </li>
                ))}
                <li className="wcg-caption font-mono uppercase tracking-[0.12em] text-muted-light">
                  {sportsFeature.more}
                </li>
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link to={sportsFeature.cta.href} className="wcg-btn-primary wcg-focus">
                  {sportsFeature.cta.label}
                </Link>
              </div>
              <p className="mt-6 wcg-caption text-muted max-w-md">{sportsFeature.note}</p>
            </div>
            <div className="lg:col-span-5">
              <div className="border border-mineral p-6 md:p-8">
                <p className="wcg-meta mb-6">Currently building</p>
                <ul className="space-y-0">
                  {sportsFeature.formats.map((format) => (
                    <li key={format} className="flex items-center justify-between gap-4 py-4 border-b border-mineral">
                      <span className="font-display text-lg text-ink">{format}</span>
                      <BuildStatusBadge status="in-development" />
                    </li>
                  ))}
                  <li className="flex items-center justify-between gap-4 py-4">
                    <span className="font-display text-lg text-muted">{sportsFeature.more}</span>
                    <BuildStatusBadge status="exploring" />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WCG Living feature */}
      <section className="wcg-section bg-paper-warm border-b border-mineral">
        <div className="wcg-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <RecordLabel>Industries · Housing</RecordLabel>
              <h2 className="wcg-title mt-3 text-balance">
                Housing should be more than square footage.
              </h2>
              <p className="mt-6 wcg-body text-muted max-w-xl">
                WCG Living is our expanding housing and residential division, beginning with
                property branding, digital experiences, content, and creative services. Long-term,
                WCG Living is being built toward property ownership, residential technology, and
                development.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/living" className="wcg-btn-primary wcg-focus">
                  Explore WCG Living
                </Link>
                <Link to="/living/contact" className="wcg-btn-secondary wcg-focus">
                  Work With WCG Living
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-mineral bg-paper p-6">
                <DivisionStatusBadge status="active" label="Available Now" />
                <p className="mt-4 font-display text-lg text-ink">WCG Living Studio</p>
                <p className="mt-2 wcg-caption text-muted">
                  Branding, websites, photography, content, and creative services for residential
                  companies.
                </p>
              </div>
              <div className="border border-mineral bg-paper p-6">
                <DivisionStatusBadge status="planned" />
                <p className="mt-4 font-display text-lg text-ink">Properties / Technology / Development</p>
                <p className="mt-2 wcg-caption text-muted">
                  Future ownership, residential tools, and development: clearly marked as planned.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14.3 Venture Index */}
      <section className="wcg-section border-b border-mineral">
        <div className="wcg-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <RecordLabel>Venture Index</RecordLabel>
              <h2 className="wcg-heading mt-2">The WCG Ecosystem</h2>
              <p className="mt-3 wcg-caption text-muted max-w-lg">
                {ventures.length} ventures, platforms, initiatives, and partnerships, each labeled by relationship and development status.
              </p>
            </div>
            <Link to="/ventures" className="wcg-btn-secondary wcg-focus shrink-0">
              Full directory
            </Link>
          </div>

          <div className="space-y-6 mb-10">
            {featuredVentures.map((venture) =>
              venture.slug === 'bithxr' ? (
                <BithxrHomeFeature key={venture.id} venture={venture} />
              ) : venture.slug === 'divergent-studios' ? (
                <DivergentHomeFeature key={venture.id} venture={venture} />
              ) : (
                <VentureIndexRow key={venture.id} venture={venture} variant="featured" />
              ),
            )}
          </div>

          <div className="hidden md:grid md:grid-cols-12 gap-4 pb-2 border-b border-mineral wcg-meta">
            <div className="col-span-1">Ref.</div>
            <div className="col-span-3">Venture</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Classification</div>
            <div className="col-span-4">Description</div>
          </div>

          <div>
            {indexVentures.map((venture) => (
              <VentureIndexRow key={venture.id} venture={venture} variant="standard" />
            ))}
          </div>
        </div>
      </section>

      {/* 14.4 How WCG Builds */}
      <section className="wcg-section-tight border-b border-mineral">
        <div className="wcg-container">
          <RecordLabel>Operating Model</RecordLabel>
          <h2 className="wcg-heading mt-2 mb-8">How WCG Builds</h2>

          <p className="wcg-body text-muted max-w-2xl mb-10">
            Venture development at WCG is not a linear pipeline. Research, design,
            production, launch, and operations overlap continuously. Each stage informs
            the next, and learning from one venture improves every venture that follows.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-mineral border border-mineral">
            {operatingStages.map((stage, i) => (
              <div key={stage.id} className="bg-paper p-6">
                <span className="wcg-meta">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-lg text-ink mt-2">{stage.name}</h3>
                <p className="mt-2 wcg-caption text-muted">{stage.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link to="/capabilities" className="wcg-link text-small wcg-focus">
              Capabilities
            </Link>
          </div>
        </div>
      </section>

      <section className="wcg-section-tight border-b border-mineral">
        <div className="wcg-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <RecordLabel>Capabilities</RecordLabel>
              <h2 className="wcg-heading mt-2">What WCG can actually do</h2>
            </div>
            <Link to="/capabilities" className="wcg-link text-small wcg-focus">
              All capabilities
            </Link>
          </div>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-px bg-mineral border border-mineral">
            {capabilityGroups.map((group) => (
              <li key={group.id}>
                <Link
                  to={`/capabilities#${group.id}`}
                  className="block h-full bg-paper p-5 no-underline hover:bg-paper-warm transition-colors wcg-focus"
                >
                  <h3 className="font-display text-lg text-ink">{group.title}</h3>
                  <p className="mt-2 wcg-caption text-muted">{group.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 14.5 Selected Work in Progress */}
      <section className="wcg-section-tight bg-paper-warm border-b border-mineral">
        <div className="wcg-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <RecordLabel>Building</RecordLabel>
              <h2 className="wcg-heading mt-2">{buildingIntro.lead}</h2>
            </div>
            <Link to="/building" className="wcg-link text-small wcg-focus">
              Full record
            </Link>
          </div>

          <div>
            {currentWork.slice(0, 5).map((item) => (
              <CurrentWorkRow key={item.id} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* 14.6 Company Beliefs */}
      <section className="wcg-section-tight border-b border-mineral">
        <div className="wcg-container">
          <h2 className="wcg-heading mb-8">Company Beliefs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {companyBeliefs.map((belief) => (
              <BeliefItem key={belief.principle} {...belief} />
            ))}
          </div>
        </div>
      </section>

      {/* 14.7 Journal Preview */}
      <section className="wcg-section-tight border-b border-mineral">
        <div className="wcg-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <RecordLabel>Journal</RecordLabel>
              <h2 className="wcg-heading mt-2">Notes from inside the build</h2>
            </div>
            <Link to="/journal" className="wcg-link text-small wcg-focus">
              All entries
            </Link>
          </div>

          <div className="border-t border-mineral">
            {recentJournal.map((entry) => (
              <JournalIndexRow key={entry.id} entry={entry} />
            ))}
          </div>
        </div>
      </section>

      {/* 14.8 Partnership Statement */}
      <section className="wcg-section">
        <div className="wcg-container">
          <div className="max-w-2xl">
            <RecordLabel>Partnerships</RecordLabel>
            <h2 className="wcg-heading mt-2 text-balance">
              {partnershipsIntro.lead}
            </h2>
          </div>

          <Rule className="my-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {partnershipTypes.slice(0, 6).map((type) => (
              <div key={type.id}>
                <h3 className="font-display text-base text-ink">{type.name}</h3>
                <p className="mt-2 wcg-caption text-muted">{type.description}</p>
              </div>
            ))}
          </div>

          <Link to="/partnerships" className="inline-block mt-10 wcg-link text-small wcg-focus">
            Start a conversation
          </Link>
        </div>
      </section>
    </>
  )
}
