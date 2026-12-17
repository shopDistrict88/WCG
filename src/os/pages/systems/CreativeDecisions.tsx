import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import BriefAddModal from '../../components/BriefAddModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { CREATIVE_DECISIONS_FEATURES } from '../../data/pageFeatures'

export default function CreativeDecisions() {
  const [showBrief, setShowBrief] = useState(false)
  const [briefs, setBriefs] = useState<{ title: string; objective: string; audience: string; brandId: string }[]>([])

  return (
    <SystemShell
      icon="✦"
      title="Creative Decision System"
      subtitle="Remove random decisions → build repeatable creative excellence. Nike-level process."
      actions={
        <button onClick={() => setShowBrief(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + New Brief
        </button>
      }
      stats={[
        { label: 'Briefs', value: briefs.length, color: 'text-white' },
        { label: 'A/B Tests', value: 0, color: 'text-purple-400' },
        { label: 'Approved', value: 0, color: 'text-emerald-400' },
        { label: 'Kill Alerts', value: 0, color: 'text-amber-400' },
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Creative Brief Builder</h3>
          {briefs.length > 0 && (
            <div className="space-y-2 mb-4">
              {briefs.map((b, i) => (
                <div key={i} className="text-xs text-white/60 py-1.5 border-b border-white/[0.04]">{b.title}</div>
              ))}
            </div>
          )}
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Structured inputs: objective, audience, message</li>
            <li>• Brand Fit Scoring</li>
            <li>• Visual Direction Selector (moodboards tied to data)</li>
            <li>• Platform-specific optimization (IG vs TikTok vs Web)</li>
          </ul>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">A/B Concept Testing</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Content Performance Database</li>
            <li>• Viral Probability Score</li>
            <li>• Creative Approval Pipeline</li>
            <li>• &quot;Kill Bad Creative Early&quot; alerts</li>
          </ul>
        </div>
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">Creative Version Control</h3>
          <p className="text-sm text-white/40">Track every iteration. Competitor creative tracking. Trend alignment engine.</p>
        </div>
      </div>
      <FeatureShowcase title="Creative Decisions Features" features={CREATIVE_DECISIONS_FEATURES} category="creative-decisions" />
      <BriefAddModal open={showBrief} onClose={() => setShowBrief(false)} onAdd={(b) => setBriefs((p) => [...p, b])} />
    </SystemShell>
  )
}
