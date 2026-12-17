import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import { useData } from '../../store/DataContext'
import IdeaSubmitModal from '../../components/IdeaSubmitModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { IDEA_MANAGEMENT_FEATURES } from '../../data/pageFeatures'

export default function IdeaManagement() {
  const { ideas } = useData()
  const [showQuickCapture, setShowQuickCapture] = useState(false)

  return (
    <SystemShell
      icon="◇"
      title="Idea Management"
      subtitle="Capture → validate → prioritize → fund → execute. VC-level idea pipeline."
      actions={
        <button onClick={() => setShowQuickCapture(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + Quick Capture
        </button>
      }
      stats={[
        { label: 'Raw', value: ideas.filter((i) => i.status === 'Submitted').length, color: 'text-white/60' },
        { label: 'Validated', value: ideas.filter((i) => i.status === 'Approved').length, color: 'text-emerald-400' },
        { label: 'In Progress', value: ideas.filter((i) => i.status === 'Implemented').length, color: 'text-blue-400' },
        { label: 'Total', value: ideas.length, color: 'text-white' },
      ]}
    >
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Idea Inbox</h3>
            <p className="text-sm text-white/40">Quick capture from anywhere. Scoring engine, lifecycle stages, duplicate detection.</p>
            <div className="mt-4 h-32 border border-dashed border-white/10 rounded-lg flex items-center justify-center">
              <p className="text-xs text-white/25">Drag ideas here or use quick capture</p>
            </div>
          </div>
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Lifecycle Pipeline</h3>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['Raw', 'Reviewed', 'Validated', 'Funded', 'In Progress', 'Killed'].map((stage) => (
                <div
                  key={stage}
                  className="flex-shrink-0 w-32 bg-white/[0.03] border border-white/[0.06] rounded-lg p-3"
                >
                  <p className="text-[10px] text-white/30 uppercase tracking-wider">{stage}</p>
                  <p className="text-lg font-bold text-white mt-1">0</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Scoring Engine</h3>
            <p className="text-xs text-white/40">ROI · Effort · Risk · Brand Alignment</p>
            <div className="mt-4 space-y-2">
              {['ROI Score', 'Effort Score', 'Risk Score', 'Brand Fit'].map((l) => (
                <div key={l} className="flex justify-between text-xs">
                  <span className="text-white/50">{l}</span>
                  <span className="text-white/30">—</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-3">1-Click to Project</h3>
            <p className="text-xs text-white/40">Convert validated ideas to projects instantly.</p>
          </div>
        </div>
      </div>
      <FeatureShowcase title="Idea Management Features" features={IDEA_MANAGEMENT_FEATURES} category="idea-management" />
      <IdeaSubmitModal open={showQuickCapture} onClose={() => setShowQuickCapture(false)} />
    </SystemShell>
  )
}
