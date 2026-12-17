import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import {
  EntertainmentCTA,
  EntertainmentDisclaimer,
  EntertainmentFooterBar,
  EntertainmentStatusBadge,
  EntertainmentSubNav,
  SectionHeading,
  StatementBlock,
} from '../../components/wcg/entertainment'
import { getCorePageSeo } from '../../seo/pages'
import {
  artistCaseStudies,
  caseStudyEmptyState,
  currentPriorities,
  entertainmentLegalNote,
  entertainmentMeta,
  getVertical,
  intakeChapters,
  pilotTerms,
  totalIntakeChapters,
  totalIntakeQuestions,
} from '../../content/entertainment'

const seo = getCorePageSeo('entertainmentArtists')

/** The verticals an artist in the pilot actually touches. */
const PILOT_VERTICAL_IDS = [
  'artist-services',
  'creative-direction',
  'photography',
  'music-video-studio',
  'entertainment-marketing',
  'merchandising',
  'fan-communities',
  'distribution',
]

export default function ArtistDevelopmentPage() {
  const pilotVerticals = PILOT_VERTICAL_IDS.map((id) => getVertical(id)).filter(
    (vertical): vertical is NonNullable<typeof vertical> => Boolean(vertical)
  )

  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'WCG Entertainment', href: '/entertainment' },
            { label: 'Artist Development' },
          ]}
        />

        <EntertainmentSubNav current="/entertainment/artists" />

        {/* ---------------------------------------------------------- Hero */}
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>{entertainmentMeta.name}</RecordLabel>
            <RecordLabel>Artist Development</RecordLabel>
            <EntertainmentStatusBadge status="pilot" label="Pilot Open by Invitation" />
          </div>

          <p className="wcg-meta mb-4">WCG-ENT / 003</p>
          <h1 className="wcg-display text-balance max-w-4xl">
            We don&apos;t just build artists.
          </h1>
          <p className="wcg-display text-balance max-w-4xl text-muted">
            We build the world around them.
          </p>

          <p className="mt-10 wcg-body text-muted max-w-2xl">
            WCG is running a limited artist development pilot with independent musicians. Selected
            artists work with us across creative direction, branding, digital infrastructure,
            content, releases, marketing, photography, merchandising, and strategy.
          </p>
          <p className="mt-4 wcg-body text-muted max-w-2xl">
            The programme is designed to develop real artists and build the foundation of WCG
            Entertainment at the same time. Participation is selective.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/entertainment/apply" className="wcg-btn-primary wcg-focus">
              Request Access
            </Link>
            <Link to="/entertainment/system" className="wcg-btn-secondary wcg-focus">
              See the Full System
            </Link>
          </div>
        </header>

        {/* --------------------------------------------------- What it covers */}
        <section className="wcg-section-tight" aria-labelledby="scope-heading">
          <SectionHeading
            titleId="scope-heading"
            label="Scope"
            title="What an artist actually gets"
            body="These are the parts of the Entertainment system a pilot artist touches. Each one carries its own status: we are not pretending every capability is equally mature."
          />

          <div className="space-y-0">
            {pilotVerticals.map((vertical) => (
              <article
                key={vertical.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-7 border-t border-mineral"
              >
                <span className="md:col-span-1 wcg-meta">{vertical.number}</span>
                <div className="md:col-span-3">
                  <h3 className="font-display text-lg text-ink">{vertical.name}</h3>
                  <div className="mt-2">
                    <EntertainmentStatusBadge status={vertical.status} />
                  </div>
                </div>
                <div className="md:col-span-8">
                  <p className="wcg-body text-muted text-sm">{vertical.summary}</p>
                  <Link
                    to={`/entertainment/system#${vertical.id}`}
                    className="mt-2 inline-block wcg-link text-small wcg-focus"
                  >
                    Detail →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Rule className="my-4" />

        {/* ------------------------------------------------------ Pilot terms */}
        <section className="wcg-section-tight" aria-labelledby="terms-heading">
          <SectionHeading
            titleId="terms-heading"
            label="The Arrangement"
            title="The first round is free. Here is why."
            body="Stated plainly, because the reason matters more than the price."
          />

          <ol className="space-y-0 max-w-3xl">
            {pilotTerms.map((term, index) => (
              <li
                key={term}
                className="grid grid-cols-[auto_1fr] gap-4 py-4 border-t border-mineral"
              >
                <span className="wcg-meta pt-1">{String(index + 1).padStart(2, '0')}</span>
                <span className="wcg-body text-charcoal">{term}</span>
              </li>
            ))}
          </ol>

          <div className="mt-8 max-w-3xl">
            <EntertainmentDisclaimer>
              This is a development pilot, not a label deal or a management agreement. WCG does not
              take ownership of masters, publishing, or artist revenue through this programme, and
              nothing is published without a separate written agreement.
            </EntertainmentDisclaimer>
          </div>
        </section>

        <Rule className="my-4" />

        {/* ---------------------------------------------------- The intake */}
        <section className="wcg-section-tight" aria-labelledby="intake-heading">
          <SectionHeading
            titleId="intake-heading"
            label="The Process"
            title="It starts with a long conversation"
            body={`The intake runs ${totalIntakeChapters} chapters and roughly ${totalIntakeQuestions} questions. It is deliberately long: we would rather understand an artist properly than move fast and build the wrong thing.`}
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0">
            {intakeChapters.map((chapter) => (
              <li
                key={chapter.id}
                className="flex items-baseline gap-4 py-2.5 border-b border-mineral"
              >
                <span className="wcg-meta shrink-0">{chapter.number}</span>
                <span className="wcg-caption text-charcoal">{chapter.title}</span>
              </li>
            ))}
          </ol>

          <p className="mt-8 wcg-caption text-muted max-w-2xl">
            Answers save as you write. You can leave and return with your code. Uploads are private
            to WCG.
          </p>
        </section>

        <Rule className="my-4" />

        {/* -------------------------------------------------- Case studies */}
        <section className="wcg-section-tight" aria-labelledby="case-heading">
          <SectionHeading
            titleId="case-heading"
            label="Case Studies"
            title={caseStudyEmptyState.headline}
            body={caseStudyEmptyState.body}
          />

          {artistCaseStudies.length === 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {caseStudyEmptyState.slots.map((slot) => (
                  <div
                    key={slot}
                    className="border border-mineral border-dashed bg-paper-warm/40 p-6 md:p-8 min-h-[180px] flex flex-col justify-between"
                  >
                    <span className="wcg-meta">{slot}</span>
                    <span className="wcg-caption text-muted-light">In development</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 wcg-caption text-muted">{caseStudyEmptyState.note}</p>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {artistCaseStudies.map((study) => (
                <article
                  key={study.id}
                  className="border border-mineral p-6 md:p-8 bg-paper"
                >
                  <span className="wcg-meta">{study.code}</span>
                  <h3 className="mt-3 font-display text-xl text-ink">{study.artistName}</h3>
                  <p className="mt-3 wcg-caption text-muted">{study.overview}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* -------------------------------------------------------- Priorities */}
        <StatementBlock
          lines={['Talent does not always arrive with a platform.']}
          className="my-16"
        />

        <section className="wcg-section-tight" aria-labelledby="priorities-heading">
          <SectionHeading
            titleId="priorities-heading"
            label="Priorities"
            title="What WCG is actually doing right now"
            body="In order. Not simultaneously."
          />
          <ol className="space-y-0 max-w-3xl">
            {currentPriorities.map((priority, index) => (
              <li
                key={priority}
                className="grid grid-cols-[auto_1fr] gap-4 py-3.5 border-t border-mineral"
              >
                <span className="wcg-meta pt-1">{String(index + 1).padStart(2, '0')}</span>
                <span className="wcg-body text-charcoal text-sm">{priority}</span>
              </li>
            ))}
          </ol>
        </section>

        <Rule className="my-12" />

        <EntertainmentCTA
          title="Have something worth building?"
          body="The programme is invitation only. If you have a code from WCG, enter it to begin the intake."
          primaryHref="/entertainment/apply"
          primaryLabel="Request Access"
          secondaryHref="/entertainment"
          secondaryLabel="WCG Entertainment"
          tertiaryHref="/contact"
          tertiaryLabel="Contact the company →"
        />

        <p className="mt-10 wcg-caption text-muted max-w-3xl">{entertainmentLegalNote}</p>

        <EntertainmentFooterBar />
      </div>
    </>
  )
}
