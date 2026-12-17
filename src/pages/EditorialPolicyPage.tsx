import SeoHead from '../components/wcg/SeoHead'
import Breadcrumbs from '../components/wcg/Breadcrumbs'
import { PageHeader, Rule } from '../components/wcg/ArchiveComponents'
import { getCorePageSeo } from '../seo/pages'
import { siteMeta } from '../content/site'
import { Link } from 'react-router-dom'

const seo = getCorePageSeo('editorialPolicy')

export default function EditorialPolicyPage() {
  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
      />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'Editorial Policy' },
          ]}
        />

        <PageHeader
          metadata={['Editorial Standards', siteMeta.documentEdition]}
          title={seo.h1}
          subtitle="How Wilson Collective Group handles authorship, historical reconstruction, revisions, and public documentation."
          recordId="ED-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <div className="max-w-3xl wcg-reading space-y-8 wcg-body text-charcoal">
          <section>
            <h2 className="wcg-heading text-xl mb-4">Authorship</h2>
            <p>
              Journal essays and founder reflections are attributed to Devin Wilson when written
              from his perspective. Company records, decision documents, and process notes may be
              attributed to Wilson Collective Group when they represent official company documentation.
            </p>
            <p>
              Entries marked <strong>Editorial Review Required</strong> are drafts pending Devin&apos;s
              review and should not be treated as his exact personal words until approved.
            </p>
          </section>

          <section>
            <h2 className="wcg-heading text-xl mb-4">Historical Reconstruction</h2>
            <p>
              Reconstructed Founder Archive entries were written later using early ideas, project notes,
              and remembered decisions from their stated period. They use careful language: such as
              &quot;around this period&quot;: and do not claim exact undocumented memories or invented scenes.
            </p>
          </section>

          <section>
            <h2 className="wcg-heading text-xl mb-4">Corrections and Revisions</h2>
            <p>
              Substantial content updates display a last revised date. Factual corrections are made
              when errors are identified. Historical archive records describe previous directions and
              may not represent current plans.
            </p>
          </section>

          <section>
            <h2 className="wcg-heading text-xl mb-4">AI-Assisted Drafting</h2>
            <p>
              Some public documentation may begin from AI-assisted drafts. All published material
              requires editorial review before it represents WCG or Devin Wilson officially. AI tools
              do not replace judgment, verification, or approval for consequential claims.
            </p>
          </section>

          <section>
            <h2 className="wcg-heading text-xl mb-4">Client Confidentiality</h2>
            <p>
              Client projects are labeled clearly as client work. WCG does not present client ventures
              as WCG-owned brands unless ownership is confirmed and public.
            </p>
          </section>

          <section>
            <h2 className="wcg-heading text-xl mb-4">Public vs. Private Information</h2>
            <p>
              The public site documents ventures honestly by stage. Internal systems, credentials,
              financial detail, and unreleased product specifications remain private unless explicitly
              published.
            </p>
          </section>
        </div>

        <Rule className="my-10" />

        <p className="wcg-caption text-muted">
          Questions about editorial standards:{' '}
          <a href={`mailto:${siteMeta.email}`} className="wcg-link wcg-focus">
            {siteMeta.email}
          </a>
          . See also the{' '}
          <Link to="/journal" className="wcg-link wcg-focus">
            Journal
          </Link>{' '}
          and{' '}
          <Link to="/archive" className="wcg-link wcg-focus">
            Archive
          </Link>
          .
        </p>
      </div>
    </>
  )
}
