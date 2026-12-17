import SeoHead from '../../components/wcg/SeoHead'
import Breadcrumbs from '../../components/wcg/Breadcrumbs'
import { RecordLabel } from '../../components/wcg/ArchiveComponents'
import {
  LivingSubNav,
  LivingParentNote,
  LivingFooterBar,
  LivingInquiryForm,
} from '../../components/wcg/living'
import { getCorePageSeo } from '../../seo/pages'
import { livingMeta } from '../../content/living'

const seo = getCorePageSeo('livingContact')

export default function LivingContactPage() {
  return (
    <>
      <SeoHead title={seo.seoTitle} description={seo.seoDescription} path={seo.path} titleAsIs />

      <div className="wcg-container wcg-section">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/home' },
            { label: 'WCG Living', href: '/living' },
            { label: 'Start a Project' },
          ]}
        />

        <LivingSubNav current="/living/contact" />

        <header className="border-b border-mineral pb-10 mb-12">
          <RecordLabel>Project Inquiry</RecordLabel>
          <h1 className="wcg-display mt-3 text-balance max-w-3xl">{seo.h1}</h1>
          <p className="mt-6 wcg-body text-muted max-w-2xl">
            Share the residential project, property, or company you&apos;re working on. WCG Living
            Studio reviews inquiries for branding, websites, photography, content, launch creative,
            and ongoing creative partnerships.
          </p>
          <LivingParentNote className="mt-6" />
          <p className="mt-4 wcg-caption text-muted">{livingMeta.market}</p>
        </header>

        <div className="max-w-3xl">
          <LivingInquiryForm />
        </div>

        <LivingFooterBar />
      </div>
    </>
  )
}
