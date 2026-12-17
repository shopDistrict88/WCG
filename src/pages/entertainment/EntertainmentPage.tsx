import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import {
  CrossBranchGrid,
  EntertainmentCTA,
  EntertainmentFooterBar,
  EntertainmentJournalStrip,
  EntertainmentParentNote,
  EntertainmentStatusBadge,
  EntertainmentSubNav,
  SectionHeading,
  StatementBlock,
} from '../../components/wcg/entertainment'
import { getCorePageSeo } from '../../seo/pages'
import { entertainmentDivisionSchema } from '../../seo/structured-data'
import {
  ecosystemBody,
  ecosystemStatements,
  entertainmentCurrentWork,
  entertainmentIntro,
  entertainmentLegalNote,
  entertainmentMeta,
  entertainmentVerticals,
  philosophyStatement,
  verticalGroups,
} from '../../content/entertainment'

const seo = getCorePageSeo('entertainment')

export default function EntertainmentPage() {
  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={entertainmentDivisionSchema(seo.seoTitle, seo.seoDescription)}
      />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'Industries', href: '/industries' },
            { label: 'WCG Entertainment' },
          ]}
        />

        <EntertainmentSubNav current="/entertainment" />

        {/* ---------------------------------------------------------- Hero */}
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>{entertainmentMeta.parent}</RecordLabel>
            <RecordLabel>Entertainment</RecordLabel>
            <EntertainmentStatusBadge status="pilot" label={entertainmentMeta.phaseLabel} />
          </div>

          <p className="wcg-meta mb-4">WCG-ENT / 001</p>
          <h1 className="wcg-display text-balance max-w-4xl">{seo.h1}</h1>

          <p className="mt-8 wcg-body text-ink max-w-2xl">Talent is only the beginning.</p>
          <p className="mt-4 wcg-body text-muted max-w-2xl">{entertainmentIntro}</p>

          <EntertainmentParentNote className="mt-6" />

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/entertainment/system" className="wcg-btn-primary wcg-focus">
              Explore Entertainment
            </Link>
            <Link to="/entertainment/artists" className="wcg-btn-secondary wcg-focus">
              Enter the Artist Program
            </Link>
          </div>

          <p className="mt-8 wcg-caption text-muted max-w-xl">
            {entertainmentMeta.verticalCount} directions on the map. Four honest labels. Everything
            on this page is marked with what it actually is today.
          </p>
        </header>

        {/* ----------------------------------------------------- Ecosystem */}
        <section className="wcg-section-tight" aria-labelledby="ecosystem-heading">
          <RecordLabel>The Idea</RecordLabel>
          <h2 id="ecosystem-heading" className="wcg-title text-balance mt-2 max-w-3xl">
            Entertainment is bigger than music.
          </h2>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 wcg-reading space-y-5">
              {ecosystemBody.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <ul className="lg:col-span-5 space-y-0 self-start">
              {ecosystemStatements.map((statement, index) => (
                <li
                  key={statement}
                  className="flex items-baseline gap-4 py-3 border-t border-mineral"
                >
                  <span className="wcg-meta shrink-0">{String(index + 1).padStart(2, '0')}</span>
                  <span className="font-display text-lg text-ink">{statement}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Rule className="my-4" />

        {/* -------------------------------------------------- System preview */}
        <section className="wcg-section-tight" aria-labelledby="system-heading">
          <SectionHeading
            titleId="system-heading"
            label="The Entertainment System"
            title="Ten groups. Thirty-four directions."
            body="The full system is one page, sorted into the groups WCG actually thinks in. Every direction carries a status, so what we do today is never confused with where this is going."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-mineral border border-mineral">
            {verticalGroups.map((group) => {
              const count = entertainmentVerticals.filter((v) => v.group === group.id).length
              return (
                <Link
                  key={group.id}
                  to={`/entertainment/system#group-${group.id}`}
                  className="bg-paper p-5 hover:bg-paper-warm transition-colors no-underline wcg-focus"
                >
                  <span className="wcg-meta">{group.code}</span>
                  <span className="mt-2 block font-display text-base text-ink">{group.name}</span>
                  <span className="mt-3 block wcg-meta">{count}</span>
                </Link>
              )
            })}
          </div>

          <div className="mt-8">
            <Link to="/entertainment/system" className="wcg-btn-secondary wcg-focus">
              View the Full System
            </Link>
          </div>
        </section>

        <Rule className="my-4" />

        {/* ------------------------------------------------- Currently doing */}
        <section className="wcg-section-tight" aria-labelledby="production-heading">
          <SectionHeading
            titleId="production-heading"
            label="Right Now"
            title="Currently in production"
            body="Real work, in progress. Nothing on this list is a concept."
            className="mb-8"
          />

          <div className="space-y-0">
            {entertainmentCurrentWork.map((item) => {
              const body = (
                <>
                  <div className="md:col-span-2 flex md:block items-center gap-3">
                    <span className="wcg-meta">{item.code}</span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-xl text-ink">{item.name}</h3>
                    <div className="mt-2">
                      <EntertainmentStatusBadge status={item.status} />
                    </div>
                  </div>
                  <div className="md:col-span-6">
                    <p className="wcg-body text-muted text-sm">{item.description}</p>
                    {item.href && (
                      <span className="mt-3 inline-block wcg-link text-small">Read more →</span>
                    )}
                  </div>
                </>
              )

              const className =
                'grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-8 border-t border-mineral no-underline transition-colors'

              return item.href ? (
                <Link
                  key={item.id}
                  to={item.href}
                  className={`${className} hover:bg-paper-warm wcg-focus`}
                >
                  {body}
                </Link>
              ) : (
                <div key={item.id} className={className}>
                  {body}
                </div>
              )
            })}
          </div>
        </section>

        {/* ------------------------------------------------------ Philosophy */}
        <StatementBlock
          lines={philosophyStatement.headline}
          note="WCG Entertainment is being built. The first artist development projects are underway."
          className="my-16"
        />

        <section className="wcg-section-tight">
          <div className="wcg-reading space-y-5">
            {philosophyStatement.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <Rule className="my-4" />

        {/* ----------------------------------------------------- Cross-branch */}
        <section className="wcg-section-tight" aria-labelledby="ecosystem-links-heading">
          <SectionHeading
            titleId="ecosystem-links-heading"
            label="Inside WCG"
            title="Entertainment does not sit on its own."
            body="The reason entertainment belongs inside Wilson Collective Group rather than beside it. Some of these connections already work. Most are labelled honestly as future."
          />
          <CrossBranchGrid />
        </section>

        <Rule className="my-4" />

        <StatementBlock
          lines={['Where sports', 'meets culture.']}
          note="Sports and Entertainment are two branches of the same division."
          className="my-16"
        />

        <section className="wcg-section-tight" aria-labelledby="sports-crossover-heading">
          <SectionHeading
            titleId="sports-crossover-heading"
            label="Sports × Entertainment"
            title="Athletes are entertainers. Artists influence sports culture."
            body="WCG operates at the intersection because it never built the wall. The sports branch is in development: 3v3 basketball, 5v5 soccer, 7v7 football: and it shares talent thinking, production, and commerce with this one."
          />
          <Link to="/sports/culture" className="wcg-btn-secondary wcg-focus">
            Explore the intersection
          </Link>
        </section>

        <Rule className="my-4" />

        {/* --------------------------------------------------------- Journal */}
        <section className="wcg-section-tight" aria-labelledby="journal-heading">
          <SectionHeading
            titleId="journal-heading"
            label="From the Journal"
            title="Why this branch exists"
            body="Three entries on the reasoning, the sequencing problem, and the parts that are genuinely difficult."
          />
          <EntertainmentJournalStrip />
        </section>

        <Rule className="my-12" />

        <EntertainmentCTA
          title="Have something worth building?"
          body="The artist development programme is invitation only. If you have a code, enter it. If you do not, the branch is documented in full on this site: start with the system."
          primaryHref="/entertainment/apply"
          primaryLabel="Request Access"
          secondaryHref="/sports"
          secondaryLabel="WCG Sports"
          tertiaryHref="/entertainment/artists"
          tertiaryLabel="How artist development works →"
        />

        <p className="mt-10 wcg-caption text-muted max-w-3xl">{entertainmentLegalNote}</p>

        <div className="mt-8 flex flex-wrap gap-4 wcg-caption font-mono">
          <span>Ref. {entertainmentMeta.recordId}</span>
          <span>Updated {entertainmentMeta.lastUpdated}</span>
        </div>

        <EntertainmentFooterBar />
      </div>
    </>
  )
}
