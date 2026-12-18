import { Link, useParams, Navigate } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import Breadcrumbs from '../components/wcg/Breadcrumbs'
import { Rule } from '../components/wcg/ArchiveComponents'
import {
  VentureRecordHeader,
  VentureRecordBody,
  ModeVisualAside,
} from '../components/wcg/ventures/VentureRecord'
import { getVentureBySlug } from '../content/ventures'
import BithxrVenturePage from './ventures/BithxrPage'
import DivergentPage from './ventures/DivergentPage'
import PortfolioVenturePage from './ventures/PortfolioVenturePage'
import { portfolioBySlug } from '../content/portfolio/editorials'
import { getJournalEntry } from '../content/journal'
import { getVentureSeo } from '../seo/ventures'
import { ventureWebPageSchema } from '../seo/structured-data'

export default function VentureDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const venture = slug ? getVentureBySlug(slug) : undefined
  const ventureSeo = slug ? getVentureSeo(slug) : undefined

  if (!venture) {
    return <Navigate to="/ventures" replace />
  }

  if (venture.slug === 'bithxr') {
    return <BithxrVenturePage venture={venture} />
  }

  if (venture.slug === 'divergent-studios') {
    return <DivergentPage venture={venture} />
  }

  if (portfolioBySlug[venture.slug]) {
    return <PortfolioVenturePage venture={venture} />
  }

  const seo = ventureSeo ?? {
    seoTitle: `${venture.name} | WCG Venture Record`,
    seoDescription: venture.shortDescription,
    path: `/ventures/${venture.slug}`,
    h1: venture.name,
    primaryTopic: venture.shortDescription,
    supportingTopics: [],
    titleAsIs: true,
  }

  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={ventureWebPageSchema(venture.slug, seo)}
      />

      <article className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'Ventures', href: '/ventures' },
            { label: venture.name },
          ]}
        />

        {ventureSeo?.isClientCaseStudy && (
          <p className="wcg-meta mb-6 border border-mineral inline-block px-3 py-1">
            Client {venture.relationship.includes('partnership') ? 'Partnership' : 'Project'}: not a WCG-owned venture
          </p>
        )}

        <VentureRecordHeader venture={venture} />

        {ventureSeo?.supportingH2 && (
          <h2 className="wcg-heading text-xl mt-6 max-w-3xl">{ventureSeo.supportingH2}</h2>
        )}

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <VentureRecordBody venture={venture} />
          </div>
          <ModeVisualAside venture={venture} />
        </div>

        {(ventureSeo?.relatedJournalSlugs?.length || ventureSeo?.relatedArchiveSlugs?.length) && (
          <nav className="mt-10 pt-8 border-t border-mineral max-w-3xl" aria-label="Related documentation">
            <h2 className="wcg-meta mb-4">Related Documentation</h2>
            <ul className="space-y-2 wcg-caption">
              {ventureSeo?.relatedJournalSlugs?.map((journalSlug) => {
                const entry = getJournalEntry(journalSlug)
                return (
                  <li key={journalSlug}>
                    <Link to={`/journal/${journalSlug}`} className="wcg-link wcg-focus">
                      {entry ? `${entry.title} →` : `Read the ${journalSlug.replace(/-/g, ' ')} journal entry →`}
                    </Link>
                  </li>
                )
              })}
              {ventureSeo?.relatedArchiveSlugs?.map((archiveSlug) => (
                <li key={archiveSlug}>
                  <Link to={`/archive/${archiveSlug}`} className="wcg-link wcg-focus">
                    See archive record: {archiveSlug.replace(/-/g, ' ')} →
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <Rule className="my-12" />

        <div className="flex flex-wrap gap-4">
          <Link to="/ventures" className="wcg-btn-secondary wcg-focus">← All ventures</Link>
          {venture.relationship.startsWith('wcg-client') ? (
            <Link to="/partnerships" className="wcg-btn-primary wcg-focus">Partnership inquiries</Link>
          ) : (
            <Link to="/contact?type=venture" className="wcg-btn-primary wcg-focus">Discuss this venture</Link>
          )}
        </div>
      </article>
    </>
  )
}
