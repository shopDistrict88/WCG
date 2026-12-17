import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import type { Feature } from './FeatureShowcase'
import { getFeaturePagePath, getBrandsCategorySlug } from '../data/featureRegistry'

interface Category {
  title: string
  icon: string
  features: Feature[]
}

interface Props {
  categories: Category[]
}

export default function BrandsFeatureShowcase({ categories }: Props) {
  const navigate = useNavigate()
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    categories[0]?.title ?? null
  )

  const handleFeatureClick = (f: Feature, catTitle: string, catIndex: number) => {
    const category = getBrandsCategorySlug(catTitle, catIndex)
    navigate(getFeaturePagePath(category, f.id))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-white/[0.06]">
        <h3 className="text-sm font-semibold text-white">🚀 200 Badass Brand Features</h3>
        <p className="text-[10px] text-white/30 mt-0.5">Organized so you can build without chaos</p>
      </div>
      <div className="divide-y divide-white/[0.04]">
        {categories.map((cat, idx) => {
          const isExpanded = expandedCategory === cat.title
          return (
            <div key={cat.title}>
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : cat.title)}
                className="w-full px-5 py-3 flex items-center justify-between hover:bg-white/[0.02] transition-colors text-left"
              >
                <span className="text-xs font-medium text-white/80 flex items-center gap-2">
                  <span>{cat.icon}</span>
                  {cat.title}
                </span>
                <span className="text-[10px] text-white/30">{isExpanded ? '▲' : '▼'}</span>
              </button>
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 pt-0 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                      {cat.features.map((f, i) => (
                          <motion.div
                            key={f.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: i * 0.01 }}
                            onClick={() => handleFeatureClick(f, cat.title, idx)}
                            role="button"
                            className={`flex flex-col items-center p-2.5 rounded-lg border min-h-[64px] transition-all cursor-pointer active:scale-[0.98] ${
                              f.status === 'live'
                                ? 'bg-white/[0.04] border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.12]'
                                : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.04]'
                            }`}
                            title={f.description || f.label}
                          >
                            <span className={`text-sm mb-1 ${f.status === 'live' ? 'opacity-90' : 'opacity-50'}`}>
                              {f.icon}
                            </span>
                            <span className={`text-[9px] text-center leading-tight line-clamp-2 ${
                              f.status === 'live' ? 'text-white/60' : 'text-white/35'
                            }`}>
                              {f.label}
                            </span>
                            {f.status === 'live' && (
                              <span className="text-[7px] text-emerald-400/80 mt-0.5">Live</span>
                            )}
                          </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
