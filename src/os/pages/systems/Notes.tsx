import { useState } from 'react'
import SystemShell from '../../components/SystemShell'
import NoteAddModal from '../../components/NoteAddModal'
import FeatureShowcase from '../../components/FeatureShowcase'
import { NOTES_FEATURES } from '../../data/pageFeatures'

export default function Notes() {
  const [showModal, setShowModal] = useState(false)
  const [notes, setNotes] = useState<{ title: string; content: string }[]>([])

  return (
    <SystemShell
      icon="▤"
      title="Notes"
      subtitle="Replace scattered thinking. Rich notes, smart tags, search everything, AI summaries."
      actions={
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-xl transition-colors font-medium">
          + New Note
        </button>
      }
      stats={[
        { label: 'Notes', value: notes.length, color: 'text-white' },
        { label: 'Tagged', value: 0, color: 'text-purple-400' },
        { label: 'Linked', value: 0, color: 'text-blue-400' },
        { label: 'This Week', value: 0, color: 'text-emerald-400' },
      ]}
    >
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Rich Notes</h3>
          <p className="text-sm text-white/40 mb-4">Text, images, embeds. Link to projects, ideas, brands. Voice-to-note.</p>
          {notes.length > 0 ? (
            <div className="space-y-2">
              {notes.map((n, i) => (
                <div key={i} className="text-xs text-white/60 py-2 border-b border-white/[0.04]">
                  <p className="font-medium text-white/80">{n.title}</p>
                  {n.content && <p className="text-white/40 mt-0.5 line-clamp-2">{n.content}</p>}
                </div>
              ))}
            </div>
          ) : (
            <div className="h-40 border border-dashed border-white/10 rounded-lg flex items-center justify-center">
              <p className="text-xs text-white/25">Write or paste here. Smart tagging auto-applies.</p>
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-3">Search Everything</h3>
            <p className="text-xs text-white/40">Instant search across all notes. Version history.</p>
          </div>
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-6">
            <h3 className="text-sm font-semibold text-white mb-3">AI Features</h3>
            <ul className="space-y-1 text-xs text-white/50">
              <li>• Summaries</li>
              <li>• Action extraction</li>
              <li>• Meeting → tasks</li>
            </ul>
          </div>
        </div>
      </div>
      <FeatureShowcase title="Notes Features" features={NOTES_FEATURES} category="notes" />
      <NoteAddModal open={showModal} onClose={() => setShowModal(false)} onAdd={(n) => setNotes((p) => [...p, n])} />
    </SystemShell>
  )
}
