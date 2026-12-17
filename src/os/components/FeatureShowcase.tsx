import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ComingSoonModal from './ComingSoonModal'
import { getFeaturePagePath } from '../data/featureRegistry'

export interface Feature {
  id: string
  icon: string
  label: string
  status: 'live' | 'planned' | 'beta'
  description?: string
  onClick?: () => void
  to?: string
}

interface Props {
  title?: string
  features: Feature[]
  columns?: 5 | 6 | 10
  /** When set, all features open their own feature page at /os/feature/:category/:id */
  category?: string
  /** Map feature id -> action. Used when category is not set. */
  actions?: Record<string, () => void>
}

export default function FeatureShowcase({ title = 'Features', features, columns = 6, category, actions = {} }: Props) {
  const navigate = useNavigate()
  const [expanded, setExpanded] = useState(true)
  const [comingSoonFeature, setComingSoonFeature] = useState<Feature | null>(null)
  const displayCount = expanded ? features.length : 12
  const visible = features.slice(0, displayCount)
  const hasMore = features.length > displayCount

  const handleFeatureClick = (f: Feature) => {
    if (category) {
      navigate(getFeaturePagePath(category, f.id))
      return
    }
    const action = actions[f.id] ?? f.onClick
    if (action) {
      action()
      return
    }
    if (f.to) {
      navigate(f.to)
      return
    }
    setComingSoonFeature(f)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full px-5 py-4 border-b border-white/[0.06] flex items-center justify-between hover:bg-white/[0.02] transition-colors text-left"
      >
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <span className="text-xs text-white/40">{expanded ? '▲ Collapse' : '▼ Expand'}</span>
      </button>
      <div className={`p-4 grid gap-2 ${columns === 5 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' : columns === 10 ? 'grid-cols-3 sm:grid-cols-5 lg:grid-cols-10' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'}`}>
        <AnimatePresence mode="popLayout">
          {visible.map((f, i) => (
            <motion.button
              key={f.id}
              type="button"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: i * 0.01 }}
              onClick={() => handleFeatureClick(f)}
              className={`group flex flex-col items-center justify-center p-3 rounded-lg border transition-all min-h-[72px] cursor-pointer active:scale-[0.98] w-full ${
                f.status === 'live'
                  ? 'bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.12]'
                  : f.status === 'beta'
                  ? 'bg-blue-500/5 border-blue-500/20 hover:bg-blue-500/10'
                  : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.04]'
              }`}
              title={f.description || f.label}
            >
              <span className={`text-lg mb-1 ${f.status === 'planned' ? 'opacity-40' : 'opacity-80 group-hover:opacity-100'}`}>{f.icon}</span>
              <span className={`text-[10px] text-center leading-tight line-clamp-2 ${f.status === 'planned' ? 'text-white/30' : 'text-white/60 group-hover:text-white/80'}`}>{f.label}</span>
              {f.status === 'planned' && <span className="text-[8px] text-white/20 mt-0.5">Soon</span>}
              {f.status === 'beta' && <span className="text-[8px] text-blue-400/60 mt-0.5">Beta</span>}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
      {hasMore && !expanded && (
        <div className="px-4 pb-3 text-center">
          <button
            onClick={() => setExpanded(true)}
            className="text-xs text-white/40 hover:text-white/60"
          >
            +{features.length - displayCount} more
          </button>
        </div>
      )}
      <ComingSoonModal
        open={!!comingSoonFeature}
        onClose={() => setComingSoonFeature(null)}
        featureName={comingSoonFeature?.label || ''}
        icon={comingSoonFeature?.icon}
      />
    </motion.div>
  )
}
