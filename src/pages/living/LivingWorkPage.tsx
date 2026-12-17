import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import { RecordLabel, Rule } from '../../components/wcg/ArchiveComponents'
import {
  LivingSubNav,
  LivingParentNote,
  LivingFooterBar,
  LivingCTA,
  ConceptDisclaimer,
  DivisionStatusBadge,
} from '../../components/wcg/living'
import { getCorePageSeo } from '../../seo/pages'
import { livingConceptStudies } from '../../content/living'

const seo = getCorePageSeo('livingWork')

export default function LivingWorkPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'WCG Living', href: '/living' },
            { label: 'Work' },
          ]}
        />

        <LivingSubNav current="/living/work" />

        <header className="border-b border-mineral pb-10 mb-12">
          <RecordLabel>Work</RecordLabel>
          <h1 className="wcg-display mt-3 text-balance max-w-3xl">{seo.h1}</h1>
          <p className="mt-6 wcg-body text-muted max-w-2xl">
            WCG Living work falls into two categories: completed client projects, and independent
            concept studies. Concept studies are experimental redesigns: not commissioned client
            relationships.
          </p>
          <LivingParentNote className="mt-6" />
        </header>

        <section className="mb-14">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <h2 className="wcg-heading">Client Work</h2>
            <DivisionStatusBadge status="active" label="Portfolio Opening" />
          </div>
          <p className="wcg-body text-muted max-w-2xl mb-6">
            No published WCG Living client projects yet. As Studio engagements complete, they will
            appear here with clear attribution.
          </p>
          <div className="border border-dashed border-mineral-dark p-8 bg-paper-warm/40">
            <p className="wcg-meta mb-2">Client Work</p>
            <p className="wcg-caption text-muted">
              Case studies will be added as real residential projects are completed. We do not
              fabricate clients, testimonials, or portfolio results.
            </p>
          </div>
        </section>

        <Rule />

        <section className="wcg-section-tight">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <h2 className="wcg-heading">WCG Concept Studies</h2>
            <DivisionStatusBadge status="concept" label="Independent Concepts" />
          </div>
          <p className="wcg-body text-muted max-w-2xl mb-10">
            Experimental redesigns and structural studies created by WCG Living. These are not
            paid client relationships.
          </p>

          <div className="space-y-16">
            {livingConceptStudies.map((study) => (
              <article
                key={study.id}
                id={study.slug}
                className="scroll-mt-28 border-t border-mineral pt-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="wcg-meta">{study.code}</span>
                  <DivisionStatusBadge status="concept" label={study.statusLabel} />
                </div>
                <h3 className="font-display text-2xl text-ink">{study.title}</h3>

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <h4 className="wcg-meta mb-2">Overview</h4>
                      <p className="wcg-body text-muted">{study.overview}</p>
                    </div>
                    <div>
                      <h4 className="wcg-meta mb-2">The Existing Problem</h4>
                      <p className="wcg-body text-muted">{study.problem}</p>
                    </div>
                    <div>
                      <h4 className="wcg-meta mb-2">Brand Direction</h4>
                      <p className="wcg-body text-muted">{study.brandDirection}</p>
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <h4 className="wcg-meta mb-3">Potential Improvements</h4>
                    <ul className="space-y-2">
                      {study.improvements.map((item) => (
                        <li
                          key={item}
                          className="wcg-caption text-charcoal border-b border-mineral pb-2"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <ConceptDisclaimer>{study.disclaimer}</ConceptDisclaimer>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-16">
          <LivingCTA
            title="Have a property that needs stronger identity?"
            body="Start a Studio project: or ask about a scoped concept exploration for your community."
            primaryHref="/living/contact"
            primaryLabel="Start a Project"
            secondaryHref="/living/studio"
            secondaryLabel="Explore Studio"
          />
        </div>

        <LivingFooterBar />
      </div>
    </>
  )
}
