import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useBrands } from '../context/BrandsContext'
import BrandCreateModal from '../components/BrandCreateModal'
import FeatureShowcase from '../components/FeatureShowcase'
import { EXPANSION_FEATURES } from '../data/pageFeatures'
import type { Brand } from '../types'

function AddConceptModal({
  open,
  onClose,
  phase,
  onAdd,
}: {
  open: boolean
  onClose: () => void
  phase: 'Planning' | 'In Development'
  onAdd: (name: string, desc: string, status: 'Planning' | 'In Development') => void
}) {
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onAdd(name.trim(), desc.trim(), phase)
    setName('')
    setDesc('')
    onClose()
  }

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-zinc-900 border border-white/10 rounded-2xl max-w-md w-full shadow-2xl"
        >
          <div className="p-5 border-b border-white/10">
            <h2 className="text-lg font-bold text-white">Add Concept</h2>
            <p className="text-xs text-white/40 mt-1">
              Add a concept to {phase === 'Planning' ? 'Future Concepts' : 'Brands In Development'}
            </p>
          </div>
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Creative Studio"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">Description</label>
              <input
                type="text"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="e.g. Design & production studio"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:border-white/20 outline-none"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors"
              >
                Add Concept
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function BrandExpansion() {
  const { brands, updateBrandStatus, addConcept } = useBrands()
  const [showCreate, setShowCreate] = useState(false)
  const [addConceptPhase, setAddConceptPhase] = useState<'Planning' | 'In Development' | null>(null)

  const active = brands.filter((b) => b.status === 'Active')
  const inDevelopment = brands.filter((b) => b.status === 'In Development')
  const planning = brands.filter((b) => b.status === 'Planning')

  const handleAddConcept = (name: string, desc: string, status: 'Planning' | 'In Development') => {
    addConcept(name, desc, status)
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white font-sans">Brand Expansion Roadmap</h1>
          <p className="text-sm text-white/40 mt-1">Visual roadmap of Wilson Collective brand ecosystem.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowCreate(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors flex items-center gap-2"
          >
            <span>+</span> Create New Brand
          </button>
        </div>
      </div>

      {/* Active Brands */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/[0.02] border border-white/[0.06] rounded-xl"
      >
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white">Active Brands</h2>
            <p className="text-[10px] text-white/25 mt-0.5">Live and operating</p>
          </div>
        </div>
        <div className="p-5 grid md:grid-cols-2 gap-3">
          {active.length === 0 ? (
            <div className="col-span-2 py-8 text-center text-white/30 text-sm">
              No active brands yet. Create one or promote from In Development.
            </div>
          ) : (
            active.map((b) => (
              <BrandCard
                key={b.id}
                brand={b}
                phase="active"
                onMoveToDevelopment={() => updateBrandStatus(b.id, 'In Development')}
              />
            ))
          )}
        </div>
      </motion.div>

      {/* In Development */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white/[0.02] border border-white/[0.06] rounded-xl"
      >
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white">Brands In Development</h2>
            <p className="text-[10px] text-white/25 mt-0.5">Concept and build phase</p>
          </div>
          <button
            onClick={() => setAddConceptPhase('In Development')}
            className="px-3 py-1.5 text-xs bg-white/[0.06] border border-white/[0.1] text-white/70 rounded-lg hover:bg-white/[0.1] transition-colors"
          >
            + Add Concept
          </button>
        </div>
        <div className="p-5 grid md:grid-cols-2 gap-3">
          {inDevelopment.length === 0 ? (
            <div className="col-span-2 py-8 text-center text-white/30 text-sm">
              No brands in development. Add a concept or move one from Future.
            </div>
          ) : (
            inDevelopment.map((b) => (
              <BrandCard
                key={b.id}
                brand={b}
                phase="inDevelopment"
                onLaunch={() => updateBrandStatus(b.id, 'Active')}
                onMoveToPlanning={() => updateBrandStatus(b.id, 'Planning')}
              />
            ))
          )}
        </div>
      </motion.div>

      {/* Future Concepts */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/[0.02] border border-white/[0.06] rounded-xl"
      >
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white">Future Concepts</h2>
            <p className="text-[10px] text-white/25 mt-0.5">Long-term vision</p>
          </div>
          <button
            onClick={() => setAddConceptPhase('Planning')}
            className="px-3 py-1.5 text-xs bg-white/[0.06] border border-white/[0.1] text-white/70 rounded-lg hover:bg-white/[0.1] transition-colors"
          >
            + Add Concept
          </button>
        </div>
        <div className="p-5 grid md:grid-cols-2 gap-3">
          {planning.length === 0 ? (
            <div className="col-span-2 py-8 text-center text-white/30 text-sm">
              No future concepts yet. Add one to start planning.
            </div>
          ) : (
            planning.map((b) => (
              <BrandCard
                key={b.id}
                brand={b}
                phase="planning"
                onStartDevelopment={() => updateBrandStatus(b.id, 'In Development')}
              />
            ))
          )}
        </div>
      </motion.div>

      <FeatureShowcase title="Expansion Features" features={EXPANSION_FEATURES} category="expansion" />

      <BrandCreateModal open={showCreate} onClose={() => setShowCreate(false)} />
      <AddConceptModal
        open={addConceptPhase !== null}
        onClose={() => setAddConceptPhase(null)}
        phase={addConceptPhase || 'Planning'}
        onAdd={handleAddConcept}
      />
    </div>
  )
}

function BrandCard({
  brand,
  phase,
  onMoveToDevelopment,
  onLaunch,
  onMoveToPlanning,
  onStartDevelopment,
}: {
  brand: Brand
  phase: 'active' | 'inDevelopment' | 'planning'
  onMoveToDevelopment?: () => void
  onLaunch?: () => void
  onMoveToPlanning?: () => void
  onStartDevelopment?: () => void
}) {
  const isActive = phase === 'active'
  const isInDev = phase === 'inDevelopment'
  const isPlanning = phase === 'planning'

  return (
    <div
      className={`flex items-center justify-between gap-3 p-4 rounded-xl border transition-all ${
        isActive
          ? 'bg-white/[0.02] border-white/[0.06]'
          : isInDev
          ? 'bg-white/[0.02] border-dashed border-white/[0.08]'
          : 'bg-white/[0.01] border-white/[0.04]'
      }`}
    >
      <Link to={`/os/brands/${brand.id}`} className="flex items-center gap-3 min-w-0 flex-1">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 flex-shrink-0"
          style={{ background: `${brand.color}15` }}
        >
          <span className="text-sm font-bold" style={{ color: brand.color }}>
            {brand.name[0]}
          </span>
        </div>
        <div className="min-w-0">
          <p
            className={`text-sm font-medium truncate ${
              isActive ? 'text-white' : isInDev ? 'text-white/60' : 'text-white/40'
            }`}
          >
            {brand.name}
          </p>
          <p className="text-[10px] text-white/25 truncate">{brand.category}</p>
        </div>
      </Link>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <Link
          to={`/os/brands/${brand.id}`}
          className="px-2.5 py-1.5 text-[11px] bg-white/[0.06] border border-white/[0.08] text-white/70 rounded-lg hover:bg-white/[0.1] transition-colors"
        >
          View
        </Link>
        {isActive && onMoveToDevelopment && (
          <button
            onClick={(e) => {
              e.preventDefault()
              onMoveToDevelopment()
            }}
            className="px-2.5 py-1.5 text-[11px] bg-amber-500/10 border border-amber-500/20 text-amber-400/90 rounded-lg hover:bg-amber-500/20 transition-colors"
          >
            → Dev
          </button>
        )}
        {isInDev && (
          <>
            {onLaunch && (
              <button
                onClick={onLaunch}
                className="px-2.5 py-1.5 text-[11px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400/90 rounded-lg hover:bg-emerald-500/20 transition-colors"
              >
                Launch
              </button>
            )}
            {onMoveToPlanning && (
              <button
                onClick={onMoveToPlanning}
                className="px-2.5 py-1.5 text-[11px] bg-white/[0.04] border border-white/[0.06] text-white/50 rounded-lg hover:bg-white/[0.08] transition-colors"
              >
                → Future
              </button>
            )}
          </>
        )}
        {isPlanning && onStartDevelopment && (
          <button
            onClick={onStartDevelopment}
            className="px-2.5 py-1.5 text-[11px] bg-blue-500/10 border border-blue-500/20 text-blue-400/90 rounded-lg hover:bg-blue-500/20 transition-colors"
          >
            Start Dev
          </button>
        )}
      </div>
    </div>
  )
}
