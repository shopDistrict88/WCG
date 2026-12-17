import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import {
  ActorGrid,
  DivisionLinkGrid,
  FormatBlock,
  PillarGrid,
  SportsJournalStrip,
  SportsParentNote,
  SportsShell,
} from '../../components/wcg/sports'
import {
  DisclaimerNote,
  DivisionCTA,
  ProcessLine,
  SectionHeading,
  StatementBlock,
  TermGrid,
} from '../../components/wcg/DivisionComponents'
import BuildStatusBadge from '../../components/wcg/BuildStatusBadge'
import { getCorePageSeo } from '../../seo/pages'
import { sportsDivisionSchema, sportsFormatsSchema } from '../../seo/structured-data'
import {
  divisionAreas,
  divisionLinks,
  divisionPositioning,
  ecosystemActors,
  futureFormatsIntro,
  notAnAgency,
  platformBody,
  platformStatement,
  sportsFormats,
  sportsHero,
  sportsMeta,
  sportsPillars,
  sportsPriorities,
} from '../../content/sports'

const seo = getCorePageSeo('sports')

export default function SportsPage() {
  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={[
          ...sportsDivisionSchema(seo.seoTitle, seo.seoDescription),
          sportsFormatsSchema(
            sportsFormats.map((format) => ({
              name: `${format.sport} ${format.format}`,
              slug: format.slug,
            })),
            seo.seoTitle,
            seo.seoDescription,
          ),
        ]}
      />

      <SportsShell
        current="/sports"
        crumbs={[
          { label: 'Home', href: '/home' },
          { label: 'Industries', href: '/industries' },
          { label: 'WCG Sports' },
        ]}
        showFormats={false}
      >
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>{sportsMeta.divisionName}</RecordLabel>
            <RecordLabel>{sportsMeta.descriptor}</RecordLabel>
            <BuildStatusBadge status="in-development" label={sportsMeta.phaseLabel} />
          </div>

          <p className="wcg-meta mb-4">WCG-{sportsMeta.recordId}</p>
          <h1 className="wcg-display text-balance max-w-4xl">
            <span className="block">{sportsHero.title[0]}</span>
            <span className="block text-muted">{sportsHero.title[1]}</span>
          </h1>

          <p className="mt-8 wcg-body text-ink max-w-2xl">{sportsHero.lead}</p>
          <p className="mt-4 wcg-body text-muted max-w-2xl">{sportsHero.body}</p>

          <SportsParentNote className="mt-6" />

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={sportsHero.primaryCta.href} className="wcg-btn-primary wcg-focus">
              {sportsHero.primaryCta.label}
            </a>
            <Link to={sportsHero.secondaryCta.href} className="wcg-btn-secondary wcg-focus">
              {sportsHero.secondaryCta.label}
            </Link>
          </div>

          <p className="mt-8 wcg-caption text-muted max-w-xl">
            {sportsMeta.formatCount} competitive formats in design. None operating. Everything on
            these pages carries a label for what it actually is today.
          </p>
        </header>

        <section className="wcg-section-tight" aria-labelledby="positioning-heading">
          <RecordLabel>The Division</RecordLabel>
          <h2 id="positioning-heading" className="wcg-title text-balance mt-2 max-w-3xl">
            {divisionPositioning.headline}
          </h2>
          <p className="mt-6 wcg-body text-muted max-w-2xl">{divisionPositioning.body}</p>
          <div className="mt-10">
            <ProcessLine steps={[...divisionAreas]} label="Built around" />
          </div>
        </section>

        <Rule className="my-4" />

        <section className="wcg-section-tight" aria-labelledby="not-agency-heading">
          <SectionHeading
            titleId="not-agency-heading"
            label="Position"
            title={notAnAgency.headline}
          />
          <div className="wcg-reading space-y-5">
            {notAnAgency.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <StatementBlock
          lines={platformStatement.headline}
          note={platformStatement.note}
          className="my-16"
        />

        <section className="wcg-section-tight" aria-labelledby="platform-heading">
          <SectionHeading
            titleId="platform-heading"
            label="Sports is the platform"
            title="An environment around competition."
            body="The goal is not simply to organise games. WCG is building toward one connected system around the people, media, events, and commerce that surround the result."
          />
          <div className="wcg-reading space-y-5 mb-12">
            {platformBody.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <ActorGrid actors={ecosystemActors} />
        </section>

        <section className="wcg-section-tight" aria-labelledby="pillars-heading">
          <SectionHeading
            titleId="pillars-heading"
            label="Seven layers"
            title="What the division combines."
          />
          <PillarGrid pillars={sportsPillars} />
        </section>

        <Rule className="my-4" />

        <section id="formats" className="wcg-section-tight scroll-mt-24" aria-labelledby="formats-heading">
          <SectionHeading
            titleId="formats-heading"
            label="Formats"
            title="Currently building."
            body="Three planned competitive formats. None of them are leagues. None of them have run. Each is a design problem before it is a calendar."
          />
          <div>
            {sportsFormats.map((format) => (
              <FormatBlock key={format.slug} format={format} />
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-baseline justify-between gap-4 border-t border-mineral pt-8">
            <div>
              <h3 className="font-display text-xl text-ink">{futureFormatsIntro.headline}</h3>
              <p className="mt-2 wcg-caption text-muted max-w-xl">
                Additional sports are being watched, not committed. The architecture is sport-agnostic
                on purpose.
              </p>
            </div>
            <Link to="/sports/future" className="wcg-link text-small wcg-focus">
              Future formats →
            </Link>
          </div>
        </section>

        <Rule className="my-4" />

        <section className="wcg-section-tight" aria-labelledby="priorities-heading">
          <SectionHeading
            titleId="priorities-heading"
            label="Sequence"
            title="What gets built first."
            body="The order is the work. A website that describes an ecosystem is not the ecosystem."
          />
          <ol className="border-t border-mineral">
            {sportsPriorities.map((item, i) => (
              <li
                key={item}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-5 border-b border-mineral items-baseline"
              >
                <span className="md:col-span-1 wcg-meta">{String(i + 1).padStart(2, '0')}</span>
                <span className="md:col-span-11 wcg-body text-charcoal text-sm">{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <Rule className="my-4" />

        <section className="wcg-section-tight" aria-labelledby="links-heading">
          <SectionHeading
            titleId="links-heading"
            label="Inside WCG"
            title="Sports does not sit on its own."
            body="The reason this belongs inside Wilson Collective Group rather than beside it."
          />
          <DivisionLinkGrid links={divisionLinks} />
        </section>

        <Rule className="my-4" />

        <section className="wcg-section-tight" aria-labelledby="journal-heading">
          <SectionHeading
            titleId="journal-heading"
            label="From the Journal"
            title="Why this division exists"
          />
          <SportsJournalStrip />
        </section>

        <div className="mt-8">
          <TermGrid
            items={['Events', 'Athletes', 'Media', 'Platform', 'Partners', 'Culture']}
            columns={3}
          />
          <nav aria-label="Sports sections" className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/sports/events" className="wcg-link text-small wcg-focus">
              Events →
            </Link>
            <Link to="/sports/athletes" className="wcg-link text-small wcg-focus">
              Athletes →
            </Link>
            <Link to="/sports/media" className="wcg-link text-small wcg-focus">
              Media →
            </Link>
            <Link to="/sports/platform" className="wcg-link text-small wcg-focus">
              Platform →
            </Link>
            <Link to="/sports/culture" className="wcg-link text-small wcg-focus">
              Sports × Entertainment →
            </Link>
          </nav>
        </div>

        <Rule className="my-12" />

        <DivisionCTA
          title="The game is getting bigger."
          body="WCG Sports is in development. If you are a brand, venue, operator, or builder who wants to be in the conversation early, start there. There is nothing to register for yet."
          primaryHref="/sports/partners"
          primaryLabel="Partner With WCG"
          secondaryHref="/entertainment"
          secondaryLabel="WCG Entertainment"
          tertiaryHref="/building"
          tertiaryLabel="See what WCG is building →"
        />

        <DisclaimerNote>
          No athletes, teams, events, scores, rankings, or sponsors appear on this site, because
          WCG has not produced any yet. Where you would expect data, you will find the structure
          that will hold it.
        </DisclaimerNote>

        <div className="mt-8 flex flex-wrap gap-4 wcg-caption font-mono">
          <span>Ref. {sportsMeta.recordId}</span>
          <span>Updated {sportsMeta.lastUpdated}</span>
        </div>
      </SportsShell>
    </>
  )
}
