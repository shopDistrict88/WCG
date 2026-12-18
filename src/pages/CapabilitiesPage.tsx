import { Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import { PageHeader, Rule } from '../components/wcg/ArchiveComponents'
import { getCorePageSeo } from '../seo/pages'
import { capabilities, capabilityApplications, capabilityGroups } from '../content/capabilities'
import { siteMeta } from '../content/site'

const seo = getCorePageSeo('capabilities')

export default function CapabilitiesPage() {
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
          metadata={['Capabilities Index', siteMeta.documentEdition]}
          title={seo.h1}
          subtitle="What WCG uses to build and operate ventures. These are not isolated services. They travel with the work, across industries."
          recordId="CP-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <p className="wcg-body text-muted max-w-2xl mb-6">
          Client work that can be scoped lives on the{' '}
          <Link to="/services" className="wcg-link wcg-focus">services</Link> pages.
          This index is how those skills are used inside the company.
        </p>
        <p className="wcg-body text-muted max-w-2xl mb-16">
          A sports project may need technology, events, media, branding, operations, and commerce.
          An entertainment project may need brand development, media, content, technology, and
          partnerships. A housing project may need technology, product development, operations,
          branding, and customer experience. That range is the point.
        </p>

        {capabilityGroups.map((group) => {
          const items = capabilities.filter((cap) => group.capabilityIds.includes(cap.id))
          return (
            <section key={group.id} id={group.id} className="wcg-anchor mb-4">
              <div className="border-t border-mineral pt-10 pb-4">
                <h2 className="font-display text-2xl text-ink">{group.title}</h2>
                <p className="mt-3 wcg-body text-muted max-w-2xl">{group.description}</p>
              </div>
              {items.map((cap, i) => (
                <article
                  key={cap.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-mineral py-8"
                >
                  <div className="md:col-span-1 wcg-meta">{String(i + 1).padStart(2, '0')}</div>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-lg text-ink">{cap.title}</h3>
                    <p className="mt-2 wcg-caption text-muted">{cap.description}</p>
                  </div>
                  <div className="md:col-span-7 wcg-body text-muted">{cap.detail}</div>
                </article>
              ))}
            </section>
          )
        })}

        <Rule className="my-12" />

        <section>
          <h2 className="wcg-heading mb-8">Applied across industries</h2>
          <div className="space-y-0">
            {capabilityApplications.map((item) => (
              <Link
                key={item.industry}
                to={item.href}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-mineral py-6 no-underline wcg-focus hover:bg-paper-warm/50"
              >
                <div className="md:col-span-3 font-display text-lg text-ink">{item.industry}</div>
                <div className="md:col-span-9 wcg-body text-muted">{item.uses}</div>
              </Link>
            ))}
          </div>
        </section>

        <p className="mt-12 wcg-body text-muted max-w-2xl">
          WCG does not hand someone a logo and leave. The company considers how identity,
          product, website, operations, content, and customer experience work together.
        </p>

        <Link to="/partnerships" className="inline-block mt-6 wcg-btn-primary wcg-focus">
          Partnerships
        </Link>
      </div>
    </>
  )
}
