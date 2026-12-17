import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import {
  EntertainmentCTA,
  EntertainmentFooterBar,
  EntertainmentStatusBadge,
  EntertainmentSubNav,
  SectionHeading,
  StatementBlock,
  StatusMatrix,
  VerticalSystem,
} from '../../components/wcg/entertainment'
import { getCorePageSeo } from '../../seo/pages'
import { entertainmentSystemSchema } from '../../seo/structured-data'
import {
  entertainmentLegalNote,
  entertainmentMeta,
  entertainmentPhases,
  entertainmentStatusMeta,
  entertainmentVerticals,
  explorationAreas,
  mapNotComplete,
  rangeStatement,
} from '../../content/entertainment'

const seo = getCorePageSeo('entertainmentSystem')

export default function EntertainmentSystemPage() {
  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={entertainmentSystemSchema(
          entertainmentVerticals.map((vertical) => ({ name: vertical.name, id: vertical.id })),
          seo.seoTitle,
          seo.seoDescription,
        )}
      />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'WCG Entertainment', href: '/entertainment' },
            { label: 'The System' },
          ]}
        />

        <EntertainmentSubNav current="/entertainment/system" />

        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>{entertainmentMeta.name}</RecordLabel>
            <RecordLabel>System Record</RecordLabel>
          </div>

          <p className="wcg-meta mb-4">WCG-ENT / 002</p>
          <h1 className="wcg-display text-balance max-w-4xl">{seo.h1}</h1>
          <p className="mt-8 wcg-body text-muted max-w-2xl">
            {entertainmentMeta.verticalCount} directions, grouped into ten parts of one system.
            Each one is labelled with what it actually is today: not what it could be. Open any
            row to see the detail.
          </p>

          {/* Status legend, stated up front rather than buried in a footnote. */}
          <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
            {(['active', 'pilot', 'developing', 'future'] as const).map((status) => (
              <div key={status}>
                <dt>
                  <EntertainmentStatusBadge status={status} />
                </dt>
                <dd className="mt-2 wcg-caption text-muted">
                  {entertainmentStatusMeta[status].description}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        {/* ------------------------------------------------- The 34 verticals */}
        <section aria-labelledby="verticals-heading">
          <h2 id="verticals-heading" className="sr-only">
            Entertainment verticals
          </h2>
          <VerticalSystem />
        </section>

        <Rule className="my-4" />

        {/* ------------------------------------------------------- The matrix */}
        <section className="wcg-section-tight" aria-labelledby="matrix-heading">
          <SectionHeading
            titleId="matrix-heading"
            label="Status"
            title="Where we are"
            body="Not everything listed on this page exists today. That is intentional, and it is stated rather than implied. This is the same 34 directions, sorted by what is actually true."
          />
          <StatusMatrix />
        </section>

        <Rule className="my-4" />

        {/* -------------------------------------------------------- Roadmap */}
        <section className="wcg-section-tight" aria-labelledby="roadmap-heading">
          <SectionHeading
            titleId="roadmap-heading"
            label="Roadmap"
            title="Built in sequence"
            body="The order matters more than the list. Each phase depends on the one before it producing real work."
          />
          <ol className="space-y-0">
            {entertainmentPhases.map((phase) => (
              <li
                key={phase.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-8 border-t border-mineral"
              >
                <div className="md:col-span-2">
                  <span className="font-display text-3xl md:text-4xl text-ink/20 tracking-tight">
                    {phase.number}
                  </span>
                </div>
                <div className="md:col-span-3">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-display text-xl text-ink">{phase.name}</h3>
                    <EntertainmentStatusBadge status={phase.status} />
                  </div>
                  <p className="wcg-meta">Phase {phase.number}</p>
                </div>
                <div className="md:col-span-7">
                  <p className="wcg-body text-muted">{phase.description}</p>
                  {phase.highlights && (
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                      {phase.highlights.map((highlight) => (
                        <li key={highlight} className="wcg-caption font-mono text-charcoal">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ------------------------------------------------------ Range note */}
        <StatementBlock lines={[rangeStatement.headline]} className="my-16" />

        <section className="wcg-section-tight">
          <div className="wcg-reading space-y-5">
            {rangeStatement.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <Rule className="my-4" />

        {/* -------------------------------------------------- What else exists */}
        <section className="wcg-section-tight" aria-labelledby="explore-heading">
          <SectionHeading
            titleId="explore-heading"
            label="Beyond the Map"
            title={mapNotComplete.headline}
            body={mapNotComplete.paragraphs[0]}
          />
          <p className="wcg-body text-muted max-w-2xl mb-10">{mapNotComplete.paragraphs[1]}</p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0">
            {explorationAreas.map((area) => (
              <li
                key={area.id}
                className="flex items-center justify-between gap-4 py-2.5 border-b border-mineral"
              >
                <span className="wcg-caption text-charcoal">{area.name}</span>
                <EntertainmentStatusBadge status={area.status} className="shrink-0" />
              </li>
            ))}
          </ul>
        </section>

        <Rule className="my-12" />

        <EntertainmentCTA
          title="This is a map, not a catalogue."
          body="WCG Entertainment is being built one direction at a time. The artist development pilot is where it starts, and it is invitation only."
          primaryHref="/entertainment/artists"
          primaryLabel="Artist Development"
          secondaryHref="/entertainment/apply"
          secondaryLabel="Request Access"
          tertiaryHref="/entertainment"
          tertiaryLabel="Back to Entertainment overview →"
        />

        <p className="mt-10 wcg-caption text-muted max-w-3xl">{entertainmentLegalNote}</p>

        <EntertainmentFooterBar />
      </div>
    </>
  )
}
