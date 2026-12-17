import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import { ConceptBlock, SportsShell } from '../../components/wcg/sports'
import {
  DisclaimerNote,
  DivisionCTA,
  SectionHeading,
  StageLadder,
  TermGrid,
} from '../../components/wcg/DivisionComponents'
import BuildStatusBadge from '../../components/wcg/BuildStatusBadge'
import { getCorePageSeo } from '../../seo/pages'
import {
  eventConcepts,
  eventStages,
  eventStructureIntro,
  eventsIntro,
  operationalLayers,
  operationsIntro,
  roleCapabilities,
  youthComplianceNote,
} from '../../content/sports'

const seo = getCorePageSeo('sportsEvents')

export default function SportsEventsPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <SportsShell
        current="/sports/events"
        crumbs={[
          { label: 'Home', href: '/home' },
          { label: 'Sports', href: '/sports' },
          { label: 'Events' },
        ]}
      >
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>Events</RecordLabel>
            <BuildStatusBadge status="in-development" />
          </div>
          <h1 className="wcg-display text-balance max-w-4xl">{eventsIntro.headline}</h1>
          <div className="mt-8 wcg-reading space-y-5">
            {eventsIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        <section className="wcg-section-tight" aria-labelledby="concepts-heading">
          <SectionHeading
            titleId="concepts-heading"
            label="Named concepts"
            title="The events being designed."
            body="Named because naming the ambition and labelling it accurately is more useful than describing it vaguely. None of these have run."
          />
          <ul className="border-t border-mineral">
            {eventConcepts.map((event) => (
              <li
                key={event.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-8 border-b border-mineral items-start"
              >
                <span className="md:col-span-2 wcg-meta">{event.code}</span>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl text-ink">{event.name}</h3>
                  <div className="mt-3">
                    <BuildStatusBadge status={event.status} />
                  </div>
                </div>
                <p className="md:col-span-6 wcg-body text-muted text-sm">{event.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wcg-section-tight" aria-labelledby="path-heading">
          <SectionHeading
            titleId="path-heading"
            label="Competitive path"
            title="A path, not a calendar."
            body={eventStructureIntro}
          />
          <StageLadder stages={eventStages} />
        </section>

        <Rule className="my-4" />

        <ConceptBlock
          label="Operations"
          title={operationsIntro.headline}
          status="in-development"
          paragraphs={operationsIntro.paragraphs}
          titleId="ops-heading"
        >
          <div className="space-y-10">
            {operationalLayers.map((layer) => (
              <div key={layer.id}>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <h3 className="font-display text-lg text-ink">{layer.label}</h3>
                  <BuildStatusBadge status={layer.status} />
                </div>
                <TermGrid items={layer.items} columns={3} />
              </div>
            ))}
          </div>
        </ConceptBlock>

        <section className="wcg-section-tight" aria-labelledby="roles-heading">
          <SectionHeading
            titleId="roles-heading"
            label="Around the game"
            title="Coaches, officials, families."
            body="Amateur sport is mostly administrative work done by people who did not sign up to be administrators."
          />
          <div className="space-y-0">
            {roleCapabilities.map((role) => (
              <article
                key={role.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-t border-mineral"
              >
                <div className="md:col-span-4">
                  <h3 className="font-display text-lg text-ink">{role.name}</h3>
                  <div className="mt-3">
                    <BuildStatusBadge status={role.status} />
                  </div>
                  <p className="mt-4 wcg-body text-muted text-sm">{role.description}</p>
                </div>
                {role.items && (
                  <div className="md:col-span-8">
                    <TermGrid items={role.items} columns={2} />
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className="mt-10 wcg-caption text-muted border-l-2 border-mineral-dark pl-4 max-w-3xl">
            {youthComplianceNote}
          </p>
        </section>

        <DivisionCTA
          title="Nothing is scheduled."
          body="When WCG produces an event, it will be listed here with a date, a venue, and a way to enter. Until then this page is the architecture."
          primaryHref="/sports/partners"
          primaryLabel="Partner With WCG"
          secondaryHref="/sports/platform"
          secondaryLabel="The platform underneath"
          tertiaryHref="/sports"
          tertiaryLabel="Back to WCG Sports →"
        />

        <DisclaimerNote>
          There is no registration, payment, bracket, or schedule because there is no event. Do not
          treat this page as a calendar.
        </DisclaimerNote>

        <p className="mt-8">
          <Link to="/sports/future" className="wcg-link text-small wcg-focus">
            Experiences beyond competition →
          </Link>
        </p>
      </SportsShell>
    </>
  )
}
