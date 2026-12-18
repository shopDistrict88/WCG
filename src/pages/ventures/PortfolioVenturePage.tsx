import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import { JournalEntryCard } from '../../components/wcg/JournalComponents'
import { portfolioBySlug } from '../../content/portfolio/editorials'
import { getJournalEntry, getSeriesEntries } from '../../content/journal'
import { classificationLabels, relationshipLabels, statusLabels } from '../../content/site'
import type { Venture } from '../../content/types'
import { getVentureSeo } from '../../seo/ventures'
import { absoluteUrl } from '../../seo/config'
import { breadcrumbSchema, ventureWebPageSchema } from '../../seo/structured-data'
import { ventureServiceLinks } from '../../content/growth/pages'

export default function PortfolioVenturePage({ venture }: { venture: Venture }) {
  const copy = portfolioBySlug[venture.slug]
  const seo = getVentureSeo(venture.slug)
  if (!copy || !seo) return null

  const series = getSeriesEntries(copy.seriesName)
  const earlier = (venture.relatedJournal ?? [])
    .map((slug) => getJournalEntry(slug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))
  const groups = venture.record.featureGroups ?? []
  const modules = venture.record.modules ?? []
  const safety = venture.record.safetyNotes ?? []

  return (
    <article className={`pf pf-${copy.theme}`} data-theme={copy.theme}>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        type="website"
        titleAsIs={seo.titleAsIs}
        jsonLd={[
          ventureWebPageSchema(venture.slug, seo),
          breadcrumbSchema([
            { name: 'Home', url: '/home' },
            { name: 'Ventures', url: '/ventures' },
            { name: venture.name },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Brand',
            name: venture.name,
            description: seo.seoDescription,
            url: absoluteUrl(seo.path),
            parentOrganization: { '@type': 'Organization', name: 'Wilson Collective Group LLC' },
          },
        ]}
      />

      <header className="pf-hero">
        <Breadcrumbs
          includeSchema={false}
          items={[
            { label: 'Index', href: '/' },
            { label: 'Ventures', href: '/ventures' },
            { label: venture.name },
          ]}
        />
        <p className="pf-kicker">{classificationLabels[venture.classification]}</p>
        <h1>{venture.name}</h1>
        <p className="pf-position">{copy.positioning}</p>
        <div className="pf-facts">
          <div>
            <span>Status</span>
            <strong>{statusLabels[venture.status]}</strong>
          </div>
          <div>
            <span>Relationship</span>
            <strong>{relationshipLabels[venture.relationship]}</strong>
          </div>
          <div>
            <span>Phase</span>
            <strong>{venture.currentPhase}</strong>
          </div>
        </div>
        <p className="pf-purpose">{copy.purpose}</p>
        <p className="pf-hero-line">
          {copy.hero[0]}
          <span>{copy.hero[1]}</span>
        </p>
      </header>

      {copy.sections.map((section) => (
        <section key={section.id} id={section.id} className="pf-section">
          <p className="pf-kicker">{section.kicker}</p>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
          {section.points && (
            <ol className="pf-points">
              {section.points.map((point) => (
                <li key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}

      {(groups.length > 0 || modules.length > 0) && (
        <section id="record" className="pf-section pf-record">
          <p className="pf-kicker">Development record</p>
          <h2>What the current record describes</h2>
          <p>
            The lists below come from the existing venture record. Items marked as planned, explored, or
            in development are not public product features and are not available for purchase or subscription.
          </p>
          {modules.length > 0 && (
            <ol className="pf-points">
              {modules.map((module) => (
                <li key={module.name}>
                  <h3>{module.name}</h3>
                  <p>{module.description}</p>
                </li>
              ))}
            </ol>
          )}
          {groups.map((group) => (
            <div key={group.title} className="pf-group">
              <h3>{group.title}</h3>
              {group.description && <p>{group.description}</p>}
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {safety.length > 0 && (
        <section id="boundaries" className="pf-section">
          <p className="pf-kicker">Boundaries</p>
          <h2>What this venture will not claim</h2>
          <ul className="pf-notes">
            {safety.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      )}

      <section id="roadmap" className="pf-section">
        <p className="pf-kicker">Roadmap</p>
        <h2>Development sequence</h2>
        <p>States describe sequence. They are not completion percentages, and Ahead does not mean scheduled.</p>
        <ol className="pf-phases">
          {copy.phases.map((phase) => (
            <li key={phase.id}>
              <div>
                <span>{phase.id}</span>
                <strong>{phase.state}</strong>
              </div>
              <h3>{phase.title}</h3>
              <p>{phase.note}</p>
              <ul>
                {phase.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section id="journal" className="pf-section pf-journal">
        <p className="pf-kicker">{copy.seriesName}</p>
        <h2>Journal</h2>
        <div>
          {series.map((entry) => (
            <JournalEntryCard key={entry.id} entry={entry} />
          ))}
        </div>
        {earlier.length > 0 && (
          <>
            <h3 className="pf-earlier">Earlier records</h3>
            <ul className="pf-links">
              {earlier.map((entry) => (
                <li key={entry.id}>
                  <Link to={`/journal/${entry.slug}`}>{entry.title}</Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section id="close" className="pf-close">
        {copy.close.split('\n').map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>

      {ventureServiceLinks[venture.slug] && (
        <nav className="pf-nav" aria-label="Related services">
          {ventureServiceLinks[venture.slug].map((link) => (
            <Link key={link.href} to={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}

      <nav className="pf-nav" aria-label="Related records">
        {copy.links.map((link) => (
          <Link key={link.href} to={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </article>
  )
}
