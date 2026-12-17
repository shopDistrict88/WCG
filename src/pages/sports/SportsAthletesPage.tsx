import SeoHead from '../../components/wcg/SeoHead'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import {
  AthleteCardBlueprint,
  AthleteCardSlots,
  ConceptBlock,
  GameDayBlueprint,
  ProfileSchema,
  SportsShell,
} from '../../components/wcg/sports'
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
  athleteBrandPipeline,
  athleteBrandProjects,
  athleteBrandsIntro,
  athleteBrandsNote,
  athleteCardConcept,
  athleteProfileSections,
  athletesIntro,
  gameModelIntro,
  gameRecordFields,
  rankingsIntro,
  statModels,
  teamManagement,
  teamProfileFields,
  teamsIntro,
} from '../../content/sports'

const seo = getCorePageSeo('sportsAthletes')

export default function SportsAthletesPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <SportsShell
        current="/sports/athletes"
        crumbs={[
          { label: 'Home', href: '/home' },
          { label: 'Sports', href: '/sports' },
          { label: 'Athletes' },
        ]}
      >
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>Athletes</RecordLabel>
            <BuildStatusBadge status="in-development" />
          </div>
          <h1 className="wcg-display text-balance max-w-4xl">{athletesIntro.headline}</h1>
          <div className="mt-8 wcg-reading space-y-5">
            {athletesIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        <section className="wcg-section-tight" aria-labelledby="card-heading">
          <SectionHeading
            titleId="card-heading"
            label="WCG Athlete Card"
            title={athleteCardConcept.headline}
            body={athleteCardConcept.paragraphs[0]}
          />
          <p className="wcg-body text-muted max-w-2xl mb-10">{athleteCardConcept.paragraphs[1]}</p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <AthleteCardBlueprint />
            </div>
            <div className="lg:col-span-7">
              <AthleteCardSlots />
              <p className="mt-8 wcg-caption text-muted border-l-2 border-mineral-dark pl-4">
                {athleteCardConcept.note}
              </p>
            </div>
          </div>
        </section>

        <section className="wcg-section-tight" aria-labelledby="profile-heading">
          <SectionHeading
            titleId="profile-heading"
            label="Profile model"
            title="What the record holds."
            body="Fields exist. Data does not. Empty is more honest than estimated."
          />
          <ProfileSchema sections={athleteProfileSections} />
        </section>

        <Rule className="my-4" />

        <ConceptBlock
          label="Teams"
          title={teamsIntro.headline}
          status="in-development"
          paragraphs={teamsIntro.paragraphs}
          titleId="teams-heading"
        >
          <TermGrid items={teamProfileFields} columns={3} />
          <h3 className="mt-12 font-display text-lg text-ink">Captain tools</h3>
          <ul className="mt-6 border-t border-mineral">
            {teamManagement.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-5 border-b border-mineral items-baseline"
              >
                <span className="md:col-span-3 font-display text-base text-ink">{item.label}</span>
                <span className="md:col-span-7 wcg-caption text-muted">{item.description}</span>
                <span className="md:col-span-2 md:text-right">
                  <BuildStatusBadge status={item.status} />
                </span>
              </li>
            ))}
          </ul>
        </ConceptBlock>

        <section className="wcg-section-tight" aria-labelledby="gameday-heading">
          <SectionHeading
            titleId="gameday-heading"
            label="Game day"
            title={gameModelIntro.headline}
            body={gameModelIntro.paragraphs[0]}
          />
          <p className="wcg-body text-muted max-w-2xl mb-10">{gameModelIntro.paragraphs[1]}</p>
          <GameDayBlueprint />
          <h3 className="mt-12 font-display text-lg text-ink">Shared game record</h3>
          <TermGrid items={gameRecordFields} columns={3} className="mt-6" />
          <h3 className="mt-12 font-display text-lg text-ink">Sport-specific statistics</h3>
          <p className="mt-3 wcg-caption text-muted max-w-2xl">
            Architecture only. These models will attach to the shared game record when games exist.
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-px bg-mineral border border-mineral">
            {statModels.map((model) => (
              <div key={model.format} className="bg-paper p-6">
                <p className="wcg-meta">{model.label}</p>
                <ul className="mt-4 space-y-2">
                  {model.stats.map((stat) => (
                    <li key={stat} className="wcg-caption font-mono text-charcoal">
                      {stat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="wcg-section-tight" aria-labelledby="rankings-heading">
          <SectionHeading
            titleId="rankings-heading"
            label="Rankings"
            title={rankingsIntro.headline}
          />
          <div className="wcg-reading space-y-5">
            {rankingsIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-8 wcg-caption text-muted border-l-2 border-mineral-dark pl-4 max-w-3xl">
            {rankingsIntro.note}
          </p>
        </section>

        <Rule className="my-4" />

        <ConceptBlock
          label="Athlete brands"
          title={athleteBrandsIntro.headline}
          status="future"
          paragraphs={athleteBrandsIntro.paragraphs}
          note={athleteBrandsNote}
          titleId="brands-heading"
        >
          <ProcessLine steps={athleteBrandPipeline} label="Pipeline" />
          <TermGrid items={athleteBrandProjects} columns={3} className="mt-10" />
        </ConceptBlock>

        <DivisionCTA
          title="No athlete cards exist."
          body="When WCG records a game, the profile will fill from that game. Until then the card stays empty on purpose."
          primaryHref="/sports/media"
          primaryLabel="Sports media"
          secondaryHref="/sports/partners"
          secondaryLabel="WCG Talent"
          tertiaryHref="/sports"
          tertiaryLabel="Back to WCG Sports →"
        />

        <DisclaimerNote>
          There are no named athletes, teams, statistics, or rankings on this page. Inventing them
          would undermine the record this system is being built to hold.
        </DisclaimerNote>
      </SportsShell>
    </>
  )
}
