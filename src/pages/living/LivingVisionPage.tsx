import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import {
  LivingSubNav,
  LivingParentNote,
  LivingFooterBar,
  LivingCTA,
  PhaseTimeline,
  DivisionStatusBadge,
  ConceptDisclaimer,
} from '../../components/wcg/living'
import { getCorePageSeo } from '../../seo/pages'
import {
  livingMeta,
  livingPhases,
  livingVisionDisclaimer,
} from '../../content/living'

const seo = getCorePageSeo('livingVision')

const visionSteps = [
  { label: 'Today', body: 'Creative and digital services.' },
  { label: 'Next', body: 'Industry partnerships and recurring property relationships.' },
  { label: 'Later', body: 'Property ownership.' },
  { label: 'Then', body: 'Residential technology.' },
  { label: 'Eventually', body: 'WCG residential properties and development.' },
]

const raleighAmenities = [
  'Coworking Studio',
  'Content Studio',
  'Podcast Room',
  'Conference Rooms',
  'Fitness',
  'Resident Lounge',
  'Outdoor Space',
  'Community Events',
  'Package Room',
  'Creative Workshop',
  'Private Meeting Spaces',
]

const osCards = [
  'Portfolio',
  'Properties',
  'Units',
  'Occupancy',
  'Revenue',
  'Maintenance',
  'Residents',
  'Leases',
  'Documents',
  'Vendors',
  'Utilities',
  'Marketing',
  'Analytics',
  'AI',
]

const commonsElements = [
  'Residential Buildings',
  'Townhomes',
  'Retail',
  'Restaurants',
  'Coworking',
  'Fitness',
  'Green Spaces',
  'Community Spaces',
  'Creative Studios',
  'Events',
  'Mobility',
]

