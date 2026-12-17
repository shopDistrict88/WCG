import { Link } from 'react-router-dom'
import SeoHead from '../components/wcg/SeoHead'
import Breadcrumbs from '../components/wcg/Breadcrumbs'
import { PageHeader, Rule } from '../components/wcg/ArchiveComponents'
import { BeliefItem, EditorialBlock } from '../components/wcg/VentureComponents'
import { getCorePageSeo } from '../seo/pages'
import { aboutPageSchema } from '../seo/structured-data'
import {
  companyStatement,
  purposeStatement,
  coreFunctions,
  companyBeliefs,
  visionPrinciples,
  whatWcgIsNot,
  founderNarrative,
} from '../content/company'
import { siteMeta } from '../content/site'

const seo = getCorePageSeo('company')

export default function CompanyPage() {
  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        jsonLd={aboutPageSchema(seo.seoTitle, seo.seoDescription)}
      />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'Company' },
          ]}
        />

        <PageHeader
          metadata={['Company Record', siteMeta.documentEdition]}
          title={seo.h1}
          subtitle={companyStatement}
          recordId="CO-001"
          lastUpdated={siteMeta.siteRevision}
        />

        <EditorialBlock title="Purpose">
          <p>{purposeStatement}</p>
        </EditorialBlock>

        <Rule className="my-10" />

        <EditorialBlock title="Overview">
          {founderNarrative.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <p className="mt-4">
            <Link to="/founder" className="wcg-link wcg-focus">
              Read Devin Wilson&apos;s founder record →
            </Link>
          </p>
        </EditorialBlock>

        <Rule className="my-10" />

        <section className="wcg-section-tight">
          <h2 className="wcg-heading mb-8">Core Functions</h2>
          <p className="wcg-body text-muted max-w-2xl mb-8">
            These five functions describe how WCG operates: not as generic service
            categories, but as the continuous cycle of building ventures.
          </p>
          <div className="space-y-8">
            {coreFunctions.map((fn, i) => (
              <div key={fn.name} className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-mineral pt-6">
                <div className="md:col-span-2 wcg-meta">{String(i + 1).padStart(2, '0')}</div>
                <div className="md:col-span-3 font-display text-lg text-ink">{fn.name}</div>
                <div className="md:col-span-7 wcg-body text-muted">{fn.description}</div>
              </div>
            ))}
          </div>
        </section>

        <Rule className="my-10" />

        <section className="wcg-section-tight">
          <h2 className="wcg-heading mb-8">What WCG Is Not</h2>
          <ul className="space-y-3 max-w-2xl">
            {whatWcgIsNot.map((item) => (
              <li key={item} className="wcg-body flex gap-3">
                <span className="text-muted shrink-0">×</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <Rule className="my-10" />

        <section className="wcg-section-tight">
          <h2 className="wcg-heading mb-8">Beliefs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {companyBeliefs.map((belief) => (
              <BeliefItem key={belief.principle} {...belief} />
            ))}
          </div>
        </section>

        <Rule className="my-10" />

        <section className="wcg-section-tight">
          <h2 className="wcg-heading mb-8">Long-Term Vision</h2>
          <p className="wcg-body text-muted max-w-2xl mb-8">
            Wilson Collective Group is being built for decades, not for a temporary trend
            cycle. These principles guide strategic decisions.
          </p>
          <div className="flex flex-wrap gap-2">
            {visionPrinciples.map((principle) => (
              <span
                key={principle}
                className="border border-mineral px-3 py-1.5 wcg-caption text-charcoal"
              >
                {principle}
              </span>
            ))}
          </div>
        </section>

        <nav aria-label="Related pages" className="mt-12 pt-8 border-t border-mineral">
          <h2 className="wcg-meta mb-4">Related</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 wcg-caption">
            <li><Link to="/founder" className="wcg-link wcg-focus">Founder</Link></li>
            <li><Link to="/ventures" className="wcg-link wcg-focus">Ventures</Link></li>
            <li><Link to="/industries" className="wcg-link wcg-focus">Industries</Link></li>
            <li><Link to="/capabilities" className="wcg-link wcg-focus">Capabilities</Link></li>
            <li><Link to="/contact" className="wcg-link wcg-focus">Contact</Link></li>
          </ul>
        </nav>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/ventures" className="wcg-btn-secondary wcg-focus">
            Ventures
          </Link>
          <Link to="/industries" className="wcg-btn-primary wcg-focus">
            Industries
          </Link>
        </div>
      </div>
    </>
  )
}
