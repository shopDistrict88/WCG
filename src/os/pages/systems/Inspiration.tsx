import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import SaveInspirationModal from '../../components/SaveInspirationModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { INSPIRATION_FEATURES } from '../../data/pageFeatures'

export default function Inspiration() {
  const [showModal, setShowModal] = useState(false)
  const [saved, setSaved] = useState<{ title: string; url: string; category: string }[]>([])

  return (
    <SystemShell
      icon="◐"
      title="Ideas & Inspiration"
      subtitle="Never run out of ideas. Curated feed, moodboards, trend tracking, remix tool."
      actions={
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + Save
        </button>
      }
      stats={[
        { label: 'Saved', value: saved.length, color: 'text-white' },
        { label: 'Moodboards', value: 0, color: 'text-purple-400' },
        { label: 'Trends', value: 0, color: 'text-blue-400' },
        { label: 'Challenges', value: 0, color: 'text-amber-400' },
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Inspiration Feed</h3>
          <p className="text-sm text-white/40 mb-4">Curated content. Save images, links, tweets. Categorized vault.</p>
          <div className="grid grid-cols-4 gap-2">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square rounded-lg bg-white/[0.04] border border-white/[0.06]" />
            ))}
          </div>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Moodboard Builder</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Trend tracking</li>
            <li>• Competitor inspiration board</li>
            <li>• &quot;Remix this idea&quot; tool</li>
            <li>• Creative challenges</li>
            <li>• AI idea generator</li>
          </ul>
        </div>
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">Seasonal Idea Planning</h3>
          <p className="text-sm text-white/40">Seasonal planning. Categorized inspiration vault. Never run out of creative fuel.</p>
        </div>
      </div>
      <FeatureShowcase title="Inspiration Features" features={INSPIRATION_FEATURES} category="inspiration" />
      <SaveInspirationModal open={showModal} onClose={() => setShowModal(false)} onAdd={(i) => setSaved((p) => [...p, i])} />
    </SystemShell>
  )
}
