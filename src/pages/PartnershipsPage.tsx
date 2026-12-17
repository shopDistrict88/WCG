import { Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import { PageHeader, Rule } from '../components/wcg/ArchiveComponents'
import { siteMeta } from '../content/site'
import { partnershipsIntro, partnershipTypes } from '../content/partnerships'
import { getCorePageSeo } from '../seo/pages'

const seo = getCorePageSeo('partnerships')

export default function PartnershipsPage() {
  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
      />

      <div className="wcg-container wcg-section">
        <PageHeader
          metadata={['Partnership Information', siteMeta.documentEdition]}
          title={seo.h1}
          subtitle={partnershipsIntro.lead}
          recordId="PT-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <div className="wcg-body text-muted max-w-2xl space-y-4 mb-12">
          {partnershipsIntro.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <Rule className="mb-10" />

        <h2 className="wcg-heading mb-8">Ways of working together</h2>

        <div className="space-y-0">
          {partnershipTypes.map((type, i) => (
            <article
              key={type.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-mineral py-8"
            >
              <div className="md:col-span-1 wcg-meta">{String(i + 1).padStart(2, '0')}</div>
              <div className="md:col-span-4 font-display text-lg text-ink">{type.name}</div>
              <div className="md:col-span-7 wcg-body text-muted">{type.description}</div>
            </article>
          ))}
        </div>

        <div className="mt-16 max-w-xl">
          <h2 className="wcg-heading">Start a conversation.</h2>
          <p className="mt-4 wcg-body text-muted">
            If there is a specific reason to build together, write. If there is not, this page
            is the whole answer.
          </p>
          <Link to="/contact?type=partnerships" className="inline-block mt-8 wcg-btn-primary wcg-focus">
            Contact WCG
          </Link>
        </div>
      </div>
    </>
  )
}
