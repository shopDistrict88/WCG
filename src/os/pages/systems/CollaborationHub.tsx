import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import SimpleAddModal from '../../components/SimpleAddModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { COLLABORATION_HUB_FEATURES } from '../../data/pageFeatures'

export default function CollaborationHub() {
  const [showModal, setShowModal] = useState(false)
  const [channels, setChannels] = useState<{ name: string }[]>([])

  return (
    <SystemShell
      icon="◫"
      title="Collaboration Hub"
      subtitle="Organized by WORK, not chaos. Chat by project, brand, role, team. Slack + Discord killer."
      actions={
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + New Channel
        </button>
      }
      stats={[
        { label: 'Channels', value: channels.length, color: 'text-white' },
        { label: 'Threads', value: 0, color: 'text-purple-400' },
        { label: 'Unread', value: 0, color: 'text-amber-400' },
        { label: 'Decisions', value: 0, color: 'text-emerald-400' },
      ]}
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Chat by Context</h3>
          {channels.length > 0 && (
            <div className="space-y-1 mb-4">
              {channels.map((c, i) => (
                <div key={i} className="text-xs text-white/60 py-1.5"># {c.name}</div>
              ))}
            </div>
          )}
          <ul className="space-y-2 text-sm text-white/50">
            <li>• Project channels</li>
            <li>• Brand channels</li>
            <li>• Role / Team channels</li>
            <li>• Threaded conversations</li>
          </ul>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Work Features</h3>
          <ul className="space-y-2 text-sm text-white/50">
            <li>• File sharing, voice, video</li>
            <li>• Decision logs (save important convos)</li>
            <li>• Polls + voting</li>
            <li>• Message → task conversion</li>
            <li>• Focus mode (no distractions)</li>
          </ul>
        </div>
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-3">Internal Announcements</h3>
          <p className="text-sm text-white/40">Mentions + priority alerts. Organized communication at scale.</p>
        </div>
      </div>
      <FeatureShowcase title="Collaboration Hub Features" features={COLLABORATION_HUB_FEATURES} category="messages" />
      <SimpleAddModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="New Channel"
        submitLabel="Create"
        fields={[{ key: 'name', label: 'Channel Name', required: true }]}
        onAdd={(d) => setChannels((p) => [...p, { name: d.name }])}
      />
    </SystemShell>
  )
}
