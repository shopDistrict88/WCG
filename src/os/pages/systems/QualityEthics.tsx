import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import SimpleAddModal from '../../components/SimpleAddModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { QUALITY_ETHICS_FEATURES } from '../../data/pageFeatures'

export default function QualityEthics() {
  const [showModal, setShowModal] = useState(false)
  const [checklists, setChecklists] = useState<{ name: string }[]>([])

  return (
    <SystemShell
      icon="◉"
      title="Quality & Ethics"
      subtitle="Keep standards high across everything. QA flows, vendor ratings, compliance."
      actions={
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + Quality Checklist
        </button>
      }
      stats={[
        { label: 'Checklists', value: checklists.length, color: 'text-white' },
        { label: 'Open Issues', value: 0, color: 'text-amber-400' },
        { label: 'Vendors', value: 0, color: 'text-purple-400' },
        { label: 'Compliance', value: 'OK', color: 'text-emerald-400' },
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Quality Checklists</h3>
          <p className="text-sm text-white/40 mb-4">Per product, service, content. QA approval flows. Issue reporting + resolution.</p>
          {checklists.length > 0 ? (
            <div className="space-y-1">
              {checklists.map((c, i) => (
                <div key={i} className="text-xs text-white/60 py-1.5 border-b border-white/[0.04]">{c.name}</div>
              ))}
            </div>
          ) : (
            <div className="h-20 border border-dashed border-white/10 rounded-lg flex items-center justify-center">
              <p className="text-xs text-white/25">Create checklist template</p>
            </div>
          )}
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Vendor &amp; Ethics</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Ethical sourcing tracker</li>
            <li>• Vendor rating system</li>
            <li>• &quot;Reject product&quot; workflow</li>
            <li>• Compliance tracking (legal + internal)</li>
          </ul>
        </div>
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">Customer Complaint &amp; SLA</h3>
          <p className="text-sm text-white/40">Customer complaint dashboard. Internal audits. Service quality scoring. SLA tracking.</p>
        </div>
      </div>
      <FeatureShowcase title="Quality Ethics Features" features={QUALITY_ETHICS_FEATURES} category="quality" />
      <SimpleAddModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Quality Checklist"
        submitLabel="Create"
        fields={[{ key: 'name', label: 'Checklist Name', required: true }]}
        onAdd={(d) => setChecklists((p) => [...p, { name: d.name }])}
      />
    </SystemShell>
  )
}
