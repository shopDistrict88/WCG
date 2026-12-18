import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import { categoryLabels, formatJournalDate, getJournalForVenture, readingTime } from '../../content/journal'
import { bithxrEditorial, bithxrExtensions } from '../../content/ventures/bithxr'
import type { Venture } from '../../content/types'
import { getVentureSeo } from '../../seo/ventures'
import { absoluteUrl } from '../../seo/config'
import { breadcrumbSchema, ventureWebPageSchema } from '../../seo/structured-data'

interface BithxrVenturePageProps {
  venture: Venture
}

export default function BithxrVenturePage({ venture }: BithxrVenturePageProps) {
  const copy = bithxrEditorial
  const seo = getVentureSeo(venture.slug)
  const journal = getJournalForVenture(venture.slug)
  const extensions = bithxrExtensions.filter((record) => record.status === 'published')

  const title = seo?.seoTitle ?? 'BITHXR — Beauty In The Heart Of The Revealer | Wilson Collective Group'
  const description =
    seo?.seoDescription ??
    'Discover BITHXR, an independent fashion venture by Wilson Collective Group exploring identity, imperfection, alternative fashion, and the beauty beyond conventional perception.'

  return (
    <article className="bithxr">
      <SeoHead
        title={title}
        description={description}
        path="/ventures/bithxr"
        titleAsIs
        jsonLd={[
          ventureWebPageSchema(venture.slug, {
            path: '/ventures/bithxr',
            seoTitle: title,
            seoDescription: description,
            h1: copy.legalName,
            supportingH2: copy.introduction.heading,
            primaryTopic: 'Independent fashion venture in development',
            supportingTopics: ['Alternative fashion', 'Identity and imperfection'],
            titleAsIs: true,
          }),
          breadcrumbSchema([
            { name: 'Home', url: '/home' },
            { name: 'Ventures', url: '/ventures' },
            { name: 'BITHXR' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Brand',
            name: 'BITHXR',
            alternateName: copy.legalName,
            slogan: copy.statements.primary,
            description,
            url: absoluteUrl('/ventures/bithxr'),
            parentOrganization: {
              '@type': 'Organization',
              name: 'Wilson Collective Group LLC',
            },
          },
        ]}
      />

      <header className="bithxr-hero">
        <div className="bithxr-inner">
          <nav className="bithxr-crumbs" aria-label="Breadcrumb">
            <Link to="/home">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/ventures">Ventures</Link>
            <span aria-hidden="true">/</span>
            <span>BITHXR</span>
          </nav>

          <p className="bithxr-kicker">BITHXR / A Wilson Collective Group venture</p>
          <h1 className="bithxr-display">
            <span>Beauty in the Heart</span>
            <span>of the Revealer.</span>
          </h1>
          <p className="bithxr-hero-copy">{copy.statements.hero}</p>
          <p className="bithxr-status">
            <span className="bithxr-status-mark" aria-hidden="true" />
            In development
          </p>
        </div>
      </header>

      <section className="bithxr-section" aria-labelledby="bithxr-seen">
        <div className="bithxr-inner bithxr-split">
          <div>
            <p className="bithxr-label">01 — Introduction</p>
            <h2 id="bithxr-seen" className="bithxr-heading">
              {copy.introduction.heading}
            </h2>
          </div>
          <div className="bithxr-prose">
            {copy.introduction.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <p className="bithxr-epigraph">
              {copy.statements.primary}
              <span>{copy.statements.secondary}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="bithxr-section bithxr-section--bone" aria-labelledby="bithxr-name">
        <div className="bithxr-inner">
          <p className="bithxr-label">02 — The name</p>
          <h2 id="bithxr-name" className="bithxr-heading">
            {copy.name.heading}
          </h2>
          <blockquote className="bithxr-passage">
            <p>{copy.name.passage}</p>
          </blockquote>
          <div className="bithxr-name-grid">
            <div>
              <h3>Beauty</h3>
              <p>{copy.name.beauty}</p>
            </div>
            <div>
              <h3>The heart</h3>
              <p>{copy.name.heart}</p>
            </div>
            <div>
              <h3>The revealer</h3>
              <p>{copy.name.revealer}</p>
            </div>
          </div>
          <p className="bithxr-prose bithxr-name-close">{copy.name.together}</p>
          <p className="bithxr-note">{copy.name.note}</p>
        </div>
      </section>

      <section className="bithxr-section" aria-labelledby="bithxr-company">
        <div className="bithxr-inner bithxr-split">
          <div>
            <p className="bithxr-label">03 — The company</p>
            <h2 id="bithxr-company" className="bithxr-heading">
              {copy.collective.heading}
            </h2>
          </div>
          <div>
            <div className="bithxr-prose">
              {copy.collective.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <ol className="bithxr-index">
              {copy.collective.explores.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bithxr-section bithxr-section--ash" aria-labelledby="bithxr-philosophy">
        <div className="bithxr-inner">
          <p className="bithxr-label">04 — Philosophy</p>
          <h2 id="bithxr-philosophy" className="bithxr-heading bithxr-heading--wide">
            {copy.philosophy.heading}
          </h2>
          <ol className="bithxr-pillars">
            {copy.philosophy.pillars.map((pillar) => (
              <li key={pillar.numeral}>
                <span>{pillar.numeral}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bithxr-section" aria-labelledby="bithxr-language">
        <div className="bithxr-inner bithxr-split">
          <div>
            <p className="bithxr-label">05 — Materials</p>
            <h2 id="bithxr-language" className="bithxr-heading">
              {copy.language.heading}
            </h2>
            <p className="bithxr-prose">{copy.language.intro}</p>
          </div>
          <ol className="bithxr-index">
            {copy.language.materials.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bithxr-section bithxr-section--line" aria-labelledby="bithxr-objects">
        <div className="bithxr-inner">
          <p className="bithxr-label">06 — Product development</p>
          <h2 id="bithxr-objects" className="bithxr-heading">
            {copy.objects.heading}
          </h2>
          <p className="bithxr-note bithxr-note--lead">{copy.objects.intro}</p>
          <ol className="bithxr-objects">
            {copy.objects.categories.map((category, index) => (
              <li key={category.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{category.title}</h3>
                  <p>{category.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="bithxr-concepts">
            <p>{copy.objects.conceptNote}</p>
            <ul>
              {copy.objects.conceptRefs.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bithxr-section bithxr-section--bone" aria-labelledby="bithxr-audience">
        <div className="bithxr-inner bithxr-split">
          <div>
            <p className="bithxr-label">07 — Audience</p>
            <h2 id="bithxr-audience" className="bithxr-heading">
              {copy.audience.heading}
            </h2>
          </div>
          <div className="bithxr-prose">
            {copy.audience.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bithxr-section" aria-labelledby="bithxr-roadmap">
        <div className="bithxr-inner">
          <p className="bithxr-label">08 — Roadmap</p>
          <h2 id="bithxr-roadmap" className="bithxr-heading">
            {copy.roadmap.heading}
          </h2>
          <p className="bithxr-note bithxr-note--lead">{copy.roadmap.note}</p>
          <ol className="bithxr-phases">
            {copy.roadmap.phases.map((phase) => (
              <li key={phase.id} className={phase.state === 'Underway' ? 'is-current' : undefined}>
                <div className="bithxr-phase-meta">
                  <span>Phase {phase.id}</span>
                  <span>{phase.state}</span>
                </div>
                <h3>{phase.title}</h3>
                <ul>
                  {phase.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bithxr-section bithxr-section--line" aria-labelledby="bithxr-journal">
        <div className="bithxr-inner">
          <div className="bithxr-journal-head">
            <div>
              <p className="bithxr-label">09 — Journal</p>
              <h2 id="bithxr-journal" className="bithxr-heading">
                From the journal.
              </h2>
            </div>
            <Link to="/journal?shelf=fashion" className="bithxr-link">
              Fashion shelf
            </Link>
          </div>
          <ol className="bithxr-journal">
            {journal.map((entry) => (
              <li key={entry.slug}>
                <Link to={`/journal/${entry.slug}`}>
                  <span className="bithxr-journal-meta">
                    {entry.series ? `${entry.series.number} / ${entry.series.label}` : entry.entryNumber}
                    <span aria-hidden="true"> · </span>
                    {categoryLabels[entry.category]}
                    <span aria-hidden="true"> · </span>
                    {readingTime(entry)}
                  </span>
                  <span className="bithxr-journal-title">{entry.title}</span>
                  <span className="bithxr-journal-summary">{entry.summary}</span>
                  <time dateTime={entry.publicationDate}>{formatJournalDate(entry.publicationDate)}</time>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {extensions.length > 0 && (
        <section className="bithxr-section" aria-labelledby="bithxr-record">
          <div className="bithxr-inner">
            <h2 id="bithxr-record" className="bithxr-heading">
              Record.
            </h2>
            <ul className="bithxr-journal">
              {extensions.map((record) => (
                <li key={record.slug}>
                  {record.href ? (
                    <Link to={record.href}>
                      <span className="bithxr-journal-meta">{record.kind}</span>
                      <span className="bithxr-journal-title">{record.title}</span>
                      <span className="bithxr-journal-summary">{record.summary}</span>
                    </Link>
                  ) : (
                    <div>
                      <span className="bithxr-journal-meta">{record.kind}</span>
                      <span className="bithxr-journal-title">{record.title}</span>
                      <span className="bithxr-journal-summary">{record.summary}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <footer className="bithxr-close">
        <div className="bithxr-inner">
          <p className="bithxr-close-statement">{copy.statements.close}</p>
          <p className="bithxr-close-name">
            Beauty In The Heart Of The Revealer
            <span>An independent venture by Wilson Collective Group.</span>
          </p>
          <nav className="bithxr-close-nav" aria-label="Continue">
            <Link to="/ventures">Venture directory</Link>
            <Link to="/services/clothing-brand-development">Clothing brand development</Link>
            {journal.map((entry) => (
              <Link key={entry.slug} to={`/journal/${entry.slug}`}>
                {entry.series ? `${entry.series.number} / ${entry.series.label}` : entry.title}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </article>
  )
}
