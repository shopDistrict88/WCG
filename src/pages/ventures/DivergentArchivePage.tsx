import { Link } from 'react-router-dom'
import SeoHead from '../../components/wcg/SeoHead'
import { categoryLabels, getJournalForVenture, readingTime } from '../../content/journal'
import { archivePath, divergentArchive, studioDevelopment } from '../../content/ventures/divergent'
import { absoluteUrl } from '../../seo/config'
import { breadcrumbSchema } from '../../seo/structured-data'

const title = 'Divergent Studios Archive | Wilson Collective Group'
const description =
  'The exhibition archive of Divergent Studios. EXHIBITION 001: NOVA is the only confirmed exhibition. Later collections are not announced.'

export default function DivergentArchivePage() {
  const notes = getJournalForVenture('divergent-studios').filter((entry) => entry.series)

  return (
    <article className="ds">
      <SeoHead
        title={title}
        description={description}
        path={archivePath}
        titleAsIs
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: title,
            description,
            url: absoluteUrl(archivePath),
          },
          breadcrumbSchema([
            { name: 'Home', url: '/home' },
            { name: 'Ventures', url: '/ventures' },
            { name: 'Divergent Studios', url: '/ventures/divergent-studios' },
            { name: 'Archive' },
          ]),
        ]}
      />

      <header className="ds-hero ds-hero--archive">
        <div className="ds-inner">
          <nav className="ds-crumbs" aria-label="Breadcrumb">
            <Link to="/home">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/ventures/divergent-studios">Divergent Studios</Link>
            <span aria-hidden="true">/</span>
            <span>Archive</span>
          </nav>
          <p className="ds-kicker">Studio archive</p>
          <h1 className="ds-display">
            <span>Record.</span>
          </h1>
          <p className="ds-hero-copy">
            Exhibitions, development notes, and journal entries that can be verified. Empty shelves
            are left empty.
          </p>
        </div>
      </header>

      <section className="ds-section ds-section--white">
        <div className="ds-inner">
          <p className="ds-label">Exhibitions</p>
          <ol className="ds-archive">
            {divergentArchive.map((exhibition) => (
              <li key={exhibition.number}>
                <p>
                  <span>{exhibition.number}</span>
                  <span>{exhibition.yearLabel} {exhibition.year}</span>
                  <span>{exhibition.status}</span>
                </p>
                <h2>
                  <Link to={exhibition.href}>{exhibition.title}</Link>
                </h2>
                <p>{exhibition.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ds-section">
        <div className="ds-inner">
          <p className="ds-label">Studio development</p>
          <h2 className="ds-heading">Identifiers without an exhibition.</h2>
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

      <section className="ds-section ds-section--white">
        <div className="ds-inner">
          <h2 className="ds-heading">Published notes</h2>
          <ol className="ds-journal">
            {notes.map((entry) => (
              <li key={entry.slug}>
                <Link to={`/journal/${entry.slug}`}>
                  <span>
                    {entry.series?.number} / {entry.series?.label} · {categoryLabels[entry.category]} ·{' '}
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
