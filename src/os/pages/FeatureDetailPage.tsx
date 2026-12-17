import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getFeatureEntry } from '../data/featureRegistry'

export default function FeatureDetailPage() {
  const { category, featureId } = useParams<{ category: string; featureId: string }>()
  const navigate = useNavigate()
  const entry = category && featureId ? getFeatureEntry(category, featureId) : null

  if (!entry) {
    navigate('/os', { replace: true })
    return null
  }

  const { feature, appRoute, openModal } = entry

  const handleOpen = () => {
    navigate(appRoute)
  }

  const handleCreate = () => {
    navigate(appRoute, { state: { openModal: featureId } })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-8"
    >
      <button
        onClick={() => navigate(-1)}
        className="text-xs text-white/40 hover:text-white/60 flex items-center gap-1"
      >
        ← Back
      </button>

      <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-8 text-center">
        <span className="text-5xl block mb-4 opacity-90">{feature.icon}</span>
        <h1 className="text-2xl font-bold text-white mb-2">{feature.label}</h1>
        {feature.description && (
          <p className="text-sm text-white/50 mb-6">{feature.description}</p>
        )}
        <div
          className={`inline-block px-2 py-0.5 rounded text-[10px] mb-6 ${
            feature.status === 'live'
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : feature.status === 'beta'
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
              : 'bg-white/10 text-white/40 border border-white/20'
          }`}
        >
          {feature.status === 'live' ? 'Live' : feature.status === 'beta' ? 'Beta' : 'Coming Soon'}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {openModal ? (
            <button
              onClick={handleCreate}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-xl transition-colors"
            >
              Create
            </button>
          ) : null}
          <button
            onClick={handleOpen}
            className={`px-6 py-3 text-sm font-medium rounded-xl transition-colors ${
              openModal
                ? 'bg-white/[0.06] hover:bg-white/[0.1] text-white border border-white/[0.12]'
                : 'bg-blue-600 hover:bg-blue-500 text-white'
            }`}
          >
            {openModal ? 'Use Feature' : 'Open'}
          </button>
        </div>
      </div>
    </motion.div>
  )
}
