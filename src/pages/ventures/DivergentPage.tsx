import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import NovaRecord from '../../components/wcg/ventures/NovaRecord'
import { categoryLabels, formatJournalDate, getJournalForVenture, readingTime } from '../../content/journal'
import type { Venture } from '../../content/types'
import {
  archivePath,
  divergentEditorial,
  divergentExtensions,
  novaExhibition,
  novaPath,
  studioDevelopment,
} from '../../content/ventures/divergent'
import { absoluteUrl } from '../../seo/config'
import { getVentureSeo } from '../../seo/ventures'
import { breadcrumbSchema, ventureWebPageSchema } from '../../seo/structured-data'

interface DivergentPageProps {
  venture: Venture
}

export default function DivergentPage({ venture }: DivergentPageProps) {
  const copy = divergentEditorial
  const seo = getVentureSeo(venture.slug)
  const journal = getJournalForVenture(venture.slug).filter((entry) => entry.series?.name)
  const extensions = divergentExtensions.filter((record) => record.status === 'published')
  const title = seo?.seoTitle ?? 'Divergent Studios — Independent Fashion & Design | Wilson Collective Group'
  const description =
    seo?.seoDescription ??
    'Discover Divergent Studios, an independent fashion and design venture by Wilson Collective Group exploring experimental streetwear, garment construction, and conceptual exhibitions.'

  return (
    <article className="ds">
      <SeoHead
        title={title}
        description={description}
        path="/ventures/divergent-studios"
        titleAsIs
        jsonLd={[
          ventureWebPageSchema(venture.slug, {
            path: '/ventures/divergent-studios',
            seoTitle: title,
            seoDescription: description,
            h1: 'Divergent Studios',
            supportingH2: copy.studio.heading,
            primaryTopic: 'Independent fashion and design venture in development',
            supportingTopics: ['Experimental streetwear', 'EXHIBITION 001: NOVA'],
            titleAsIs: true,
          }),
          breadcrumbSchema([
            { name: 'Home', url: '/home' },
            { name: 'Ventures', url: '/ventures' },
            { name: 'Divergent Studios' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Brand',
            name: 'Divergent Studios',
            slogan: copy.statements.primary,
            description,
            url: absoluteUrl('/ventures/divergent-studios'),
            parentOrganization: {
              '@type': 'Organization',
              name: 'Wilson Collective Group LLC',
            },
          },
        ]}
      />

      <header className="ds-hero">
        <div className="ds-inner">
          <nav className="ds-crumbs" aria-label="Breadcrumb">
            <Link to="/home">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/ventures">Ventures</Link>
            <span aria-hidden="true">/</span>
            <span>Divergent Studios</span>
          </nav>
          <p className="ds-kicker">An independent fashion & design venture</p>
          <h1 className="ds-display">
            <span>Divergent</span>
            <span>Studios.</span>
          </h1>
          <p className="ds-hero-copy">{copy.statements.hero}</p>
          <dl className="ds-meta-row">
            <div>
              <dt>Parent</dt>
              <dd>Wilson Collective Group</dd>
            </div>
            <div>
              <dt>Field</dt>
              <dd>Fashion & Design</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>In development</dd>
            </div>
          </dl>
          <p className="ds-now">
            Current development
            <strong>{novaExhibition.fullTitle}</strong>
          </p>
          <div className="ds-actions">
            <a href="#studio">Discover the studio</a>
            <Link to={novaPath}>Explore NOVA</Link>
          </div>
        </div>
      </header>

      <section className="ds-section ds-section--white" id="studio">
        <div className="ds-inner ds-split">
          <h2 className="ds-heading">{copy.studio.heading}</h2>
          <div className="ds-prose">
            {copy.studio.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="ds-section" id="name">
        <div className="ds-inner">
          <p className="ds-label">The name</p>
          <h2 className="ds-heading">{copy.name.heading}</h2>
          <div className="ds-split ds-split--top">
            <p className="ds-prose ds-prose--single">{copy.name.divergent}</p>
            <ul className="ds-index">
              {copy.name.forms.map((form) => (
                <li key={form}>{form}</li>
              ))}
            </ul>
          </div>
          <p className="ds-prose ds-prose--single ds-measure">{copy.name.studios}</p>
          <p className="ds-prose ds-prose--single ds-measure">{copy.name.beyond}</p>
          <blockquote className="ds-passage">{copy.name.passage}</blockquote>
        </div>
      </section>

      <section className="ds-manifesto" id="manifesto">
        <div className="ds-inner">
          <h2>{copy.manifesto.heading}</h2>
          {copy.manifesto.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p className="ds-manifesto-close">{copy.manifesto.close}</p>
        </div>
      </section>

      <section className="ds-section ds-section--white" id="pillars">
        <div className="ds-inner">
          <p className="ds-label">Philosophy</p>
          <h2 className="ds-heading">The expected is only the beginning.</h2>
          <ol className="ds-pillars">
            {copy.pillars.map((pillar) => (
              <li key={pillar.numeral}>
                <span>{pillar.numeral}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ds-section" id="collective">
        <div className="ds-inner">
          <p className="ds-label">Within Wilson Collective Group</p>
          <h2 className="ds-heading">{copy.collective.heading}</h2>
          <div className="ds-prose ds-measure">
            {copy.collective.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="ds-compare">
            {copy.collective.comparisons.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.focus}</dd>
              </div>
            ))}
          </dl>
          <p className="ds-note ds-note--lead">The studio is a place to develop the following capabilities. They are interests, not completed departments.</p>
          <ul className="ds-index">
            {copy.collective.explores.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ds-section ds-section--line" id="exhibitions">
        <div className="ds-inner ds-split">
          <h2 className="ds-heading">{copy.exhibitionSystem.heading}</h2>
          <div>
            <p className="ds-prose ds-prose--single">{copy.exhibitionSystem.intro}</p>
            <ul className="ds-index">
              {copy.exhibitionSystem.mayInclude.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="ds-actions">
              <Link to={archivePath}>Exhibition archive</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="ds-exhibit-banner" aria-labelledby="nova-banner">
        <div className="ds-inner">
          <p className="ds-label">Current exhibition</p>
          <h2 id="nova-banner">
            <span>001</span>
            {novaExhibition.title}
          </h2>
          <p>{novaExhibition.statement}</p>
          <p>{novaExhibition.summary}</p>
        </div>
      </section>

      <NovaRecord />

      <section className="ds-section ds-section--white" id="studio-development">
        <div className="ds-inner">
          <p className="ds-label">Studio development</p>
          <h2 className="ds-heading">Records not assigned to NOVA.</h2>
          <p className="ds-lede">
            The public record confirms one NOVA garment group: the heavyweight matching set. The
            identifiers below are kept because they exist in the development archive. Their
            exhibition is unconfirmed, and no measurements or images are published. Women’s studies
            are recorded as their own work.
          </p>
          <ul className="ds-records">
            {studioDevelopment.map((item) => (
              <li key={item.id}>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ds-section" id="audience">
        <div className="ds-inner ds-split">
          <h2 className="ds-heading">{copy.audience.heading}</h2>
          <div className="ds-prose">
            {copy.audience.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="ds-section ds-section--line" id="roadmap">
        <div className="ds-inner">
          <p className="ds-label">Development</p>
          <h2 className="ds-heading">Where the work actually is.</h2>
          <ol className="ds-phases">
            {copy.roadmap.map((phase) => (
              <li key={phase.id} className={phase.state === 'Underway' ? 'is-current' : undefined}>
                <p className="ds-phase-meta">
                  <span>Phase {phase.id}</span>
                  <span>{phase.state}</span>
                </p>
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
        </div>
      </section>

      <section className="ds-section ds-section--white" id="journal">
        <div className="ds-inner">
          <div className="ds-journal-head">
            <h2 className="ds-heading">Studio Notes</h2>
            <Link to="/journal?shelf=fashion">Journal</Link>
          </div>
          <ol className="ds-journal">
            {journal.map((entry) => (
              <li key={entry.slug}>
                <Link to={`/journal/${entry.slug}`}>
                  <span>
                    {entry.series?.navLabel ?? 'Notes'} / {entry.series?.number} · {categoryLabels[entry.category]} ·{' '}
                    {readingTime(entry)} · {formatJournalDate(entry.archiveDate)}
                  </span>
                  <strong>{entry.title}</strong>
                  <em>{entry.summary}</em>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {extensions.length > 0 && (
        <section className="ds-section" aria-label="Studio records">
          <div className="ds-inner">
            <ul className="ds-journal">
              {extensions.map((record) => (
                <li key={record.slug}>
                  {record.href ? <Link to={record.href}>{record.title}</Link> : <div>{record.title}</div>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <footer className="ds-close">
        <div className="ds-inner">
          <p className="ds-close-line">{copy.statements.manifesto}</p>
          <p className="ds-close-primary">{copy.statements.primary}</p>
          <p className="ds-close-name">
            Divergent Studios
            <span>An independent venture by Wilson Collective Group</span>
          </p>
          <nav className="ds-close-nav" aria-label="Continue">
            <Link to="/ventures">Venture directory</Link>
            <Link to="/services/clothing-brand-development">Clothing brand development</Link>
            <Link to={novaPath}>EXHIBITION 001: NOVA</Link>
            <Link to={archivePath}>Archive</Link>
            {journal.map((entry) => (
              <Link key={entry.slug} to={`/journal/${entry.slug}`}>
                {entry.series?.number} / {entry.series?.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </article>
  )
}
