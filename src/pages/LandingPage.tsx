import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SeoHead from '../components/wcg/SeoHead'
import { getCorePageSeo } from '../seo/pages'
import { siteMeta } from '../content/site'
import { siteRoutes } from '../content/site-routes'

const seo = getCorePageSeo('landing')

export default function LandingPage() {
  return (
    <>
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        noIndex
        noFollow={false}
      />

      <div className="min-h-screen min-h-[100dvh] flex flex-col bg-paper text-ink">
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col items-center max-w-md"
          >
            <img
              src="/images/wcg-mark-transparent.png"
              alt="Wilson Collective Group monogram"
              className="w-32 h-32 md:w-44 md:h-44 object-contain"
              width={176}
              height={176}
            />

            <p className="mt-10 wcg-meta">{siteMeta.legalName}</p>

            <h1 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-balance">
              Wilson Collective Group
            </h1>

            <p className="mt-4 wcg-body text-muted max-w-sm text-balance">
              {siteMeta.tagline}: building brands, platforms and systems across culture,
              technology and commerce.
            </p>

            <Link
              to={siteRoutes.home}
              className="wcg-btn-primary mt-12 min-w-[220px] wcg-focus no-underline"
            >
              Enter the Collective
            </Link>
          </motion.div>
        </main>

        <footer className="pb-8 px-6 text-center">
          <p className="wcg-caption text-muted-light">{siteMeta.location}</p>
        </footer>
      </div>
    </>
  )
}
