import { motion } from 'framer-motion'
import SeoHead from '../../../components/wcg/SeoHead'
import { getCorePageSeo } from '../../../seo/pages'

/**
 * Client Portal - Where clients log in and see their orders, progress, messages, files.
 * Premium, clean UI. Real-time status, file uploads/downloads, invoices.
 */
export default function ClientPortal() {
  const seo = getCorePageSeo('portal')

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center p-4">
      <SeoHead
        title={seo.seoTitle}
        description={seo.seoDescription}
        path={seo.path}
        titleAsIs
        noIndex
        noFollow
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center mx-auto mb-6">
          <span className="text-2xl font-bold">W</span>
        </div>
        <h1 className="text-2xl font-bold text-white">Client Portal</h1>
        <p className="text-sm text-white/40 mt-2">Log in to view your orders, progress, and messages.</p>

        <div className="mt-8 space-y-4">
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 text-left">
            <p className="text-xs font-medium text-white/50 uppercase tracking-wider mb-2">Email</p>
            <input
              type="email"
              placeholder="you@company.com"
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-blue-500/50"
            />
          </div>
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 text-left">
            <p className="text-xs font-medium text-white/50 uppercase tracking-wider mb-2">Access Code</p>
            <input
              type="password"
              placeholder="Enter your access code"
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-blue-500/50"
            />
          </div>
          <button className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-colors">
            Enter Portal
          </button>
        </div>
      </motion.div>
    </div>
  )
}
