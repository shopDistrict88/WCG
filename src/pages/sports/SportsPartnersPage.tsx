import SeoHead from '../../components/wcg/SeoHead'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import { ConceptBlock, SportsShell } from '../../components/wcg/sports'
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
  brandsSportsIntro,
  brandsSportsServices,
  campaignFormula,
  partnerCategories,
  partnerOpportunities,
  partnersNote,
  talentCategories,
  talentIntro,
  talentServices,
} from '../../content/sports'

const seo = getCorePageSeo('sportsPartners')

export default function SportsPartnersPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <SportsShell
        current="/sports/partners"
        crumbs={[
          { label: 'Home', href: '/home' },
          { label: 'Sports', href: '/sports' },
          { label: 'Partners' },
        ]}
      >
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>Brands × Sports</RecordLabel>
            <BuildStatusBadge status="future" />
          </div>
          <h1 className="wcg-display text-balance max-w-4xl">{brandsSportsIntro.headline}</h1>
          <div className="mt-8 wcg-reading space-y-5">
            {brandsSportsIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        <section className="wcg-section-tight">
          <SectionHeading
            label="Campaign structure"
            title="Designed together from the start."
            body="Most sports sponsorship is a logo on a banner. The version worth building is a cultural campaign where the brand, the athlete, the event, and the media were never separate briefs."
          />
          <ProcessLine steps={campaignFormula.inputs} label="Inputs" />
          <p className="mt-6 wcg-meta">Output</p>
          <p className="mt-2 font-display text-2xl text-ink">{campaignFormula.output}</p>
          <TermGrid items={brandsSportsServices} columns={3} className="mt-10" />
        </section>

        <section className="wcg-section-tight" aria-labelledby="categories-heading">
          <SectionHeading
            titleId="categories-heading"
            label="Partner categories"
            title="Who this is being designed for."
          />
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-mineral border border-mineral">
            {partnerCategories.map((category) => (
              <li key={category.id} className="bg-paper p-4 sm:p-5">
                <span className="font-display text-base text-ink">{category.name}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-12 font-display text-lg text-ink">Opportunities</h3>
          <TermGrid items={partnerOpportunities} columns={3} className="mt-6" />
          <p className="mt-8 wcg-caption text-muted border-l-2 border-mineral-dark pl-4 max-w-3xl">
            {partnersNote}
          </p>
        </section>

        <Rule className="my-4" />

        <ConceptBlock
          label="WCG Talent"
          title={talentIntro.headline}
          status="in-development"
          paragraphs={[talentIntro.positioning, ...talentIntro.paragraphs]}
          titleId="talent-heading"
        >
          <TermGrid items={talentCategories} columns={3} />
          <h3 className="mt-12 font-display text-lg text-ink">Services being designed</h3>
          <TermGrid items={talentServices} columns={3} className="mt-6" />
        </ConceptBlock>

        <ConceptBlock
          label="Athlete brands"
          title={athleteBrandsIntro.headline}
          status="future"
          paragraphs={athleteBrandsIntro.paragraphs}
          note={athleteBrandsNote}
          titleId="athlete-brands-heading"
        >
          <ProcessLine steps={athleteBrandPipeline} label="Pipeline" />
          <TermGrid items={athleteBrandProjects} columns={3} className="mt-10" />
        </ConceptBlock>

        <DivisionCTA
          title="Become a partner."
          body="WCG Sports has no sponsors to announce. If you want to build alongside the division while it is still being designed, that conversation is open."
          primaryHref="/contact?type=sports"
          primaryLabel="Start a conversation"
          secondaryHref="/sports/culture"
          secondaryLabel="Sports × Entertainment"
          tertiaryHref="/partnerships"
          tertiaryLabel="WCG partnerships →"
        />

        <DisclaimerNote>
          WCG Talent is not an established agency and is not currently taking on clients. There is
          no roster, no sponsorship inventory, and no naming-rights product. Those would require
          events that have not happened.
        </DisclaimerNote>
      </SportsShell>
    </>
  )
}
