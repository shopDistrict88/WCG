import SeoHead from '../components/wcg/SeoHead'
import { PageHeader } from '../components/wcg/ArchiveComponents'
import { CurrentWorkRow } from '../components/wcg/VentureComponents'
import { getCorePageSeo } from '../seo/pages'
import { currentWork } from '../content/capabilities'
import { siteMeta } from '../content/site'

const seo = getCorePageSeo('currentWork')

export default function CurrentWorkPage() {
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
          metadata={['Active Development Log', siteMeta.documentEdition]}
          title={seo.h1}
          subtitle="What WCG is focused on right now: ventures in development, products in sampling, platforms being built, and internal systems under construction."
          recordId="CW-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <div>
          {currentWork.map((item) => (
            <CurrentWorkRow key={item.id} {...item} />
          ))}
        </div>

        <p className="mt-12 wcg-caption text-muted max-w-lg">
          This page pulls from structured content and can be updated without redesigning
          the layout. Status labels reflect honest development stages.
        </p>
      </div>
    </>
  )
}
