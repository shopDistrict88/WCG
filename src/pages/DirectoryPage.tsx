import { Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import { PageHeader, Rule } from '../components/wcg/ArchiveComponents'
import { directoryDepartments } from '../content/navigation'
import { siteMeta } from '../content/site'

import { getCorePageSeo } from '../seo/pages'
import { seoConfig } from '../seo/config'

const seo = getCorePageSeo('directory')

export default function DirectoryPage() {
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
          metadata={['Company Directory', siteMeta.documentEdition]}
          title={seo.h1}
          subtitle={`Official contact paths, departments, and important links. ${seoConfig.location.display}.`}
          recordId="DR-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <div className="border border-mineral p-6 mb-10">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 wcg-caption">
            <div>
              <dt className="wcg-meta mb-1">Legal Name</dt>
              <dd className="text-ink">{siteMeta.legalName}</dd>
            </div>
            <div>
              <dt className="wcg-meta mb-1">Short Name</dt>
              <dd className="text-ink">{siteMeta.shortName}</dd>
            </div>
            <div>
              <dt className="wcg-meta mb-1">Founder</dt>
              <dd className="text-ink">{siteMeta.founder}</dd>
            </div>
            <div>
              <dt className="wcg-meta mb-1">Location</dt>
              <dd className="text-ink">{siteMeta.location}</dd>
            </div>
            <div>
              <dt className="wcg-meta mb-1">Email</dt>
              <dd>
                <a href={`mailto:${siteMeta.email}`} className="text-accent hover:underline wcg-focus">
                  {siteMeta.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="wcg-meta mb-1">Site Revision</dt>
              <dd className="font-mono">{siteMeta.siteRevision}</dd>
            </div>
          </dl>
        </div>

        <Rule className="mb-10" />

        <h2 className="wcg-heading mb-8">Departments</h2>

        <div className="space-y-0">
          {directoryDepartments.map((dept) => (
            <div
              key={dept.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-mineral py-6"
            >
              <div className="md:col-span-3 font-display text-base text-ink">{dept.name}</div>
              <div className="md:col-span-5 wcg-caption text-muted">{dept.description}</div>
              <div className="md:col-span-4">
                {dept.contact.startsWith('/') ? (
                  <Link to={dept.contact} className="wcg-link text-small wcg-focus">
                    Access →
                  </Link>
                ) : (
                  <a href={`mailto:${dept.contact}`} className="wcg-link text-small wcg-focus">
                    {dept.contact}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