export default function LivingVisionPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'WCG Living', href: '/living' },
            { label: 'Vision' },
          ]}
        />

        <LivingSubNav current="/living/vision" />

        <header className="border-b border-mineral pb-12 mb-12">
          <RecordLabel>Long-Term Vision</RecordLabel>
          <h1 className="wcg-display mt-3 text-balance max-w-3xl">This Starts With Studio.</h1>
          <p className="mt-4 wcg-title text-muted max-w-2xl">It Doesn&apos;t End There.</p>
          <p className="mt-8 wcg-body text-muted max-w-2xl">
            WCG Living is entering housing through branding, technology design, creative services,
            and residential experiences first: then expanding into ownership and development over
            time.
          </p>
          <LivingParentNote className="mt-6" />
          <div className="mt-8">
            <ConceptDisclaimer>{livingVisionDisclaimer}</ConceptDisclaimer>
          </div>
        </header>

        <section className="mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-mineral border border-mineral">
            {visionSteps.map((step) => (
              <div key={step.label} className="bg-paper p-6">
                <p className="wcg-meta mb-3">{step.label}</p>
                <p className="wcg-caption text-charcoal">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <Rule />

        <section className="wcg-section-tight">
          <RecordLabel>Roadmap</RecordLabel>
          <h2 className="wcg-heading mt-2 mb-8">Built in Phases</h2>
          <PhaseTimeline phases={livingPhases} />
        </section>

        <Rule />

        <section id="ownership" className="wcg-section-tight scroll-mt-24">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h2 className="wcg-heading">Ownership Changes the Equation.</h2>
            <DivisionStatusBadge status="planned" />
          </div>
          <p className="wcg-body text-muted max-w-2xl mb-8">
            Long-term, WCG Living intends to explore acquiring residential property instead of only
            serving external property companies. No acquisitions have launched. No portfolio values
            are shown because none exist yet.
          </p>
          <ol className="space-y-0 max-w-xl">
            {[
              { code: 'Property 001', detail: 'Small residential asset' },
              { code: 'Property 002', detail: 'Multifamily' },
              { code: 'Portfolio', detail: 'Multiple residential assets' },
              { code: 'WCG Living Communities', detail: 'Larger residential environments' },
            ].map((item, i, arr) => (
              <li key={item.code} className="py-4 border-t border-mineral">
                <p className="font-display text-lg text-ink">{item.code}</p>
                <p className="wcg-caption text-muted">{item.detail}</p>
                {i < arr.length - 1 && (
                  <p className="mt-2 wcg-meta text-muted-light" aria-hidden>
                    ↓
                  </p>
                )}
              </li>
            ))}
          </ol>
        </section>

        <Rule />

        <section id="residential" className="wcg-section-tight scroll-mt-24">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h2 className="wcg-heading">WCG Living: Raleigh 001</h2>
            <DivisionStatusBadge status="concept" label="Concept / Long-Term Vision" />
          </div>
          <p className="wcg-body text-muted max-w-2xl mb-6">
            A conceptual residential community designed for creators, professionals, founders, and
            people who value thoughtful environments. This property does not currently exist.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-mineral border border-mineral">
            {raleighAmenities.map((item) => (
              <div key={item} className="bg-paper p-4">
                <p className="wcg-caption text-charcoal">{item}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 wcg-caption text-muted italic">This is a conceptual vision.</p>
        </section>

        <Rule />

        <section className="wcg-section-tight">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h2 className="wcg-heading">Planned Resident Experience</h2>
            <DivisionStatusBadge status="planned" label="Concept Interface" />
          </div>
          <p className="wcg-body text-muted max-w-2xl mb-8">
            A potential future WCG Living resident application. Not currently available.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              {
                title: 'Home',
                items: ['Rent information', 'Maintenance', 'Packages', 'Building access', 'Guest access'],
              },
              {
                title: 'Community',
                items: ['Residents', 'Events', 'Groups', 'Marketplace'],
              },
              {
                title: 'Spaces',
                items: [
                  'Reserve conference room',
                  'Reserve studio',
                  'Reserve rooftop',
                  'Reserve common areas',
                ],
              },
            ].map((col) => (
              <div key={col.title} className="border border-mineral p-6">
                <h3 className="wcg-meta mb-4">{col.title}</h3>
                <ul className="space-y-2">
                  {col.items.map((item) => (
                    <li key={item} className="wcg-caption text-charcoal">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border border-mineral bg-paper-warm p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <h3 className="font-display text-lg text-ink">Willa</h3>
              <DivisionStatusBadge status="planned" label="Potential Future AI Assistant" />
            </div>
            <ul className="space-y-2 font-mono text-sm text-charcoal">
              <li>&ldquo;Willa, reserve Studio 2 tomorrow evening.&rdquo;</li>
              <li>&ldquo;Willa, report a leaking sink.&rdquo;</li>
              <li>&ldquo;Willa, what events are happening this weekend?&rdquo;</li>
              <li>&ldquo;Willa, where is my package?&rdquo;</li>
            </ul>
            <p className="mt-4 wcg-caption text-muted">Concept interface. Not currently available.</p>
          </div>
        </section>

        <Rule />

        <section id="technology" className="wcg-section-tight scroll-mt-24">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h2 className="wcg-heading">WCG Property OS</h2>
            <DivisionStatusBadge status="planned" />
          </div>
          <p className="wcg-body text-muted max-w-2xl mb-8">
            A conceptual operating dashboard for future property operations. Demo-mode labels only. No fabricated WCG financial figures.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
            {osCards.map((card) => (
              <div key={card} className="border border-mineral p-4">
                <p className="wcg-meta">{card}</p>
                <p className="mt-2 wcg-caption text-muted-light">Demo placeholder</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-mineral border border-mineral">
            {[
              'Portfolio Value',
              'Units',
              'Occupied',
              'Occupancy',
              'Monthly Revenue',
              'Open Maintenance',
              'Lease Expirations',
              'Residents',
            ].map((metric) => (
              <div key={metric} className="bg-paper p-4">
                <p className="wcg-meta mb-2">{metric}</p>
                <p className="font-mono text-sm text-muted">:</p>
              </div>
            ))}
          </div>
        </section>

        <Rule />

        <section className="wcg-section-tight">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h2 className="wcg-heading">Willa for Property</h2>
            <DivisionStatusBadge status="planned" />
          </div>
          <p className="wcg-body text-muted max-w-2xl mb-6">
            Future connection between Willa and housing operations. Not claimed as available today.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
            {[
              'Portfolio questions',
              'Property analytics',
              'Maintenance summaries',
              'Resident communication assistance',
              'Lease reminders',
              'Marketing insights',
              'Operational dashboards',
              'Vendor coordination',
            ].map((item) => (
              <li key={item} className="wcg-caption text-charcoal border-b border-mineral pb-2">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <Rule />

        <section id="development" className="wcg-section-tight scroll-mt-24">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h2 className="wcg-heading">From Branding Buildings to Building Them.</h2>
            <DivisionStatusBadge status="long-term" />
          </div>
          <p className="wcg-body text-muted max-w-2xl mb-6">
            The long-term ambition for WCG Living is not simply to work around housing. It is to
            eventually participate in creating it. These services are not currently available.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              'Multifamily',
              'Townhomes',
              'Mixed-use',
              'Community development',
              'Adaptive reuse',
              'Residential concepts',
            ].map((item) => (
              <li key={item} className="wcg-meta">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <Rule />

        <section id="communities" className="wcg-section-tight scroll-mt-24">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h2 className="wcg-heading">WCG Commons</h2>
            <DivisionStatusBadge status="long-term" label="Long-Term Concept" />
          </div>
          <p className="wcg-body text-muted max-w-2xl mb-8">
            A masterplan-style conceptual environment: not an announced project.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-mineral border border-mineral">
            {commonsElements.map((item) => (
              <div key={item} className="bg-paper-warm p-5 min-h-[5rem] flex items-end">
                <p className="wcg-caption text-charcoal">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16">
          <LivingCTA
            title="Start with what is available now."
            body={`Studio is active. The rest of ${livingMeta.name} is being built in phases: carefully, publicly, and without pretending.`}
            primaryHref="/living/studio"
            primaryLabel="Explore Studio"
            secondaryHref="/living/contact"
            secondaryLabel="Start a Project"
          />
          <p className="mt-6">
            <Link to="/living" className="wcg-link text-small wcg-focus">
              ← Back to WCG Living overview
            </Link>
          </p>
        </div>

        <LivingFooterBar />
      </div>
    </>
  )
}
