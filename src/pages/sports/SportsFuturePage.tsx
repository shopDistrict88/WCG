import SeoHead from '../../components/wcg/SeoHead'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import { ConceptBlock, FormatIndex, SportsShell } from '../../components/wcg/sports'
import {
  DisclaimerNote,
  DivisionCTA,
  ProcessLine,
  SectionHeading,
  TermGrid,
} from '../../components/wcg/DivisionComponents'
import BuildStatusBadge from '../../components/wcg/BuildStatusBadge'
import { getCorePageSeo } from '../../seo/pages'
import {
  allDayComponents,
  allDayNote,
  experienceTypes,
  experiencesIntro,
  facilityIntro,
  facilityNote,
  facilityZones,
  futureFormats,
  futureFormatsIntro,
  gamingAreas,
  gamingIntro,
  gamingNote,
  sportsFormats,
  vaultCategories,
  vaultFeatures,
  vaultIntro,
  vaultNote,
} from '../../content/sports'

const seo = getCorePageSeo('sportsFuture')

export default function SportsFuturePage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <SportsShell
        current="/sports/future"
        crumbs={[
          { label: 'Home', href: '/home' },
          { label: 'Sports', href: '/sports' },
          { label: 'Future' },
        ]}
      >
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>Expansion</RecordLabel>
            <BuildStatusBadge status="exploring" />
          </div>
          <h1 className="wcg-display text-balance max-w-4xl">{futureFormatsIntro.headline}</h1>
          <div className="mt-8 wcg-reading space-y-5">
            {futureFormatsIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        <section className="wcg-section-tight" aria-labelledby="current-heading">
          <SectionHeading
            titleId="current-heading"
            label="Currently building"
            title="Three formats. In development."
          />
          <FormatIndex formats={sportsFormats} />
        </section>

        <section className="wcg-section-tight" aria-labelledby="exploring-heading">
          <SectionHeading
            titleId="exploring-heading"
            label="Exploring"
            title="Additional sports and competitive formats."
            body="Unranked. Uniformly exploring. Promoting any of these requires a decision, not enthusiasm. Most will never happen."
          />
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-mineral border border-mineral">
            {futureFormats.map((format) => (
              <li key={format.id} className="bg-paper p-4 sm:p-5">
                <span className="block font-display text-base text-ink">{format.name}</span>
                <span className="mt-3 block">
                  <BuildStatusBadge status={format.status} />
                </span>
              </li>
            ))}
          </ul>
        </section>

        <Rule className="my-4" />

        <ConceptBlock
          label="Experiences"
          title={experiencesIntro.headline}
          status="future"
          paragraphs={experiencesIntro.paragraphs}
          titleId="experiences-heading"
        >
          <TermGrid items={experienceTypes} columns={4} />
          <div className="mt-12 border border-mineral p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <RecordLabel>Flagship concept</RecordLabel>
              <BuildStatusBadge status="future" />
            </div>
            <h3 className="wcg-title">WCG All Day</h3>
            <p className="mt-4 wcg-body text-muted max-w-2xl">
              A full-day WCG experience where the tournament is one component rather than the
              whole event.
            </p>
            <ProcessLine steps={allDayComponents} label="Sport +" />
            <p className="mt-8 wcg-caption text-muted border-l-2 border-mineral-dark pl-4 max-w-3xl">
              {allDayNote}
            </p>
          </div>
        </ConceptBlock>

        <ConceptBlock
          label="WCG Vault"
          title={vaultIntro.headline}
          status="future"
          paragraphs={vaultIntro.paragraphs}
          note={vaultNote}
          titleId="vault-heading"
        >
          <TermGrid items={vaultCategories} columns={3} />
          <h3 className="mt-12 font-display text-lg text-ink">Intended features</h3>
          <TermGrid items={vaultFeatures} columns={3} className="mt-6" />
        </ConceptBlock>

        <ConceptBlock
          label="WCG Gaming"
          title={gamingIntro.headline}
          status="exploring"
          paragraphs={gamingIntro.paragraphs}
          note={gamingNote}
          titleId="gaming-heading"
        >
          <TermGrid items={gamingAreas} columns={4} />
        </ConceptBlock>

        <ConceptBlock
          label="WCG Athletic Club"
          title={facilityIntro.headline}
          status="long-term"
          paragraphs={facilityIntro.paragraphs}
          note={facilityNote}
          titleId="facility-heading"
        >
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-mineral border border-mineral">
            {facilityZones.map((zone) => (
              <li key={zone.id} className="bg-paper p-5">
                <span className="block font-display text-base text-ink">{zone.name}</span>
                <span className="mt-2 block wcg-caption text-muted">{zone.note}</span>
              </li>
            ))}
          </ul>
        </ConceptBlock>

        <DivisionCTA
          title="Ambition, labelled."
          body="This page is the furthest-out map WCG publishes for sports. The three formats in development are the only things currently being designed. Everything else is a direction."
          primaryHref="/building"
          primaryLabel="Company roadmap"
          secondaryHref="/sports"
          secondaryLabel="WCG Sports"
          tertiaryHref="/sports/partners"
          tertiaryLabel="Partner With WCG →"
        />

        <DisclaimerNote>
          WCG does not own a facility, authenticate memorabilia, operate a gaming league, or
          produce All Day. Those claims would require infrastructure that does not exist.
        </DisclaimerNote>
      </SportsShell>
    </>
  )
}
