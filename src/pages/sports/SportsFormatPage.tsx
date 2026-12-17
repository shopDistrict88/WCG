import { Link, useParams } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import {
  CapabilityGroups,
  FormatIndex,
  FormatNote,
  SportsParentNote,
  SportsShell,
} from '../../components/wcg/sports'
import {
  DivisionCTA,
  SectionHeading,
  TermGrid,
} from '../../components/wcg/DivisionComponents'
import BuildStatusBadge from '../../components/wcg/BuildStatusBadge'
import { getCorePageSeo } from '../../seo/pages'
import { getSportsFormat, sportsFormats } from '../../content/sports'
import NotFoundPage from '../NotFoundPage'

const seoKeys = {
  basketball: 'sportsBasketball',
  soccer: 'sportsSoccer',
  football: 'sportsFootball',
} as const

export default function SportsFormatPage() {
  const { slug } = useParams()
  const format = getSportsFormat(slug ?? '')
  if (!format) return <NotFoundPage />

  const seo = getCorePageSeo(seoKeys[format.slug])

  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <SportsShell
        current={`/sports/${format.slug}`}
        crumbs={[
          { label: 'Home', href: '/home' },
          { label: 'Sports', href: '/sports' },
          { label: `${format.sport} ${format.format}` },
        ]}
      >
        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>{format.code}</RecordLabel>
            <BuildStatusBadge status={format.status} />
          </div>

          <h1 className="wcg-display leading-[0.95] text-balance">
            <span className="block">{format.sport}</span>
            <span className="block text-muted-light font-mono tracking-[-0.02em]">
              {format.format}
            </span>
          </h1>

          <p className="mt-8 wcg-body text-ink max-w-2xl">{format.tagline}</p>
          <SportsParentNote className="mt-6" />
        </header>

        <section className="wcg-section-tight">
          <div className="wcg-reading space-y-5">
            {format.description.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="wcg-section-tight" aria-labelledby="rationale-heading">
          <SectionHeading
            titleId="rationale-heading"
            label="Why this format"
            title={format.rationale.headline}
          />
          <div className="wcg-reading space-y-5">
            {format.rationale.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="wcg-section-tight">
          <RecordLabel>Character</RecordLabel>
          <TermGrid items={format.characteristics} columns={3} className="mt-6" />
        </section>

        <Rule className="my-4" />

        <section className="wcg-section-tight" aria-labelledby="capabilities-heading">
          <SectionHeading
            titleId="capabilities-heading"
            label="Planned capabilities"
            title="Designed, not available."
            body="These groups describe what is being built. Status sits on the group so nothing in the list can be read as bookable."
          />
          <CapabilityGroups groups={format.capabilityGroups} />
        </section>

        <FormatNote>{format.note}</FormatNote>

        <section className="wcg-section-tight" aria-labelledby="other-formats-heading">
          <SectionHeading
            titleId="other-formats-heading"
            label="Also in development"
            title="The other formats."
          />
          <FormatIndex formats={sportsFormats.filter((item) => item.slug !== format.slug)} />
        </section>

        <DivisionCTA
          title={`${format.sport} ${format.format} is in development.`}
          body="There is nothing to register for. If you want to follow the work, start with events and the athlete record."
          primaryHref="/sports/events"
          primaryLabel="Event architecture"
          secondaryHref="/sports/athletes"
          secondaryLabel="Athlete record"
          tertiaryHref="/sports"
          tertiaryLabel="Back to WCG Sports →"
        />

        <p className="mt-8">
          <Link to="/sports" className="wcg-link text-small wcg-focus">
            All sports →
          </Link>
        </p>
      </SportsShell>
    </>
  )
}
