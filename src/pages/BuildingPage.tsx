import { Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import Breadcrumbs from '../components/wcg/Breadcrumbs'
import { RecordLabel, Rule } from '../components/wcg/ArchiveComponents'
import BuildStatusBadge from '../components/wcg/BuildStatusBadge'
import {
  DisclaimerNote,
  DivisionCTA,
  SectionHeading,
} from '../components/wcg/DivisionComponents'
import { getCorePageSeo } from '../seo/pages'
import { buildingCollectionSchema } from '../seo/structured-data'
import {
  buildingCategoryLabels,
  buildingIntro,
  groupedBuildingEntries,
} from '../content/building'
import { buildStatusIntro } from '../content/build-status'

const seo = getCorePageSeo('building')

export default function BuildingPage() {
  const groups = groupedBuildingEntries()

  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={buildingCollectionSchema(
          groups.flatMap((group) =>
            group.entries
              .filter((entry) => entry.href)
              .map((entry) => ({ name: entry.name, url: entry.href as string })),
          ),
          seo.seoTitle,
          seo.seoDescription,
        )}
      />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'Building' },
          ]}
        />

        <header className="border-b border-mineral pb-12 mb-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
            <RecordLabel>Roadmap</RecordLabel>
            <RecordLabel>Public record</RecordLabel>
          </div>
          <h1 className="wcg-display text-balance max-w-4xl">{buildingIntro.headline}</h1>
          <p className="mt-8 wcg-body text-ink max-w-2xl">{buildingIntro.lead}</p>
          <div className="mt-6 wcg-reading space-y-5">
            {buildingIntro.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="wcg-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </header>

        <section className="wcg-section-tight" aria-labelledby="status-heading">
          <SectionHeading
            titleId="status-heading"
            label="The labels"
            title={buildStatusIntro.headline}
            body={buildStatusIntro.body}
          />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-mineral border border-mineral">
            {groups.map((group) => (
              <li key={group.status} className="bg-paper p-5">
                <BuildStatusBadge status={group.status} />
                <p className="mt-3 wcg-caption text-muted">{group.meta.description}</p>
                <p className="mt-4 wcg-meta">{group.entries.length}</p>
              </li>
            ))}
          </ul>
        </section>

        <Rule className="my-4" />

        {groups.map((group) => (
          <section
            key={group.status}
            className="wcg-section-tight"
            aria-labelledby={`status-${group.status}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
              <div>
                <BuildStatusBadge status={group.status} />
                <h2 id={`status-${group.status}`} className="wcg-heading mt-3">
                  {group.meta.label}
                </h2>
                <p className="mt-2 wcg-caption text-muted max-w-xl">{group.meta.note}</p>
              </div>
              <span className="wcg-meta">{group.entries.length}</span>
            </div>

            <div className="hidden md:grid md:grid-cols-12 gap-4 pb-2 border-b border-mineral wcg-meta">
              <div className="col-span-3">Name</div>
              <div className="col-span-2">Category</div>
              <div className="col-span-2">Division</div>
              <div className="col-span-5">Direction</div>
            </div>

            {group.entries.map((entry) => {
              const body = (
                <>
                  <div className="md:col-span-3">
                    <h3 className="font-display text-lg text-ink">{entry.name}</h3>
                    <p className="mt-2 md:hidden wcg-caption text-muted">{entry.description}</p>
                  </div>
                  <div className="md:col-span-2 wcg-caption text-charcoal">
                    {buildingCategoryLabels[entry.category]}
                  </div>
                  <div className="md:col-span-2 wcg-caption text-muted">{entry.division}</div>
                  <div className="md:col-span-5">
                    <p className="wcg-body text-muted text-sm hidden md:block">{entry.description}</p>
                    {entry.direction && (
                      <p className="mt-2 wcg-caption text-muted-light">{entry.direction}</p>
                    )}
                    {entry.href && (
                      <span className="mt-2 inline-block wcg-link text-small">Open →</span>
                    )}
                  </div>
                </>
              )

              const className =
                'grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-6 border-b border-mineral items-start no-underline'

              return entry.href ? (
                <Link
                  key={entry.id}
                  to={entry.href}
                  className={`${className} hover:bg-paper-warm/60 wcg-focus -mx-[var(--space-inline)] px-[var(--space-inline)]`}
                >
                  {body}
                </Link>
              ) : (
                <div key={entry.id} className={className}>
                  {body}
                </div>
              )
            })}
          </section>
        ))}

        <DivisionCTA
          title="WCG isn't waiting for the future."
          body="Some of this is live. Some of it is being built. Some of it is only a direction. The labels are the contract."
          primaryHref="/sports"
          primaryLabel="WCG Sports"
          secondaryHref="/entertainment"
          secondaryLabel="WCG Entertainment"
          tertiaryHref="/ventures"
          tertiaryLabel="Venture directory →"
        />

        <DisclaimerNote>
          No progress percentages appear on this page. WCG does not track work in a way that would
          make a percentage true. Status is the only claim.
        </DisclaimerNote>
      </div>
    </>
  )
}
