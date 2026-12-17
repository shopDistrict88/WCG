import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import { ConceptBlock, SportsShell } from '../../components/wcg/sports'
import {
  DisclaimerNote,
  DivisionCTA,
  SectionHeading,
  TermGrid,
} from '../../components/wcg/DivisionComponents'
import BuildStatusBadge from '../../components/wcg/BuildStatusBadge'
import { getCorePageSeo } from '../../seo/pages'
import {
  mediaFormats,
  mediaProperties,
  mediaPropertiesNote,
  sportsMediaIntro,
  studioServices,
  studiosIntro,
} from '../../content/sports'

const seo = getCorePageSeo('sportsMedia')

export default function SportsMediaPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <SportsShell
        current="/sports/media"
        crumbs={[
          { label: 'Home', href: '/home' },
          { label: 'Sports', href: '/sports' },
          { label: 'Media' },
        ]}
      >
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>Sports Media</RecordLabel>
            <BuildStatusBadge status="in-development" />
          </div>
          <h1 className="wcg-display text-balance max-w-4xl">{sportsMediaIntro.headline}</h1>
          <div className="mt-8 wcg-reading space-y-5">
            {sportsMediaIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        <section className="wcg-section-tight">
          <SectionHeading
            label="Formats"
            title="What the coverage can include."
            body="Capability, not a published slate. Photography and creative direction are existing WCG strengths. Pointing them at competition is the shorter distance."
          />
          <TermGrid items={mediaFormats} columns={3} />
        </section>

        <section className="wcg-section-tight" aria-labelledby="properties-heading">
          <SectionHeading
            titleId="properties-heading"
            label="Content properties"
            title="Named series under consideration."
            body={mediaPropertiesNote}
          />
          <ul className="border-t border-mineral">
            {mediaProperties.map((property) => (
              <li
                key={property.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-8 border-b border-mineral items-start"
              >
                <span className="md:col-span-2 wcg-meta">{property.code}</span>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl text-ink">{property.name}</h3>
                  <div className="mt-3">
                    <BuildStatusBadge status={property.status} />
                  </div>
                </div>
                <p className="md:col-span-6 wcg-body text-muted text-sm">{property.premise}</p>
              </li>
            ))}
          </ul>
        </section>

        <Rule className="my-4" />

        <ConceptBlock
          label="WCG Studios"
          title={studiosIntro.headline}
          status="in-development"
          paragraphs={studiosIntro.paragraphs}
          titleId="studios-heading"
        >
          <TermGrid items={studioServices} columns={3} />
        </ConceptBlock>

        <DivisionCTA
          title="Editorial sports photography. Not stock athleticism."
          body="The visual direction is specific because it is the thing most easily lost. When WCG covers an event, the work should look like WCG: considered, high-contrast, close to the subject."
          primaryHref="/sports/culture"
          primaryLabel="Sports × Entertainment"
          secondaryHref="/capabilities"
          secondaryLabel="WCG capabilities"
          tertiaryHref="/sports"
          tertiaryLabel="Back to WCG Sports →"
        />

        <DisclaimerNote>
          Nothing listed here has been produced, commissioned, or scheduled as a sports property.
          These are formats under consideration for a media layer that does not yet have games to
          document.
        </DisclaimerNote>

        <p className="mt-8">
          <Link to="/entertainment" className="wcg-link text-small wcg-focus">
            WCG Entertainment →
          </Link>
        </p>
      </SportsShell>
    </>
  )
}
