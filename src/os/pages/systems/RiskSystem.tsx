import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import RiskLogModal from '../../components/RiskLogModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { RISK_CULTURE_FEATURES } from '../../data/pageFeatures'

export default function RiskSystem() {
  const [showModal, setShowModal] = useState(false)
  const [risks, setRisks] = useState<{ title: string; category: string; severity: string; description: string }[]>([])

  return (
    <SystemShell
      icon="⬡"
      title="Cultural & Risk System"
      subtitle="Protect brand + anticipate problems before they happen. Cancel risk, crisis playbooks."
      actions={
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-amber-600/80 hover:bg-amber-500/80 text-white text-sm rounded-xl transition-colors font-medium">
          + Log Risk
        </button>
      }
      stats={[
        { label: 'Open Risks', value: risks.length, color: 'text-amber-400' },
        { label: 'Monitoring', value: 0, color: 'text-blue-400' },
        { label: 'Mitigated', value: 0, color: 'text-emerald-400' },
        { label: 'Playbooks', value: 0, color: 'text-purple-400' },
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Risk Dashboard</h3>
          <p className="text-sm text-white/40 mb-4">Legal · PR · Financial · Cultural. Severity tracking, mitigation notes.</p>
          <div className="space-y-2">
            {['Legal', 'PR', 'Financial', 'Cultural'].map((t) => (
              <div key={t} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                <span className="text-sm text-white/60">{t}</span>
                <span className="text-xs text-white/30">{risks.filter((r) => r.category === t).length} items</span>
              </div>
            ))}
            {risks.length > 0 && (
              <div className="mt-3 space-y-1">
                {risks.slice(0, 5).map((r, i) => (
                  <div key={i} className="text-xs text-white/50 py-1">{r.title} — {r.severity}</div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">&quot;Cancel Risk&quot; Analyzer</h3>
          <p className="text-sm text-white/40 mb-4">Content sensitivity scoring. Controversy monitoring. Region-based alerts.</p>
          <div className="h-24 border border-dashed border-white/10 rounded-lg flex items-center justify-center">
            <p className="text-xs text-white/25">Paste content for sensitivity check</p>
          </div>
        </div>
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">Crisis Response Playbooks</h3>
          <p className="text-sm text-white/40">NDA/contract tracking. Ethical flagging. Reputation score. &quot;Should we post this?&quot; AI filter.</p>
        </div>
      </div>
      <FeatureShowcase title="Risk Culture Features" features={RISK_CULTURE_FEATURES} category="risk" />
      <RiskLogModal open={showModal} onClose={() => setShowModal(false)} onAdd={(r) => setRisks((p) => [...p, r])} />
    </SystemShell>
  )
}
