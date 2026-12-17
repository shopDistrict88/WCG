import SeoHead from '../../components/wcg/SeoHead'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import { ConceptBlock, GameDayBlueprint, ModuleList, SportsShell } from '../../components/wcg/sports'
import {
  DisclaimerNote,
  DivisionCTA,
  SectionHeading,
  TermGrid,
} from '../../components/wcg/DivisionComponents'
import BuildStatusBadge from '../../components/wcg/BuildStatusBadge'
import { getCorePageSeo } from '../../seo/pages'
import {
  commandCenterIntro,
  commandCenterMetrics,
  commandCenterModules,
  communityCapabilities,
  communityIntro,
  platformAudiences,
  platformIntro,
  platformModules,
  willaCapabilities,
  willaExample,
  willaIntro,
  willaNote,
} from '../../content/sports'

const seo = getCorePageSeo('sportsPlatform')

export default function SportsPlatformPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <SportsShell
        current="/sports/platform"
        crumbs={[
          { label: 'Home', href: '/home' },
          { label: 'Sports', href: '/sports' },
          { label: 'Platform' },
        ]}
      >
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>WCG Sports Platform</RecordLabel>
            <BuildStatusBadge status="in-development" />
          </div>
          <h1 className="wcg-display text-balance max-w-4xl">{platformIntro.headline}</h1>
          <div className="mt-8 wcg-reading space-y-5">
            {platformIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        <section className="wcg-section-tight">
          <RecordLabel>One system connecting</RecordLabel>
          <TermGrid items={platformAudiences} columns={4} className="mt-6" />
        </section>

        <section className="wcg-section-tight" aria-labelledby="modules-heading">
          <SectionHeading
            titleId="modules-heading"
            label="Modules"
            title="Identity first. Community later."
            body="The public product is being designed alongside the internal operations software, inside the existing WCG operating system."
          />
          <ModuleList modules={platformModules} />
        </section>

        <section className="wcg-section-tight" aria-labelledby="gameday-heading">
          <SectionHeading
            titleId="gameday-heading"
            label="Live experience"
            title="Game day, shipped small."
            body="A first version that reliably shows a score, a clock, and a final result is worth more than an ambitious version that is wrong on a Saturday."
          />
          <GameDayBlueprint />
        </section>

        <Rule className="my-4" />

        <ConceptBlock
          label="Community"
          title={communityIntro.headline}
          status="future"
          paragraphs={communityIntro.paragraphs}
          titleId="community-heading"
        >
          <TermGrid items={communityCapabilities} columns={3} />
        </ConceptBlock>

        <ConceptBlock
          label="Command Center"
          title={commandCenterIntro.headline}
          status="in-development"
          paragraphs={commandCenterIntro.paragraphs}
          titleId="command-heading"
        >
          <TermGrid items={commandCenterModules} columns={4} />
          <h3 className="mt-12 font-display text-lg text-ink">Intended metrics</h3>
          <p className="mt-2 wcg-caption text-muted max-w-2xl">
            Names of numbers the operations dashboard would eventually show: not figures, because
            there is no activity to measure.
          </p>
          <TermGrid items={commandCenterMetrics} columns={3} className="mt-6" />
        </ConceptBlock>

        <ConceptBlock
          label="Willa"
          title={willaIntro.headline}
          status="future"
          paragraphs={willaIntro.paragraphs}
          note={willaNote}
          titleId="willa-heading"
        >
          <TermGrid items={willaCapabilities} columns={3} />
          <aside className="mt-12 border border-mineral p-6 md:p-8 bg-paper-warm">
            <p className="wcg-meta mb-4">Illustrative shape: not a real event</p>
            <p className="font-display text-lg text-ink">{willaExample.prompt}</p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              {willaExample.responseFields.map((field) => (
                <li
                  key={field}
                  className="flex items-baseline justify-between gap-4 border-b border-mineral py-2.5"
                >
                  <span className="wcg-caption text-charcoal">{field}</span>
                  <span className="wcg-meta text-muted-light" aria-hidden="true">
                    ·
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </ConceptBlock>

        <DivisionCTA
          title="Software WCG already knows how to build."
          body="The sports platform is a product problem, not a vendor problem. It will ship in modules, labelled honestly, and it will not invent rankings to look complete."
          primaryHref="/sports/events"
          primaryLabel="Event operations"
          secondaryHref="/building"
          secondaryLabel="Company roadmap"
          tertiaryHref="/sports"
          tertiaryLabel="Back to WCG Sports →"
        />

        <DisclaimerNote>
          No accounts, registrations, scores, or rankings exist. This page describes the system
          being designed, not software you can log into.
        </DisclaimerNote>
      </SportsShell>
    </>
  )
}
