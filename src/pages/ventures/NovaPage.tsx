import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import NovaRecord from '../../components/wcg/ventures/NovaRecord'
import { categoryLabels, getJournalForVenture, readingTime } from '../../content/journal'
import { novaExhibition } from '../../content/ventures/divergent'
import { absoluteUrl } from '../../seo/config'
import { breadcrumbSchema } from '../../seo/structured-data'

const title = 'EXHIBITION 001: NOVA — Divergent Studios | Wilson Collective Group'
const description =
  'Explore the development of NOVA, the first exhibition by Divergent Studios, investigating heavyweight streetwear, expressive proportions, garment construction, and contemporary fashion.'
const path = '/ventures/divergent-studios/exhibitions/nova'

export default function NovaPage() {
  const notes = getJournalForVenture('divergent-studios').filter((entry) => entry.series)

  return (
    <article className="ds">
      <SeoHead
        title={title}
        description={description}
        path={path}
        titleAsIs
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: title,
            description,
            url: absoluteUrl(path),
            about: {
              '@type': 'CreativeWork',
              name: novaExhibition.fullTitle,
              description: novaExhibition.summary,
              creator: { '@type': 'Brand', name: 'Divergent Studios' },
            },
          },
          breadcrumbSchema([
            { name: 'Home', url: '/home' },
            { name: 'Ventures', url: '/ventures' },
            { name: 'Divergent Studios', url: '/ventures/divergent-studios' },
            { name: novaExhibition.fullTitle },
          ]),
        ]}
      />

      <header className="ds-hero">
        <div className="ds-inner">
          <nav className="ds-crumbs" aria-label="Breadcrumb">
            <Link to="/home">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/ventures/divergent-studios">Divergent Studios</Link>
            <span aria-hidden="true">/</span>
            <span>NOVA</span>
          </nav>
          <p className="ds-kicker">Exhibition 001 · In development</p>
          <h1 className="ds-display">
            <span>Nova.</span>
          </h1>
          <p className="ds-hero-copy">{novaExhibition.statement}</p>
          <dl className="ds-meta-row">
            <div>
              <dt>Studio</dt>
              <dd>Divergent Studios</dd>
            </div>
            <div>
              <dt>Direction</dt>
              <dd>{novaExhibition.direction}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{novaExhibition.status}</dd>
            </div>
          </dl>
          <p className="ds-now">
            {novaExhibition.yearNote}
            <strong>{novaExhibition.focus}</strong>
          </p>
          <div className="ds-actions">
            <a href="#nova-statement">Read the statement</a>
            <Link to="/ventures/divergent-studios">Return to the studio</Link>
          </div>
        </div>
      </header>

      <section className="ds-section ds-section--white">
        <div className="ds-inner ds-split">
          <p className="ds-label">{novaExhibition.fullTitle}</p>
          <p className="ds-prose ds-prose--single">{novaExhibition.summary}</p>
        </div>
      </section>

      <NovaRecord />

      <section className="ds-section ds-section--white" id="notes">
        <div className="ds-inner">
          <h2 className="ds-heading">From the journal</h2>
          <ol className="ds-journal">
            {notes.map((entry) => (
              <li key={entry.slug}>
                <Link to={`/journal/${entry.slug}`}>
                  <span>
                    {entry.series?.navLabel} / {entry.series?.number} · {categoryLabels[entry.category]} ·{' '}
                    {readingTime(entry)}
                  </span>
                  <strong>{entry.title}</strong>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </article>
  )
}
